import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Pencil, HelpCircle, Bookmark, BookmarkCheck, Columns3, Compass, Bot, RefreshCw, FlaskConical, LayoutGrid } from "lucide-react";
import { MAX_SCORE, RIASEC } from "../../data/careerData";
import { CareerState, ChatMsg, LEVEL_LABEL, Scores, Suggestion, codeLabel, groupSuggestions, isFlat, ranks, sortedCodes, topCodes, unclearPoints } from "../../lib/career";
import { MathMarkdown } from "../MathMarkdown";
import { CodeBadge, GROUP_STYLE, SourceTag } from "./ui";
import { CareerChat } from "./CareerChat";

// ============================================================
// KẾT QUẢ PHIẾU TỰ ĐÁNH GIÁ, theo đúng thứ tự:
// 0. Mã Holland + điểm 6 nhóm (web tính)  1. Nhận xét tổng quan của AI  2. Trò chuyện với AI
// 3. Nút "Khám phá những nghề phù hợp với bạn"  4. Nghề gợi ý (web chọn theo quy tắc so mã)
// AI chỉ được gọi 1 lần cho mỗi lần làm phiếu (lưu lại), không gọi lại khi mở trang.
// ============================================================

interface Props {
  state: CareerState;
  scores: Scores;
  suggestions: Suggestion[];
  grade: string;
  context: string;
  update: (fn: (s: CareerState) => CareerState) => void;
  onEditQuiz: () => void;
  onOpenCareer: (id: string) => void;
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onOpenCompare: () => void;
  onOpenCatalog: () => void;
  onChatChange: (m: ChatMsg[]) => void;
}

const SUMMARY_PROMPT = `Hãy viết NHẬN XÉT TỔNG QUAN cho bạn học sinh này (khoảng 150–230 chữ), gồm đúng 3 phần, mỗi phần mở đầu bằng tiêu đề in đậm:
**Điều bạn đã chia sẻ**: nhắc lại ngắn gọn mã Holland và điểm 6 nhóm web đã tính, môn học yêu thích, hoạt động lúc rảnh, dự định sau lớp 9. CHỈ dùng thông tin ở trên, không thêm. Không tự tính lại điểm.
**Nhận xét của AI**: giải thích vì sao các nhóm cao phù hợp với những gì bạn ấy tự chọn, tự viết (dùng "có thể"). Nếu phần tự chọn, tự viết có chỗ CHƯA KHỚP với nhóm cao (VD điểm Nghệ thuật cao nhưng hay tháo lắp, sửa đồ), hãy chỉ ra nhẹ nhàng và gợi ý bạn ấy cân nhắc thêm nhóm đó. Nếu web báo chưa rõ nét thì nói rằng điều đó rất bình thường.
**Nghề có thể khám phá**: 2–3 nghề, CHỈ lấy trong danh sách web đã chọn ở trên, mỗi nghề một lý do ngắn; kèm một việc nên làm tiếp (VD thử hoạt động trải nghiệm, hỏi người đang làm nghề). Nếu web không gợi ý nghề thì gợi ý cách trải nghiệm thêm để hiểu mình.
Không kết luận nghề nào chắc chắn hợp. Không hỏi lại ở cuối.`;

const Chips: React.FC<{ title: string; items: string[] }> = ({ title, items }) => (
  <div>
    <div className="text-xs font-semibold text-muted mb-1.5">{title}</div>
    {items.length ? (
      <div className="flex flex-wrap gap-1.5">
        {items.map((s) => (
          <span key={s} className="px-2.5 py-1 rounded-full bg-clay-soft/70 text-navy text-xs font-medium">
            {s}
          </span>
        ))}
      </div>
    ) : (
      <p className="text-sm text-muted italic">Bạn chưa chọn.</p>
    )}
  </div>
);

export const ResultView: React.FC<Props> = (p) => {
  const { state, scores, suggestions, grade, context, update } = p;
  const basis = state.completedAt || "";
  const summary = state.aiSummary?.basis === basis ? state.aiSummary.text : null;
  const revealed = state.revealed === basis;
  const [status, setStatus] = useState<"idle" | "loading" | "error">("idle");
  const asked = useRef("");
  const tops = topCodes(scores);
  const flat = isFlat(scores);
  const r = ranks(scores);
  const unclear = unclearPoints(state, scores);
  const groups = groupSuggestions(suggestions, scores);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const fetchSummary = async () => {
    setStatus("loading");
    try {
      const r = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject: "Hướng nghiệp THCS", grade, messages: [{ role: "user", content: `${context}\n\n${SUMMARY_PROMPT}` }] }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.reply) throw new Error();
      update((s) => ({ ...s, aiSummary: { text: String(data.reply).slice(0, 6000), basis } }));
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  };

  // Chỉ tự gọi AI 1 lần khi có kết quả khảo sát mới
  useEffect(() => {
    if (!summary && basis && asked.current !== basis) {
      asked.current = basis;
      fetchSummary();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [basis]);

  const chatContext = summary ? `${context}\n\nNhận xét tổng quan AI đã gửi cho bạn ấy trước đó:\n${summary.slice(0, 1500)}` : context;

  const PER_GROUP = 6;
  const label = codeLabel(scores);

  return (
    <div className="space-y-4">
      {/* 0. KẾT QUẢ WEB TÍNH: mã Holland + điểm 6 nhóm */}
      <section className="rounded-2xl overflow-hidden border-2 border-[#ffb37a] shadow-[0_6px_0_#ffd2a8]">
        <div className="relative px-5 sm:px-6 py-5 text-white" style={{ background: "linear-gradient(115deg,#ff7a3d 0%,#ff4d6d 45%,#7650d8 100%)" }}>
          <div className="absolute -right-4 -top-6 text-[7rem] opacity-20 select-none" aria-hidden>
            🧭
          </div>
          <div className="relative flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl sm:text-2xl font-black drop-shadow-sm">🎯 Kết quả của bạn</h3>
            <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-white/20 border border-white/40 text-[11px] font-bold">Web tính từ câu trả lời</span>
          </div>
          {flat ? (
            <p className="relative mt-3 p-3 rounded-xl bg-white/95 text-sm font-semibold text-[#7a3d00] leading-relaxed">
              🌱 Điểm các nhóm của bạn khá gần nhau nên chưa thấy nhóm nào nổi bật rõ. Điều này rất bình thường ở tuổi bạn. Bạn hãy thử thêm nhiều hoạt động khác nhau rồi
              làm lại phiếu sau một thời gian nhé.
            </p>
          ) : (
            <div className="relative mt-3">
              <div className="text-xs font-bold text-white/85">Mã Holland của bạn (3 nhóm cao nhất)</div>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                {tops.slice(0, 3).map((c) => (
                  <span key={c} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white text-lg sm:text-xl font-black shadow-[0_3px_0_rgba(0,0,0,0.15)]" style={{ color: GROUP_STYLE[c].solid }}>
                    <span aria-hidden>{GROUP_STYLE[c].emoji}</span> {c}
                  </span>
                ))}
              </div>
              <div className="mt-2 text-base sm:text-lg font-extrabold">{label}</div>
            </div>
          )}
        </div>
        <div className="bg-gradient-to-b from-[#fffaf3] to-[#fff3e6] px-5 sm:px-6 py-5 space-y-2.5">
          {sortedCodes(scores).map((c) => {
            const top = tops.includes(c);
            const st = GROUP_STYLE[c];
            return (
              <div key={c} className={`grid grid-cols-[8.5rem_1fr_3.2rem] items-center gap-2 text-sm p-1.5 rounded-xl ${top ? "bg-white shadow-sm" : ""}`}>
                <span className="font-extrabold truncate inline-flex items-center gap-1.5" style={{ color: st.solid }}>
                  <span className="w-7 h-7 rounded-lg flex items-center justify-center text-base shrink-0" style={{ background: st.soft }} aria-hidden>
                    {st.emoji}
                  </span>
                  {RIASEC[c].name}
                </span>
                <div className="h-4 rounded-full overflow-hidden" style={{ background: st.soft }}>
                  <div className="h-full rounded-full" style={{ width: `${(scores[c].score / MAX_SCORE) * 100}%`, background: st.grad, opacity: top || flat ? 1 : 0.55 }} />
                </div>
                <span className="text-right tabular-nums font-black" style={{ color: st.solid }}>
                  {scores[c].score}/{MAX_SCORE}
                </span>
              </div>
            );
          })}
          <p className="text-xs text-muted">Mỗi nhóm 3 câu, mỗi câu 1–5 điểm. {!flat && tops.length > 3 ? "Có nhóm bằng điểm nên được xếp cùng hạng." : ""}</p>
        </div>
      </section>

      {/* 1. NHẬN XÉT TỔNG QUAN */}
      <section className="rounded-2xl bg-gradient-to-br from-[#f1eaff] via-[#faf7ff] to-[#e9f4ff] border-2 border-[#cbb6ff] shadow-[0_5px_0_#e4dbff] p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-black text-grape flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-grape text-white flex items-center justify-center shadow-[0_3px_0_#5a37b5]">
              <Bot className="w-5 h-5" />
            </span>{" "}
            Nhận xét tổng quan
          </h3>
          <SourceTag kind="ai" />
        </div>

        {summary ? (
          <div className="text-[15px] text-ink p-4 rounded-xl bg-white/80 border border-[#e4dbff] leading-relaxed [&_strong]:text-grape">
            <MathMarkdown>{summary}</MathMarkdown>
          </div>
        ) : status === "error" ? (
          <div role="alert" className="p-4 rounded-xl bg-amber-50 border border-amber-200 space-y-3 text-sm text-amber-900">
            <p>AI tạm chưa dùng được nên chưa có nhận xét. Bạn vẫn xem được kết quả web tính sẵn ở trên và các nghề phù hợp ở dưới.</p>
            <button onClick={fetchSummary} className="min-h-10 px-4 rounded-xl bg-white border border-amber-300 text-amber-900 font-semibold inline-flex items-center gap-2 cursor-pointer">
              <RefreshCw className="w-4 h-4" /> Thử lại
            </button>
          </div>
        ) : (
          <div role="status" className="space-y-2" aria-label="AI đang viết nhận xét">
            <p className="text-sm text-muted">AI đang đọc kết quả của bạn...</p>
            <div className="h-3 rounded bg-clay-soft/70 animate-pulse w-11/12" />
            <div className="h-3 rounded bg-clay-soft/70 animate-pulse w-9/12" />
            <div className="h-3 rounded bg-clay-soft/70 animate-pulse w-10/12" />
          </div>
        )}

        <details className="group rounded-xl bg-[#fff8e1] border-2 border-[#ffe08a]">
          <summary className="min-h-12 px-4 flex items-center justify-between cursor-pointer text-sm font-bold text-navy list-none">
            Thông tin bạn đã chọn, đã viết
            <ArrowRight className="w-4 h-4 text-clay-deep transition group-open:rotate-90" />
          </summary>
          <div className="px-4 pb-4 space-y-5">
            <div className="space-y-3">
              <SourceTag kind="user" />
              <Chips title="Môn học bạn thích" items={state.profile.subjects} />
              <Chips title="Lúc rảnh bạn hay làm" items={state.profile.activities} />
              <Chips title="Dự định sau lớp 9" items={state.profile.after9 ? [state.profile.after9] : []} />
              <Chips title="Nghề từng mơ ước" items={state.profile.dream ? [state.profile.dream] : []} />
            </div>
            {unclear.length > 0 && (
              <div>
                <div className="text-xs font-semibold text-muted mb-1.5 flex items-center gap-1">
                  <HelpCircle className="w-3.5 h-3.5" /> Những điều còn chưa rõ
                </div>
                <ul className="space-y-1 text-sm text-ink list-disc pl-5">
                  {unclear.map((u) => (
                    <li key={u}>{u}</li>
                  ))}
                </ul>
              </div>
            )}
            <button onClick={p.onEditQuiz} className="min-h-11 px-4 rounded-xl bg-white border border-clay-soft hover:border-clay text-navy font-semibold text-sm inline-flex items-center gap-2 cursor-pointer">
              <Pencil className="w-4 h-4" /> Sửa câu trả lời
            </button>
          </div>
        </details>
      </section>

      {/* 2. TRÒ CHUYỆN VỚI AI */}
      <section className="rounded-2xl bg-gradient-to-br from-[#e0f4ff] via-[#f4fbff] to-[#e6fff7] border-2 border-[#9fd3ff] shadow-[0_5px_0_#cfe8ff] p-5 sm:p-6 space-y-3">
        <h3 className="text-lg font-black text-ocean-dark">💬 Hỏi tiếp AI</h3>
        <CareerChat grade={grade} messages={state.chat} onChange={p.onChatChange} context={chatContext} ready />
      </section>

      {/* 3. NÚT XEM NGHỀ */}
      {!revealed ? (
        <button
          onClick={() => update((s) => ({ ...s, revealed: basis }))}
          className="btn-3d w-full min-h-16 rounded-2xl text-white font-black text-lg inline-flex items-center justify-center gap-2 cursor-pointer"
          style={{ background: "linear-gradient(100deg,#ff7a3d,#ff4d6d 50%,#7650d8)", boxShadow: "0 5px 0 #b44a0e", ["--btn-edge" as string]: "#b44a0e" }}
        >
          <Compass className="w-5 h-5" /> Khám phá những nghề phù hợp với bạn
        </button>
      ) : flat || !groups.length ? (
        <section className="rounded-2xl bg-gradient-to-br from-[#fff4c2] to-[#ffe9d6] border-2 border-[#ffd84a] p-5 sm:p-6 space-y-3 animate-rise">
          <h3 className="text-lg font-black text-navy">🌱 Chưa có nghề gợi ý</h3>
          <p className="text-sm text-muted">
            Vì chưa thấy nhóm nào nổi bật, web chưa gợi ý nghề cho bạn. Bạn vẫn có thể xem danh mục nghề theo từng nhóm, thử các hoạt động trải nghiệm, hoặc hỏi AI.
          </p>
          <button onClick={p.onOpenCatalog} className="min-h-11 px-4 rounded-xl bg-white border border-clay-soft hover:border-clay text-navy font-semibold text-sm inline-flex items-center gap-2 cursor-pointer">
            <LayoutGrid className="w-4 h-4" /> Xem danh mục nghề
          </button>
        </section>
      ) : (
        /* 4. NGHỀ GỢI Ý */
        <section className="space-y-4 animate-rise" aria-label="Nghề phù hợp với bạn">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xl sm:text-2xl font-black bg-gradient-to-r from-[#e2621b] via-[#ff4d6d] to-[#7650d8] bg-clip-text text-transparent">✨ Những nghề phù hợp với bạn</h3>
            <SourceTag kind="web" />
          </div>
          <p className="text-base sm:text-lg text-ink font-semibold px-4 py-3 rounded-xl bg-[#fff8e1] border-l-4 border-[#ffc93c]">Đây là gợi ý để khám phá, không phải kết luận. Không nghề nào cao quý hơn nghề nào.</p>

          {groups.map((g) => {
            const open = expanded[g.code];
            const shown = open ? g.items : g.items.slice(0, PER_GROUP);
            return (
              <div key={g.code} className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 px-3 py-2 rounded-xl text-white" style={{ background: GROUP_STYLE[g.code].grad }}>
                  <span className="text-lg" aria-hidden>
                    {GROUP_STYLE[g.code].emoji}
                  </span>
                  <span className="font-black">Nhóm {RIASEC[g.code].name}</span>
                  <span className="text-sm font-semibold text-white/90">
                    Hạng {r[g.code]} của bạn · {g.items.length} nghề
                  </span>
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  {shown.map(({ career: c, reasons, level }) => {
                    const saved = state.saved.includes(c.id);
                    const comparing = state.compare.includes(c.id);
                    return (
                      <article
                        key={c.id}
                        className="lift p-4 rounded-2xl border-2 flex flex-col gap-3 border-t-[6px]"
                        style={{ borderColor: GROUP_STYLE[g.code].solid + "55", borderTopColor: GROUP_STYLE[g.code].solid, background: `linear-gradient(180deg, ${GROUP_STYLE[g.code].soft} 0%, #fffdf8 55%)` }}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="text-lg font-extrabold text-navy leading-snug">{c.name}</h4>
                            <div className="text-xs text-muted">{c.field}</div>
                          </div>
                          <span
                            className={`shrink-0 px-2 py-0.5 rounded-full text-[11px] font-bold border ${
                              level === "rat-phu-hop" ? "bg-clay-deep text-white border-clay-deep" : "bg-white text-clay-deep border-clay-soft"
                            }`}
                          >
                            {LEVEL_LABEL[level]}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1">
                          {c.codes.map((x) => (
                            <CodeBadge key={x} code={x} />
                          ))}
                        </div>
                        {c.profile && (
                          <p className="text-sm text-ink">
                            <span className="font-semibold text-navy">Ví dụ nghề {c.profile.name.toLowerCase()}: </span>
                            {c.profile.desc}
                          </p>
                        )}
                        <div className="p-3 rounded-xl bg-[#fff8e1] border border-[#ffe08a]">
                          <div className="text-xs font-black text-[#b44a0e] mb-1">💡 Vì sao gợi ý cho bạn</div>
                          <ul className="text-xs text-ink list-disc pl-4 space-y-0.5">
                            {reasons.map((x) => (
                              <li key={x}>{x}</li>
                            ))}
                          </ul>
                        </div>
                        <p className="text-xs text-muted inline-flex items-start gap-1.5">
                          <FlaskConical className="w-3.5 h-3.5 text-clay-deep shrink-0 mt-0.5" /> Thử ngay: {c.experience.title} (khoảng {c.experience.minutes} phút)
                        </p>
                        <div className="mt-auto flex flex-wrap gap-2">
                          <button onClick={() => p.onOpenCareer(c.id)} className="min-h-11 px-4 rounded-xl bg-clay-deep hover:bg-clay-dark text-white font-bold text-sm inline-flex items-center gap-1.5 cursor-pointer">
                            Khám phá nghề này <ArrowRight className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => p.onToggleSave(c.id)}
                            aria-pressed={saved}
                            className={`min-h-11 px-3.5 rounded-xl border-2 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer ${saved ? "bg-[#e0559a] border-[#e0559a] text-white" : "bg-[#fff0f6] border-[#ffb3d1] text-[#a3245f] hover:border-[#e0559a]"}`}
                          >
                            {saved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />} {saved ? "Đã lưu" : "Lưu"}
                          </button>
                          <button
                            onClick={() => p.onToggleCompare(c.id)}
                            aria-pressed={comparing}
                            disabled={!comparing && state.compare.length >= 3}
                            className={`min-h-11 px-3.5 rounded-xl border-2 text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${comparing ? "bg-ocean border-ocean text-white" : "bg-[#eef6ff] border-[#9fc5f5] text-ocean-dark hover:border-ocean"}`}
                          >
                            <Columns3 className="w-4 h-4" /> {comparing ? "Đang so sánh" : "So sánh"}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
                {g.items.length > PER_GROUP && (
                  <button
                    onClick={() => setExpanded((e) => ({ ...e, [g.code]: !open }))}
                    className="min-h-10 px-3.5 rounded-xl bg-white border border-clay-soft hover:border-clay text-navy font-semibold text-sm cursor-pointer"
                  >
                    {open ? "Thu gọn" : `Xem thêm ${g.items.length - PER_GROUP} nghề nhóm ${RIASEC[g.code].name}`}
                  </button>
                )}
              </div>
            );
          })}

          <button onClick={p.onOpenCatalog} className="btn-3d btn-peach min-h-12 px-5 rounded-xl font-black text-sm inline-flex items-center gap-2 cursor-pointer">
            <LayoutGrid className="w-4 h-4" /> Xem tất cả nghề trong danh mục
          </button>
        </section>
      )}
    </div>
  );
};
