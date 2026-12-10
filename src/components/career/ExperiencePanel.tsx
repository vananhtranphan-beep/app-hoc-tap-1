import React, { useState } from "react";
import { Celebration, CelebrationData } from "../Celebration";
import { Clock, Target, ListChecks, Flag, CheckCircle2, Play, FlaskConical, LayoutGrid } from "lucide-react";
import { Career, RIASEC, lowerFirst } from "../../data/careerData";
import { CareerState } from "../../lib/career";

// ============================================================
// HOẠT ĐỘNG TRẢI NGHIỆM NGHỀ (nằm ngay trong trang chi tiết nghề)
// Hoạt động nhỏ, an toàn. Không kết luận năng khiếu từ một hoạt động.
// ============================================================

const FIT = [
  { id: "hop", label: "Thấy hợp với mình" },
  { id: "phan-van", label: "Còn phân vân" },
  { id: "chua-hop", label: "Chưa thấy hợp" },
] as const;

export const ExperiencePanel: React.FC<{ career: Career; state: CareerState; update: (fn: (s: CareerState) => CareerState) => void; onMoreCareers?: () => void }> = ({
  career: c,
  state,
  update,
  onMoreCareers,
}) => {
  const e = state.experiences[c.id];
  const setExp = (patch: Partial<CareerState["experiences"][string]>) =>
    update((s) => {
      const cur = s.experiences[c.id] || { status: "doing" as const, reflection: "" };
      return { ...s, experiences: { ...s.experiences, [c.id]: { ...cur, ...patch } } };
    });
  const x = c.experience;
  const [party, setParty] = useState<CelebrationData | null>(null);

  return (
    <section id="trai-nghiem" className="rounded-2xl overflow-hidden border-2 border-[#8fdccf] shadow-[0_6px_0_#b8ebe2] scroll-mt-24">
      {/* Dải đầu nổi bật */}
      <div className="relative px-5 sm:px-6 py-5 text-white" style={{ background: "linear-gradient(115deg,#17977f 0%,#2a78dc 55%,#7650d8 100%)" }}>
        <div className="absolute right-3 -top-3 text-[6.5rem] opacity-20 select-none" aria-hidden>
          🧪
        </div>
        <div className="relative flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ffd60a] text-[#4a3600] text-xs font-black uppercase tracking-wide shadow">
              <FlaskConical className="w-4 h-4" /> Trải nghiệm nghề
            </div>
            <h3 className="text-xl sm:text-2xl font-black mt-2 drop-shadow-sm">{x.title}</h3>
            <p className="text-sm text-white/90 mt-1 font-semibold">
              {c.profile
                ? `Thử làm như một ${lowerFirst(c.profile.name)} trong khoảng ${x.minutes} phút`
                : `Hoạt động chung của nhóm ${RIASEC[c.codes[0]].name}, giúp bạn thử làm việc như người trong nghề ${c.name.toLowerCase()}`}
            </p>
          </div>
          <span
            className={`px-3 py-1 rounded-full text-xs font-black shadow ${
              e?.status === "done" ? "bg-[#06d6a0] text-[#053d30]" : e?.status === "doing" ? "bg-[#ffd60a] text-[#4a3600]" : "bg-white text-navy"
            }`}
          >
            {e?.status === "done" ? "✅ Đã hoàn thành" : e?.status === "doing" ? "⏳ Đang làm" : "Chưa thử"}
          </span>
        </div>
      </div>

      <div className="bg-gradient-to-b from-[#effcf8] via-[#f7fbff] to-[#faf6ff] p-5 sm:p-6 space-y-4">
      <div className="grid sm:grid-cols-3 gap-2 text-sm">
        <div className="p-3 rounded-xl bg-[#fff4c2] border-2 border-[#ffd84a]">
          <div className="text-xs font-black text-[#7a5a00] flex items-center gap-1">
            <Target className="w-3.5 h-3.5" /> Mục tiêu
          </div>
          <p className="mt-1 text-ink font-semibold">{x.goal}</p>
        </div>
        <div className="p-3 rounded-xl bg-[#e1efff] border-2 border-[#9fc5f5]">
          <div className="text-xs font-black text-ocean-dark flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> Thời gian
          </div>
          <p className="mt-1 text-ink font-semibold">Khoảng {x.minutes} phút</p>
        </div>
        <div className="p-3 rounded-xl bg-[#fde6f3] border-2 border-[#f3a6cf]">
          <div className="text-xs font-black text-[#9c2f78] flex items-center gap-1">
            <Flag className="w-3.5 h-3.5" /> Kết quả cần có
          </div>
          <p className="mt-1 text-ink font-semibold">{x.result}</p>
        </div>
      </div>

      <div>
        <h4 className="text-base font-black text-navy mb-2 flex items-center gap-1.5">
          <ListChecks className="w-5 h-5 text-teal" /> Các bước thực hiện
        </h4>
        <ol className="space-y-2">
          {x.steps.map((s, i) => (
            <li key={s} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white border border-[#d3f4e5]">
              <span className="w-7 h-7 rounded-full bg-teal text-white text-sm font-black flex items-center justify-center shrink-0">{i + 1}</span>
              <span className="text-sm text-ink pt-1">{s}</span>
            </li>
          ))}
        </ol>
      </div>

      {!e ? (
        <button onClick={() => setExp({ status: "doing", reflection: "" })} className="btn-3d btn-sun w-full sm:w-auto min-h-14 px-6 rounded-xl font-black text-base inline-flex items-center justify-center gap-2 cursor-pointer">
          <Play className="w-5 h-5" /> Bắt đầu trải nghiệm ngay
        </button>
      ) : (
        <div className="space-y-3 pt-3 border-t-2 border-dashed border-[#b8ebe2]">
          <div>
            <h4 className="text-sm font-bold text-navy mb-1">Tự suy ngẫm (không bắt buộc)</h4>
            <ul className="text-sm text-muted list-disc pl-5 space-y-0.5 mb-2">
              {x.reflect.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            <label className="block">
              <span className="sr-only">Ghi chú suy ngẫm</span>
              <textarea
                value={e.reflection}
                onChange={(ev) => setExp({ reflection: ev.target.value.slice(0, 2000) })}
                rows={3}
                placeholder="Ghi lại suy nghĩ của bạn..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-clay-soft bg-white text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-clay"
              />
            </label>
          </div>
          <div>
            <div className="text-sm font-bold text-navy mb-1.5">Hoạt động này có hợp với bạn không? (không bắt buộc)</div>
            <div className="flex flex-wrap gap-2">
              {FIT.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setExp({ fit: e.fit === f.id ? undefined : f.id })}
                  aria-pressed={e.fit === f.id}
                  className={`min-h-10 px-3.5 rounded-full text-sm font-medium border cursor-pointer ${
                    e.fit === f.id ? "bg-navy border-navy text-cream" : "bg-white border-clay-soft text-ink hover:border-clay"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          {e.status !== "done" ? (
            <button
              onClick={() => {
                setExp({ status: "done", doneAt: new Date().toISOString() });
                setParty({
                  emoji: "🧪",
                  title: "Hoàn thành trải nghiệm!",
                  message: `Bạn vừa thử làm việc như người trong nghề ${c.name.toLowerCase()}. Mỗi lần trải nghiệm là một lần hiểu mình hơn!`,
                });
              }}
              className="btn-3d btn-mint min-h-12 px-5 rounded-xl font-black text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" /> Hoàn thành
            </button>
          ) : (
            <p className="text-sm font-semibold text-clay-deep inline-flex items-center gap-1.5" role="status">
              <CheckCircle2 className="w-4 h-4" /> Đã lưu là hoàn thành
            </p>
          )}
          {onMoreCareers && (
            <div>
              <button
                onClick={onMoreCareers}
                className="min-h-11 px-4 rounded-xl bg-white border border-clay-soft hover:border-clay text-navy font-semibold text-sm inline-flex items-center gap-2 cursor-pointer"
              >
                <LayoutGrid className="w-4 h-4" /> Xem thêm các nghề khác
              </button>
            </div>
          )}
        </div>
      )}
      <p className="text-xs text-muted">Thích hay chưa thích một hoạt động không có nghĩa là bạn có hay không có năng khiếu với nghề đó.</p>
      </div>
      <Celebration data={party} onClose={() => setParty(null)} />
    </section>
  );
};
