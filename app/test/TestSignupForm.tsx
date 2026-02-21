"use client";

import { useState } from "react";

const GOALS = [
  "Giảm mỡ",
  "Săn chắc cơ thể",
  "Tăng sức khỏe",
  "Xây thói quen tập luyện",
  "Khác",
] as const;

const WORKOUTS = [
  { value: "0", label: "0" },
  { value: "1 đến 2", label: "1-2" },
  { value: "3 đến 4", label: "3-4" },
  { value: "5+", label: "5+" },
] as const;

const TIMESLOTS = [
  { value: "morning", label: "Buổi sáng" },
  { value: "noon", label: "Buổi trưa" },
  { value: "evening", label: "Buổi tối" },
  { value: "flex", label: "Linh hoạt" },
] as const;

const CHECKLIST_ITEMS = [
  "Tập mỗi ngày",
  "Xác nhận hoàn thành",
  "Điền feedback cuối đợt",
] as const;

type FormState = {
  fullName: string;
  birthYear: string;
  phone: string;
  email: string;
  goal: string;
  goalOther: string;
  workoutsPerWeek: string;
  dropReason: string;
  timeSlot: string;
  readyChecklist: string[];
  whyJoin: string;
  commit5days: string;
  consent: boolean;
  companyWebsite: string;
};

const initial: FormState = {
  fullName: "",
  birthYear: "",
  phone: "",
  email: "",
  goal: "",
  goalOther: "",
  workoutsPerWeek: "",
  dropReason: "",
  timeSlot: "",
  readyChecklist: [],
  whyJoin: "",
  commit5days: "",
  consent: false,
  companyWebsite: "",
};

export function TestSignupForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const currentYear = new Date().getFullYear();

  function validate(): string | null {
    if (!form.fullName.trim()) return "Họ tên là bắt buộc";
    const by = parseInt(form.birthYear, 10);
    if (isNaN(by) || by < 1940 || by > currentYear)
      return "Năm sinh phải từ 1940 đến " + currentYear;
    if (!form.phone.trim()) return "Số điện thoại là bắt buộc";
    if (!form.goal) return "Vui lòng chọn mục tiêu";
    if (form.goal === "Khác" && !form.goalOther.trim())
      return "Vui lòng mô tả mục tiêu khi chọn Khác";
    if (!form.workoutsPerWeek) return "Vui lòng chọn số buổi tập/tuần";
    if (!form.dropReason.trim()) return "Vui lòng cho biết lý do bỏ cuộc trước đây";
    if (!form.timeSlot) return "Vui lòng chọn khung giờ tập";
    if (form.readyChecklist.length !== 3)
      return "Vui lòng xác nhận đủ 3 điều kiện";
    if (!form.whyJoin.trim()) return "Vui lòng cho biết lý do tham gia";
    if (!form.commit5days) return "Vui lòng chọn cam kết 5 ngày";
    if (!form.consent) return "Vui lòng đồng ý với điều khoản";
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const err = validate();
    if (err) {
      setErrorMsg(err);
      setStatus("error");
      return;
    }

    setLoading(true);
    setStatus("idle");

    try {
      const res = await fetch("/api/test-signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName.trim(),
          birthYear: parseInt(form.birthYear, 10),
          phone: form.phone.trim(),
          email: form.email.trim() || undefined,
          goal: form.goal,
          goalOther: form.goal === "Khác" ? form.goalOther.trim() : undefined,
          workoutsPerWeek: form.workoutsPerWeek,
          dropReason: form.dropReason.trim(),
          timeSlot: form.timeSlot,
          readyChecklist: form.readyChecklist,
          whyJoin: form.whyJoin.trim(),
          commit5days: form.commit5days,
          consent: true,
          companyWebsite: form.companyWebsite,
        }),
      });

      const data = await res.json();

      if (data.ok) {
        setStatus("success");
        setForm(initial);
      } else {
        setErrorMsg(data?.error || "API trả về lỗi không rõ nguyên nhân");
        setStatus("error");
      }
    } catch (e: any) {
      setErrorMsg(e?.message || "Không gọi được API. Vui lòng thử lại.");
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  function toggleChecklist(item: string) {
    setForm((prev) => {
      const next = prev.readyChecklist.includes(item)
        ? prev.readyChecklist.filter((x) => x !== item)
        : [...prev.readyChecklist, item];
      return { ...prev, readyChecklist: next };
    });
  }

  if (status === "success") {
    return (
      <div className="rounded-[24px] border border-[rgba(44,36,32,0.06)] bg-white p-8 text-center shadow-[0_20px_60px_rgba(44,36,32,0.06)]">
        <p className="font-body text-lg leading-[1.7] text-[var(--text-soft)]">
          Đã nhận đăng ký. Chúng tôi sẽ thông báo qua Zalo nếu bạn được chọn
          vào đợt Test gần nhất.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[24px] border border-[rgba(44,36,32,0.06)] bg-white p-8 shadow-[0_20px_60px_rgba(44,36,32,0.06)] md:p-10"
    >
      <input
        type="text"
        name="companyWebsite"
        value={form.companyWebsite}
        onChange={(e) => setForm((p) => ({ ...p, companyWebsite: e.target.value }))}
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden
      />

      {/* 1) Thông tin cá nhân */}
      <fieldset className="mb-8">
        <legend className="mb-4 font-heading text-lg font-bold text-[var(--text)]">
          1. Thông tin cá nhân
        </legend>
        <div className="space-y-4">
          <div>
            <label className="mb-1 block font-heading text-sm font-medium text-[var(--text)]">
              Họ tên <span className="text-[var(--accent)]">*</span>
            </label>
            <input
              type="text"
              value={form.fullName}
              onChange={(e) => setForm((p) => ({ ...p, fullName: e.target.value }))}
              className="w-full rounded-xl border border-[rgba(44,36,32,0.12)] bg-[var(--bg)] px-4 py-3 font-body text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="mb-1 block font-heading text-sm font-medium text-[var(--text)]">
              Năm sinh <span className="text-[var(--accent)]">*</span>
            </label>
            <input
              type="number"
              min={1940}
              max={currentYear}
              value={form.birthYear}
              onChange={(e) => setForm((p) => ({ ...p, birthYear: e.target.value }))}
              className="w-full rounded-xl border border-[rgba(44,36,32,0.12)] bg-[var(--bg)] px-4 py-3 font-body text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="mb-1 block font-heading text-sm font-medium text-[var(--text)]">
              Số điện thoại <span className="text-[var(--accent)]">*</span>
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
              className="w-full rounded-xl border border-[rgba(44,36,32,0.12)] bg-[var(--bg)] px-4 py-3 font-body text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="mb-1 block font-heading text-sm font-medium text-[var(--text)]">
              Email (không bắt buộc)
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
              className="w-full rounded-xl border border-[rgba(44,36,32,0.12)] bg-[var(--bg)] px-4 py-3 font-body text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>
        </div>
      </fieldset>

      {/* 2) Mục tiêu & Thực trạng */}
      <fieldset className="mb-8">
        <legend className="mb-4 font-heading text-lg font-bold text-[var(--text)]">
          2. Mục tiêu & Thực trạng
        </legend>
        <div className="space-y-4">
          <div>
            <label className="mb-2 block font-heading text-sm font-medium text-[var(--text)]">
              Mục tiêu tập luyện <span className="text-[var(--accent)]">*</span>
            </label>
            <div className="space-y-2">
              {GOALS.map((g) => (
                <label key={g} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="goal"
                    value={g}
                    checked={form.goal === g}
                    onChange={() => setForm((p) => ({ ...p, goal: g }))}
                    className="h-4 w-4"
                  />
                  <span className="font-body text-[var(--text)]">{g}</span>
                </label>
              ))}
            </div>
            {form.goal === "Khác" && (
              <input
                type="text"
                placeholder="Mô tả mục tiêu của bạn"
                value={form.goalOther}
                onChange={(e) => setForm((p) => ({ ...p, goalOther: e.target.value }))}
                className="mt-2 w-full rounded-xl border border-[rgba(44,36,32,0.12)] bg-[var(--bg)] px-4 py-3 font-body text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
              />
            )}
          </div>
          <div>
            <label className="mb-2 block font-heading text-sm font-medium text-[var(--text)]">
              Số buổi tập/tuần hiện tại <span className="text-[var(--accent)]">*</span>
            </label>
            <div className="flex flex-wrap gap-3">
              {WORKOUTS.map((w) => (
                <label key={w.value} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="workoutsPerWeek"
                    value={w.value}
                    checked={form.workoutsPerWeek === w.value}
                    onChange={() => setForm((p) => ({ ...p, workoutsPerWeek: w.value }))}
                    className="h-4 w-4"
                  />
                  <span className="font-body text-[var(--text)]">{w.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="mb-1 block font-heading text-sm font-medium text-[var(--text)]">
              Lý do bỏ cuộc trước đây <span className="text-[var(--accent)]">*</span>
            </label>
            <textarea
              value={form.dropReason}
              onChange={(e) => setForm((p) => ({ ...p, dropReason: e.target.value }))}
              rows={3}
              className="w-full rounded-xl border border-[rgba(44,36,32,0.12)] bg-[var(--bg)] px-4 py-3 font-body text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
              required
            />
          </div>
        </div>
      </fieldset>

      {/* 3) Khả năng duy trì */}
      <fieldset className="mb-8">
        <legend className="mb-4 font-heading text-lg font-bold text-[var(--text)]">
          3. Khả năng duy trì
        </legend>
        <div className="space-y-4">
          <div>
            <label className="mb-2 block font-heading text-sm font-medium text-[var(--text)]">
              Khung giờ tập phù hợp <span className="text-[var(--accent)]">*</span>
            </label>
            <div className="space-y-2">
              {TIMESLOTS.map((t) => (
                <label key={t.value} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="timeSlot"
                    value={t.value}
                    checked={form.timeSlot === t.value}
                    onChange={() => setForm((p) => ({ ...p, timeSlot: t.value }))}
                    className="h-4 w-4"
                  />
                  <span className="font-body text-[var(--text)]">{t.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </fieldset>

      {/* 4) Câu hỏi chọn lọc */}
      <fieldset className="mb-8">
        <legend className="mb-4 font-heading text-lg font-bold text-[var(--text)]">
          4. Câu hỏi chọn lọc
        </legend>
        <div className="space-y-4">
          <div>
            <label className="mb-2 block font-heading text-sm font-medium text-[var(--text)]">
              Bạn xác nhận sẽ: <span className="text-[var(--accent)]">*</span>
            </label>
            <div className="space-y-2">
              {CHECKLIST_ITEMS.map((item) => (
                <label key={item} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.readyChecklist.includes(item)}
                    onChange={() => toggleChecklist(item)}
                    className="h-4 w-4"
                  />
                  <span className="font-body text-[var(--text)]">{item}</span>
                </label>
              ))}
            </div>
          </div>
          <div>
            <label className="mb-1 block font-heading text-sm font-medium text-[var(--text)]">
              Tại sao bạn muốn tham gia Test 5 ngày? <span className="text-[var(--accent)]">*</span>
            </label>
            <textarea
              value={form.whyJoin}
              onChange={(e) => setForm((p) => ({ ...p, whyJoin: e.target.value }))}
              rows={3}
              className="w-full rounded-xl border border-[rgba(44,36,32,0.12)] bg-[var(--bg)] px-4 py-3 font-body text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
              required
            />
          </div>
          <div>
            <label className="mb-2 block font-heading text-sm font-medium text-[var(--text)]">
              Bạn có cam kết tập đủ 5 ngày không? <span className="text-[var(--accent)]">*</span>
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="commit5days"
                  value="yes"
                  checked={form.commit5days === "yes"}
                  onChange={() => setForm((p) => ({ ...p, commit5days: "yes" }))}
                  className="h-4 w-4"
                />
                <span className="font-body text-[var(--text)]">Có</span>
              </label>
              <label className="flex items-center gap-2">
                <input
                  type="radio"
                  name="commit5days"
                  value="not_sure"
                  checked={form.commit5days === "not_sure"}
                  onChange={() => setForm((p) => ({ ...p, commit5days: "not_sure" }))}
                  className="h-4 w-4"
                />
                <span className="font-body text-[var(--text)]">Không chắc</span>
              </label>
            </div>
          </div>
          <div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => setForm((p) => ({ ...p, consent: e.target.checked }))}
                className="h-4 w-4"
              />
              <span className="font-body text-[var(--text)]">
                Tôi đồng ý với điều khoản và chính sách của Steady30{" "}
                <span className="text-[var(--accent)]">*</span>
              </span>
            </label>
          </div>
        </div>
      </fieldset>

      {status === "error" && (
        <p className="mb-4 text-center font-body text-sm text-red-600">
          {errorMsg || "Có lỗi xảy ra. Vui lòng thử lại."}
        </p>
      )}

      <button
        type="submit"
        disabled={loading}
        className="w-full rounded-[60px] bg-[var(--accent)] py-4 font-heading text-base font-bold text-white transition-all hover:bg-[var(--accent-dark)] disabled:opacity-60"
      >
        {loading ? "Đang gửi..." : "Gửi đăng ký"}
      </button>
    </form>
  );
}
