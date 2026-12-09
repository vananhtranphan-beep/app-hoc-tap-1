import React, { useEffect, useMemo, useState } from "react";
import { Bot, Compass, ArrowLeft, Columns3, X, BookmarkCheck } from "lucide-react";
import { Career, INTEREST_ITEMS, careerById } from "../data/careerData";
import {
  CareerState,
  ChatMsg,
  aiContext,
  answeredCount,
  careerDetailForAI,
  computeScores,
  isComplete,
  loadCareerState,
  saveCareerState,
  suggestCareers,
} from "../lib/career";
import { CareerHome } from "./career/CareerHome";
import { HollandIntro } from "./career/HollandIntro";
import { QuizStep, Attribution } from "./career/QuizStep";
import { ResultView } from "./career/ResultView";
import { CatalogStep, CompareTable } from "./career/CatalogStep";
import { CareerDetail } from "./career/CareerDetail";
import { PlanStep } from "./career/PlanStep";
import { CareerChat } from "./career/CareerChat";
import { AboutQuestions } from "./career/AboutQuestions";
import { resetPart } from "../lib/reset";

// ============================================================
// HƯỚNG NGHIỆP
// Trang đầu có 2 lựa chọn: (1) Phiếu 18 câu (Hình 4.2 SGK Công nghệ 9) → giới thiệu → câu hỏi → kết quả
//                            (2) Trò chuyện trực tiếp với AI (không cần khảo sát)
// Kết quả: nhận xét AI → chat → nút xem nghề → nhóm nghề gợi ý → chi tiết nghề (có trải nghiệm)
// Tiến độ lưu theo tài khoản (đồng bộ lên máy chủ khi đăng nhập).
// ============================================================

type View = "home" | "intro" | "quiz" | "result" | "catalog" | "detail" | "chat" | "plan";

interface Props {
  userId?: string;
  grade?: string;
}

const TITLES: Record<View, string> = {
  home: "",
  intro: "Giới thiệu",
  quiz: "Khám phá nhóm tính cách nghề nghiệp",
  result: "Kết quả của bạn",
  catalog: "Danh mục nghề",
  detail: "Chi tiết nghề",
  chat: "Trò chuyện với AI",
  plan: "Kế hoạch khám phá",
};

export const CareerGuidanceView: React.FC<Props> = ({ userId = "default", grade = "8" }) => {
  const [state, setState] = useState<CareerState>(() => loadCareerState(userId));
  const [view, setView] = useState<View>("home");
  const [detailId, setDetailId] = useState<string | null>(null);
  const [detailFrom, setDetailFrom] = useState<View>("result");
  const [catalogFrom, setCatalogFrom] = useState<View>("home");
  const [catalogOpts, setCatalogOpts] = useState<{ compare?: boolean; filter?: "all" | "saved" | "rec" }>({});
  const [aboutOpen, setAboutOpen] = useState(false);
  const [prefill, setPrefill] = useState<{ text: string; extra?: string } | null>(null);
  const [compareOpen, setCompareOpen] = useState(false);
  const [toast, setToast] = useState<{ text: string; tone: "save" | "compare" | "warn" } | null>(null);

  // Thông báo nhỏ khi lưu nghề / chọn so sánh, tự tắt sau 2,5 giây
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);
  // Bảng so sánh mở: bấm Esc để đóng
  useEffect(() => {
    if (!compareOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setCompareOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [compareOpen]);

  useEffect(() => saveCareerState(userId, state), [state, userId]);

  const update = (fn: (s: CareerState) => CareerState) => setState(fn);
  const scores = useMemo(() => computeScores(state.answers), [state.answers]);
  const hasQuiz = Boolean(state.completedAt) && isComplete(state.answers);
  const suggestions = useMemo(() => (hasQuiz ? suggestCareers(scores) : []), [hasQuiz, scores]);
  const recommendedIds = suggestions.map((s) => s.career.id);
  const context = useMemo(() => aiContext(state, scores, grade), [state, scores, grade]);

  const go = (v: View) => {
    if (v !== view) window.history.pushState({ aiyc: 1, section: "career", careerView: v }, "");
    setView(v);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  // Nút quay lại của điện thoại: lùi về màn trước trong phần Hướng nghiệp
  useEffect(() => {
    const onPop = (e: PopStateEvent) => {
      if (e.state?.aiyc && e.state.section === "career") setView((e.state.careerView as View) || "home");
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  const openCareer = (id: string) => {
    setDetailFrom(view === "detail" ? detailFrom : view);
    setDetailId(id);
    go("detail");
  };
  const openCatalog = (opts: { compare?: boolean; filter?: "all" | "saved" | "rec" } = {}) => {
    setCatalogOpts(opts);
    if (view !== "catalog" && view !== "detail") setCatalogFrom(view);
    go("catalog");
  };
  const nameOf = (id: string) => careerById(id)?.name || "nghề này";
  const toggleSave = (id: string) => {
    const was = state.saved.includes(id);
    update((s) => ({ ...s, saved: s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [...s.saved, id] }));
    setToast(was ? { text: `Đã bỏ lưu "${nameOf(id)}"`, tone: "warn" } : { text: `Đã lưu "${nameOf(id)}" vào mục Nghề đã lưu 🔖`, tone: "save" });
  };
  const toggleCompare = (id: string) => {
    const was = state.compare.includes(id);
    if (!was && state.compare.length >= 3) {
      setToast({ text: "Bạn chỉ so sánh được tối đa 3 nghề. Bỏ bớt 1 nghề ở thanh bên dưới nhé.", tone: "warn" });
      return;
    }
    const n = state.compare.length + (was ? -1 : 1);
    update((s) => ({ ...s, compare: s.compare.includes(id) ? s.compare.filter((x) => x !== id) : [...s.compare, id].slice(0, 3) }));
    setToast(
      was
        ? { text: `Đã bỏ "${nameOf(id)}" khỏi so sánh`, tone: "warn" }
        : { text: n >= 2 ? `Đã chọn ${n} nghề. Bấm "So sánh ngay" ở dưới để xem bảng!` : `Đã chọn "${nameOf(id)}". Chọn thêm 1 nghề nữa để so sánh.`, tone: "compare" }
    );
  };
  const setChat = (m: ChatMsg[]) => update((s) => ({ ...s, chat: m.slice(-40) }));
  const askAboutCareer = (c: Career) => {
    setPrefill({ text: `Mình muốn hỏi thêm về nghề ${c.name}: nghề này có hợp với mình không, và mình nên bắt đầu tìm hiểu từ đâu?`, extra: careerDetailForAI(c) });
    go("chat");
  };
  const startQuiz = () => go(answeredCount(state.answers) > 0 && !hasQuiz ? "quiz" : "intro");
  const editQuiz = () => {
    update((s) => ({ ...s, quizIndex: 0 }));
    go("quiz");
  };

  const detail = detailId ? careerById(detailId) : undefined;
  // Nút quay lại: về đúng màn hình trước đó
  const backTarget: View = view === "detail" ? detailFrom : view === "quiz" ? "intro" : view === "catalog" ? catalogFrom : "home";
  const backLabel = backTarget === "home" ? "Hướng nghiệp" : TITLES[backTarget];

  return (
    <div className="space-y-5 pb-6">
      {/* Tên phần đang xem (đầu trang chung đã có tên "Hướng nghiệp") */}
      {TITLES[view] ? <h3 className="text-xl font-black text-clay-dark tracking-tight">{TITLES[view]}</h3> : null}

      {view !== "home" && (
        <div className="flex flex-wrap items-center justify-between gap-2">
          {view !== "detail" ? (
            <button
              onClick={() => go(backTarget)}
              className="min-h-10 px-3.5 rounded-xl bg-clay-card border border-clay-soft hover:border-clay text-navy text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-clay-deep" /> {backLabel}
            </button>
          ) : (
            <span />
          )}
          {view !== "chat" && view !== "result" && (
            <button
              onClick={() => go("chat")}
              className="min-h-10 px-3.5 rounded-xl bg-clay-card border border-clay-soft hover:border-clay text-navy text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Bot className="w-4 h-4 text-clay-deep" /> Hỏi AI
            </button>
          )}
        </div>
      )}

      {view === "home" && (
        <CareerHome
          state={state}
          hasQuiz={hasQuiz}
          onStartQuiz={startQuiz}
          onRestartQuiz={editQuiz}
          onOpenResult={() => go("result")}
          onOpenChat={() => go("chat")}
          onOpenCatalog={() => openCatalog({ filter: "all" })}
          onOpenSaved={() => openCatalog({ filter: "saved" })}
          onOpenPlan={() => go("plan")}
          onReset={() =>
            resetPart(userId, "career", "Làm lại Hướng nghiệp từ đầu? Câu trả lời phiếu, nhận xét của AI, nghề đã lưu, trải nghiệm, kế hoạch và cuộc trò chuyện sẽ bị xóa.")
          }
        />
      )}

      {view === "intro" && (
        <HollandIntro
          onStart={() => go("quiz")}
          onOpenAbout={() => setAboutOpen(true)}
          resumeAt={answeredCount(state.answers) > 0 && !hasQuiz ? Math.min(state.quizIndex + 1, INTEREST_ITEMS.length) : undefined}
        />
      )}

      {view === "quiz" && (
        <QuizStep
          state={state}
          update={update}
          onOpenAbout={() => setAboutOpen(true)}
          onFinish={() => {
            update((s) => ({ ...s, completedAt: new Date().toISOString() }));
            go("result");
          }}
        />
      )}

      {view === "result" &&
        (hasQuiz ? (
          <ResultView
            state={state}
            scores={scores}
            suggestions={suggestions}
            grade={grade}
            context={context}
            update={update}
            onEditQuiz={editQuiz}
            onOpenCareer={openCareer}
            onToggleSave={toggleSave}
            onToggleCompare={toggleCompare}
            onOpenCompare={() => setCompareOpen(true)}
            onOpenCatalog={() => openCatalog({ filter: "all" })}
            onChatChange={setChat}
          />
        ) : (
          <section className="rounded-2xl bg-clay-card border border-clay-soft p-5 sm:p-6 space-y-3">
            <h3 className="text-lg font-extrabold text-navy">Chưa có kết quả</h3>
            <p className="text-sm text-muted">Bạn làm phiếu ngắn 18 câu (khoảng 3–5 phút) để có kết quả, hoặc trò chuyện trực tiếp với AI.</p>
            <button onClick={startQuiz} className="min-h-11 px-4 rounded-xl bg-clay-deep hover:bg-clay-dark text-white font-bold text-sm cursor-pointer">
              Bắt đầu làm phiếu
            </button>
          </section>
        ))}

      {view === "catalog" && (
        <CatalogStep
          key={`${catalogOpts.compare}-${catalogOpts.filter}`}
          state={state}
          recommendedIds={recommendedIds}
          onOpenCareer={openCareer}
          onToggleSave={toggleSave}
          onToggleCompare={toggleCompare}
          onClearCompare={() => update((s) => ({ ...s, compare: [] }))}
          onOpenCompare={() => setCompareOpen(true)}
          openCompare={catalogOpts.compare}
          initialFilter={catalogOpts.filter}
        />
      )}

      {view === "detail" && detail && (
        <CareerDetail
          career={detail}
          state={state}
          suggestion={suggestions.find((s) => s.career.id === detail.id)}
          hasQuiz={hasQuiz}
          onBack={() => go(detailFrom)}
          backLabel={backLabel}
          onOpenCareer={openCareer}
          onToggleSave={toggleSave}
          onToggleCompare={toggleCompare}
          update={update}
          onAskAI={askAboutCareer}
          onMoreCareers={() => openCatalog({ filter: recommendedIds.length ? "rec" : "all" })}
        />
      )}

      {view === "plan" && <PlanStep state={state} update={update} />}

      {view === "chat" && (
        <section className="rounded-2xl bg-clay-card border border-clay-soft p-5 sm:p-6 space-y-3">
          <h3 className="text-lg font-extrabold text-navy">Trò chuyện với AI hướng nghiệp</h3>
          <CareerChat
            grade={grade}
            messages={state.chat}
            onChange={setChat}
            context={context}
            ready={hasQuiz}
            prefill={prefill}
            key="career-chat"
            onPrefillUsed={() => setPrefill(null)}
          />
        </section>
      )}

      {/* THANH SO SÁNH: luôn nổi ở đáy màn hình khi đã chọn nghề để so sánh */}
      {(view === "catalog" || view === "result" || view === "detail") && state.compare.length > 0 && (
        <div className="sticky bottom-[calc(5.75rem+env(safe-area-inset-bottom))] lg:bottom-4 z-30">
          <div className="p-3 rounded-2xl text-white shadow-[0_10px_30px_-8px_rgba(38,58,86,0.6)] flex flex-col sm:flex-row sm:items-center gap-2.5" style={{ background: "linear-gradient(110deg,#263a56,#3a5577 55%,#7650d8)" }}>
            <div className="flex items-center gap-2 min-w-0 flex-1 flex-wrap">
              <span className="text-sm font-black whitespace-nowrap inline-flex items-center gap-1.5">
                <Columns3 className="w-4 h-4 text-[#ffd60a]" /> So sánh {state.compare.length}/3:
              </span>
              {state.compare.map((id) => (
                <span key={id} className="inline-flex items-center gap-1 pl-2.5 pr-1 py-0.5 rounded-full bg-white/15 border border-white/25 text-xs font-bold">
                  {nameOf(id)}
                  <button onClick={() => toggleCompare(id)} aria-label={`Bỏ ${nameOf(id)} khỏi so sánh`} className="w-6 h-6 rounded-full hover:bg-white/20 flex items-center justify-center cursor-pointer">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => update((s) => ({ ...s, compare: [] }))} className="min-h-10 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-semibold cursor-pointer">
                Bỏ chọn
              </button>
              <button
                onClick={() => setCompareOpen(true)}
                disabled={state.compare.length < 2}
                className="btn-3d btn-sun min-h-10 px-4 rounded-xl text-sm font-black cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {state.compare.length < 2 ? "Chọn thêm 1 nghề" : "So sánh ngay →"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BẢNG SO SÁNH dạng cửa sổ nổi */}
      {compareOpen && (
        <div className="fixed inset-0 z-[90] bg-navy-deep/50 backdrop-blur-[2px] flex items-start sm:items-center justify-center p-3 sm:p-6 overflow-y-auto animate-fadeIn" onClick={() => setCompareOpen(false)} role="dialog" aria-modal="true" aria-label="Bảng so sánh nghề">
          <div className="w-full max-w-5xl my-auto" onClick={(e) => e.stopPropagation()}>
            <CompareTable ids={state.compare} onClose={() => setCompareOpen(false)} onRemove={toggleCompare} />
          </div>
        </div>
      )}

      {/* Thông báo nhỏ */}
      {toast && (
        <div role="status" aria-live="polite" className="fixed left-1/2 -translate-x-1/2 top-4 z-[95] max-w-[92vw] animate-rise">
          <div
            className={`px-4 py-3 rounded-2xl shadow-xl text-sm font-bold inline-flex items-center gap-2 border-2 ${
              toast.tone === "save" ? "bg-[#fff0f6] border-[#ff70a6] text-[#a3245f]" : toast.tone === "compare" ? "bg-[#eef6ff] border-[#3a86ff] text-[#1d5fb8]" : "bg-[#fff7e0] border-[#ffc93c] text-[#7a5a00]"
            }`}
          >
            {toast.tone === "save" ? <BookmarkCheck className="w-4 h-4 shrink-0" /> : <Columns3 className="w-4 h-4 shrink-0" />}
            {toast.text}
          </div>
        </div>
      )}

      {view !== "quiz" && view !== "intro" && <Attribution onOpenAbout={() => setAboutOpen(true)} />}
      {aboutOpen && <AboutQuestions onClose={() => setAboutOpen(false)} />}
    </div>
  );
};

