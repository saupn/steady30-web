import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebaseAdmin";
import { FieldValue } from "firebase-admin/firestore";

export const runtime = "nodejs";

const FACEBOOK_GROUP_URL =
  process.env.NEXT_PUBLIC_FACEBOOK_GROUP_URL || "https://www.facebook.com/groups/steady30";

const GOAL_VALUES = [
  "Giảm mỡ",
  "Săn chắc cơ thể",
  "Tăng sức khỏe",
  "Xây thói quen tập luyện",
  "Khác",
] as const;

const WORKOUTS_VALUES = ["0", "1-2", "3-4", "5+"] as const;
const TIMESLOT_VALUES = ["morning", "noon", "evening", "flex"] as const;
const COMMIT_VALUES = ["yes", "not_sure"] as const;

const REQUIRED_CHECKLIST = [
  "Tập mỗi ngày",
  "Xác nhận hoàn thành",
  "Điền feedback cuối đợt",
];

type Payload = {
  fullName?: string;
  birthYear?: number;
  phone?: string;
  email?: string;
  goal?: string;
  goalOther?: string;
  workoutsPerWeek?: string;
  dropReason?: string;
  timeSlot?: string;
  readyChecklist?: string[];
  whyJoin?: string;
  commit5days?: string;
  consent?: boolean;
  companyWebsite?: string;
};

function normalizeWorkoutsPerWeek(val: string): string {
  return val.replace(/–/g, "-").trim();
}

function validatePayload(body: Payload): string | null {
  if (body.companyWebsite && body.companyWebsite.trim() !== "") {
    return "Invalid submission";
  }

  if (!body.fullName || typeof body.fullName !== "string" || body.fullName.trim() === "") {
    return "fullName is required";
  }

  if (typeof body.birthYear !== "number" || body.birthYear < 1940 || body.birthYear > new Date().getFullYear()) {
    return "birthYear must be a number between 1940 and current year";
  }

  if (!body.phone || typeof body.phone !== "string" || body.phone.trim() === "") {
    return "phone is required";
  }

  if (!body.goal || !GOAL_VALUES.includes(body.goal as (typeof GOAL_VALUES)[number])) {
    return "goal is required and must be valid";
  }

  if (body.goal === "Khác" && (!body.goalOther || body.goalOther.trim() === "")) {
    return "goalOther is required when goal is Khác";
  }

  const normalizedWorkouts = normalizeWorkoutsPerWeek(body.workoutsPerWeek || "");
  if (!WORKOUTS_VALUES.includes(normalizedWorkouts as (typeof WORKOUTS_VALUES)[number])) {
    return "workoutsPerWeek is required and must be valid";
  }

  if (!body.dropReason || typeof body.dropReason !== "string" || body.dropReason.trim() === "") {
    return "dropReason is required";
  }

  if (!body.timeSlot || !TIMESLOT_VALUES.includes(body.timeSlot as (typeof TIMESLOT_VALUES)[number])) {
    return "timeSlot is required and must be valid";
  }

  if (
    !Array.isArray(body.readyChecklist) ||
    body.readyChecklist.length !== 3 ||
    !REQUIRED_CHECKLIST.every((item) => body.readyChecklist!.includes(item))
  ) {
    return "readyChecklist must include all 3 required items";
  }

  if (!body.whyJoin || typeof body.whyJoin !== "string" || body.whyJoin.trim() === "") {
    return "whyJoin is required";
  }

  if (!body.commit5days || !COMMIT_VALUES.includes(body.commit5days as (typeof COMMIT_VALUES)[number])) {
    return "commit5days is required and must be valid";
  }

  if (body.consent !== true) {
    return "consent must be true";
  }

  return null;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Payload;

    const err = validatePayload(body);
    if (err) {
      return NextResponse.json({ ok: false, error: err }, { status: 400 });
    }

    const now = new Date();
    const batchMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    const workoutsPerWeek = normalizeWorkoutsPerWeek(body.workoutsPerWeek!);

    const docData = {
      fullName: body.fullName!.trim(),
      birthYear: body.birthYear,
      phone: body.phone!.trim(),
      email: body.email?.trim() || null,
      goal: body.goal,
      goalOther: body.goal === "Khác" ? body.goalOther!.trim() : null,
      workoutsPerWeek,
      dropReason: body.dropReason!.trim(),
      timeSlot: body.timeSlot,
      readyChecklist: body.readyChecklist,
      whyJoin: body.whyJoin!.trim(),
      commit5days: body.commit5days,
      consent: true,
      batchMonth,
      status: "pending_follow",
      follow: { zaloFollowed: false, firstMessageAt: null },
      group: { platform: "facebook", url: FACEBOOK_GROUP_URL },
      source: { channel: "web", path: "/test" },
      createdAt: FieldValue.serverTimestamp(),
    };

    const ref = await db.collection("test_applications").add(docData);
    await ref.update({ id: ref.id });

    return NextResponse.json({ ok: true, id: ref.id });
  } catch (e) {
    console.error("test-signup error:", e);
    return NextResponse.json(
      { ok: false, error: "Lỗi máy chủ. Vui lòng thử lại sau." },
      { status: 500 }
    );
  }
}
