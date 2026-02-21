"use client";

export function Footer() {
  return (
    <footer className="bg-[#2C2420] py-12 text-center text-[rgba(251,247,242,0.4)]">
      <div className="mx-auto max-w-[1100px] px-6 md:px-7">
        <p className="mb-2.5 font-heading text-[1.3rem] font-bold">
          <span className="text-[#FBF7F2]">Steady</span>
          <span className="text-[#E8A98A]">30</span>
        </p>
        <p className="font-body text-[0.82rem]">
          30 phút mỗi ngày. Duy trì đủ lâu để thay đổi.
        </p>
        <p className="mt-2 font-body text-[0.75rem]">
          © 2026 Steady30 — Thuộc hệ sinh thái của Công ty TNHH Avio Group
        </p>
      </div>
    </footer>
  );
}
