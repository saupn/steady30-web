import {
  doc,
  getDoc,
  runTransaction,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import type { User } from "firebase/auth";
import { getFirebaseDb } from "./firebaseClient";

const REFERRAL_CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
const REFERRAL_LENGTH = 8;
const MAX_RETRIES = 10;

function generateReferralCode(): string {
  let code = "";
  for (let i = 0; i < REFERRAL_LENGTH; i++) {
    code += REFERRAL_CHARS.charAt(
      Math.floor(Math.random() * REFERRAL_CHARS.length)
    );
  }
  return code;
}

function getProvider(user: User): "google" | "password" | "multi" {
  const providers = user.providerData.map((p) => p.providerId);
  const hasGoogle = providers.some((p) => p.includes("google"));
  const hasPassword = providers.some((p) => p.includes("password"));
  if (hasGoogle && hasPassword) return "multi";
  if (hasGoogle) return "google";
  return "password";
}

export async function ensureUserDoc(
  user: User,
  referredBy?: string | null
): Promise<void> {
  const db = getFirebaseDb();
  if (!db) throw new Error("Firestore chưa khởi tạo");

  const uid = user.uid;
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);

  const provider = getProvider(user);
  const baseData = {
    uid,
    email: user.email ?? null,
    phone: user.phoneNumber ?? null,
    displayName: user.displayName ?? null,
    photoURL: user.photoURL ?? null,
    provider,
    updatedAt: serverTimestamp(),
  };

  if (!userSnap.exists()) {
    let referralCode = "";
    for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
      const code = generateReferralCode();
      const refDoc = doc(db, "referrals", code);
      try {
        await runTransaction(db, async (tx) => {
          const refSnap = await tx.get(refDoc);
          if (refSnap.exists()) throw new Error("CODE_EXISTS");
          tx.set(refDoc, {
            uid,
            referralCode: code,
            createdAt: serverTimestamp(),
          });
          tx.set(userRef, {
            ...baseData,
            referralCode: code,
            referredBy: null,
            affiliate: { status: "none", code: null },
            createdAt: serverTimestamp(),
          });
        });
        referralCode = code;
        break;
      } catch (e) {
        if (e instanceof Error && e.message === "CODE_EXISTS" && attempt < MAX_RETRIES - 1) continue;
        throw e;
      }
    }

    if (referredBy && referralCode) {
      const refDoc = doc(db, "referrals", referredBy);
      const refSnap = await getDoc(refDoc);
      if (refSnap.exists()) {
        await setDoc(
          userRef,
          { referredBy, updatedAt: serverTimestamp() },
          { merge: true }
        );
      }
    }
  } else {
    const existing = userSnap.data();
    const updates: Record<string, unknown> = {
      ...baseData,
      referralCode: existing.referralCode ?? generateReferralCode(),
    };

    if (referredBy && !existing.referredBy) {
      const refDoc = doc(db, "referrals", referredBy);
      const refSnap = await getDoc(refDoc);
      if (refSnap.exists()) {
        updates.referredBy = referredBy;
      }
    }

    if (!existing.referralCode) {
      for (let attempt = 0; attempt < MAX_RETRIES; attempt++) {
        const code = generateReferralCode();
        const refDoc = doc(db, "referrals", code);
        try {
          await runTransaction(db, async (tx) => {
            const refSnap = await tx.get(refDoc);
            if (refSnap.exists()) throw new Error("CODE_EXISTS");
            tx.set(refDoc, {
              uid,
              referralCode: code,
              createdAt: serverTimestamp(),
            });
            tx.set(userRef, { ...updates, referralCode: code }, { merge: true });
          });
          break;
        } catch (e) {
          if (e instanceof Error && e.message === "CODE_EXISTS" && attempt < MAX_RETRIES - 1) continue;
          throw e;
        }
      }
    } else {
      await setDoc(userRef, updates, { merge: true });
    }
  }
}
