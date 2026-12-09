import React from "react";
import { Check } from "lucide-react";
import { RIASEC, RiasecCode } from "../../data/careerData";

// Nhãn phân biệt nguồn thông tin: em chọn / web tính / AI gợi ý
export const SourceTag: React.FC<{ kind: "user" | "web" | "ai" }> = ({ kind }) => {
  const map = {
    user: { text: "Bạn đã chọn", cls: "bg-white text-navy border-navy/25" },
    web: { text: "Web tính từ câu trả lời", cls: "bg-clay-soft text-clay-deep border-clay-soft" },
    ai: { text: "AI gợi ý · chỉ để tham khảo", cls: "bg-amber-50 text-amber-800 border-amber-200" },
  }[kind];
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full border text-[11px] font-semibold ${map.cls}`}>{map.text}</span>;
};

export const Card: React.FC<{ className?: string; children: React.ReactNode }> = ({ className = "", children }) => (
  <section className={`rounded-2xl bg-gradient-to-br from-[#fff4e6] via-[#fffaf3] to-[#fff0f6] border-2 border-[#ffd2a8] shadow-[0_5px_0_#ffe0c4] p-5 sm:p-6 ${className}`}>{children}</section>
);

// Màu riêng của 6 nhóm Holland: dùng cho thanh điểm, đầu thẻ nghề, huy hiệu
export const GROUP_STYLE: Record<RiasecCode, { emoji: string; solid: string; soft: string; grad: string }> = {
  R: { emoji: "🔧", solid: "#2e9a3c", soft: "#e3f7dc", grad: "linear-gradient(90deg,#6cc04a,#2e9a3c)" },
  I: { emoji: "🔬", solid: "#2a78dc", soft: "#e1efff", grad: "linear-gradient(90deg,#4cc9f0,#2a78dc)" },
  A: { emoji: "🎨", solid: "#c2479a", soft: "#fde6f3", grad: "linear-gradient(90deg,#ff70a6,#c2479a)" },
  S: { emoji: "🤝", solid: "#e2621b", soft: "#ffeedd", grad: "linear-gradient(90deg,#ffb347,#e2621b)" },
  E: { emoji: "🚀", solid: "#d43c3c", soft: "#ffe4e1", grad: "linear-gradient(90deg,#ff8a65,#d43c3c)" },
  C: { emoji: "📊", solid: "#7650d8", soft: "#eee6ff", grad: "linear-gradient(90deg,#b197fc,#7650d8)" },
};

export const Chip: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-pressed={active}
    className={`min-h-10 px-3.5 rounded-full text-sm font-medium border transition cursor-pointer inline-flex items-center gap-1.5 ${
      active ? "bg-navy border-navy text-cream" : "bg-white border-clay-soft text-ink hover:border-clay"
    }`}
  >
    {active && <Check className="w-3.5 h-3.5" />}
    {children}
  </button>
);

const CODE_COLORS: Record<RiasecCode, string> = {
  R: "bg-[#d6f2cc] text-[#1f6b2a] border border-[#9fd98a]",
  I: "bg-[#d4e8ff] text-[#1d5fb8] border border-[#9cc6f5]",
  A: "bg-[#fbd9ec] text-[#9c2f78] border border-[#f3a6cf]",
  S: "bg-[#ffe2c7] text-[#a8480f] border border-[#ffbb85]",
  E: "bg-[#ffd8d2] text-[#a82c2c] border border-[#ff9f93]",
  C: "bg-[#e4dbff] text-[#5a37b5] border border-[#c2b0f7]",
};

export const CodeBadge: React.FC<{ code: RiasecCode; full?: boolean }> = ({ code, full }) => (
  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold ${CODE_COLORS[code]}`} title={RIASEC[code].name}>
    {code}
    {full && <span className="font-semibold">· {RIASEC[code].name}</span>}
  </span>
);

export const PrimaryBtn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ className = "", ...p }) => (
  <button
    {...p}
    className={`min-h-11 px-4 rounded-xl bg-clay-deep hover:bg-clay-dark disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-sm transition cursor-pointer inline-flex items-center justify-center gap-2 ${className}`}
  />
);

export const GhostBtn: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ className = "", ...p }) => (
  <button
    {...p}
    className={`min-h-11 px-4 rounded-xl bg-white border border-clay-soft hover:border-clay disabled:opacity-50 disabled:cursor-not-allowed text-navy font-semibold text-sm transition cursor-pointer inline-flex items-center justify-center gap-2 ${className}`}
  />
);
