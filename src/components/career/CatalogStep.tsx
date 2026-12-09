import React, { useMemo, useState } from "react";
import { Bookmark, BookmarkCheck, Columns3, Search, X, ArrowRight, Sparkles } from "lucide-react";
import { CAREERS, Career, RIASEC, RIASEC_ORDER, RiasecCode, careerById, mainGroups } from "../../data/careerData";
import { CareerState } from "../../lib/career";
import { Card, CodeBadge, GROUP_STYLE, GhostBtn, PrimaryBtn } from "./ui";

// ============================================================
// DANH MỤC NGHỀ (lọc theo nhóm, lưu, so sánh)
// ============================================================

interface Props {
  state: CareerState;
  recommendedIds: string[];
  onOpenCareer: (id: string) => void;
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
  onClearCompare: () => void;
  /** Mở bảng so sánh (cửa sổ nổi) */
  onOpenCompare: () => void;
  /** Mở sẵn bảng so sánh / bộ lọc ban đầu */
  openCompare?: boolean;
  initialFilter?: "all" | "saved" | "rec";
}

type Filter = "all" | "saved" | "rec" | RiasecCode;

export const CompareTable: React.FC<{ ids: string[]; onClose: () => void; onRemove: (id: string) => void }> = ({ ids, onClose, onRemove }) => {
  const list = ids.map(careerById).filter(Boolean) as Career[];
  const rows: { label: string; get: (c: Career) => React.ReactNode }[] = [
    { label: "Nhóm", get: (c) => <div className="flex flex-wrap gap-1">{c.codes.map((x) => <CodeBadge key={x} code={x} full />)}</div> },
    { label: "Lĩnh vực", get: (c) => c.field },
    { label: "Nghề tiêu biểu", get: (c) => (c.profile ? <><b>{c.profile.name}</b>: {c.profile.desc}</> : <span className="text-muted">Chưa có mô tả</span>) },
    {
      label: "Hoạt động tiêu biểu",
      get: (c) => (c.profile ? <ul className="list-disc pl-4 space-y-0.5">{c.profile.activities.map((a) => <li key={a}>{a}</li>)}</ul> : <span className="text-muted">–</span>),
    },
    { label: "Môn học liên quan", get: (c) => (c.profile ? c.profile.subjects.join(", ") : <span className="text-muted">–</span>) },
  ];
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-lg sm:text-xl font-black text-navy">⚖️ So sánh {list.length} nghề</h3>
        <button onClick={onClose} className="w-11 h-11 rounded-full flex items-center justify-center text-muted hover:bg-clay-soft cursor-pointer" aria-label="Đóng so sánh">
          <X className="w-5 h-5" />
        </button>
      </div>
      {list.length < 2 ? (
        <p className="text-sm text-muted">Chọn thêm ít nhất 1 nghề (bấm nút "So sánh" trên thẻ nghề) để so sánh.</p>
      ) : (
        <div className="overflow-x-auto -mx-5 sm:mx-0 px-5 sm:px-0">
          <table className="w-full min-w-[560px] text-sm border-separate border-spacing-0">
            <thead>
              <tr>
                <th className="w-32" />
                {list.map((c) => (
                  <th key={c.id} className="text-left p-3 text-white align-top rounded-t-xl border-x-4 border-transparent" style={{ background: c.codes[0] ? GROUP_STYLE[c.codes[0]].grad : "#263a56" }}>
                    <div className="flex items-start justify-between gap-2">
                      <span className="font-bold">{c.name}</span>
                      <button onClick={() => onRemove(c.id)} className="text-mist/70 hover:text-white cursor-pointer" aria-label={`Bỏ ${c.name} khỏi so sánh`}>
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label}>
                  <th scope="row" className="text-left p-3 text-xs font-black text-clay-dark align-top border-b border-clay-soft bg-[#fff4e6]">
                    {r.label}
                  </th>
                  {list.map((c) => (
                    <td key={c.id} className="p-3 align-top border-b border-clay-soft text-ink border-x-4 border-x-transparent" style={{ background: c.codes[0] ? GROUP_STYLE[c.codes[0]].soft + "99" : undefined }}>
                      {r.get(c)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
};

export const CatalogStep: React.FC<Props> = ({ state, recommendedIds, onOpenCareer, onToggleSave, onToggleCompare, onClearCompare, onOpenCompare, initialFilter }) => {
  const [filter, setFilter] = useState<Filter>(initialFilter || (recommendedIds.length ? "rec" : "all"));
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d");
    const nq = norm(q.trim());
    let l = CAREERS;
    if (filter === "saved") l = l.filter((c) => state.saved.includes(c.id));
    else if (filter === "rec") l = recommendedIds.map((id) => careerById(id)).filter(Boolean) as Career[];
    else if (filter !== "all") l = l.filter((c) => mainGroups(c).includes(filter));
    if (nq) l = l.filter((c) => norm(`${c.name} ${c.field} ${c.profile?.name || ""} ${c.profile?.desc || ""}`).includes(nq));
    return l;
  }, [filter, q, state.saved, recommendedIds]);

  const filters: { id: Filter; label: string }[] = [
    ...(recommendedIds.length ? [{ id: "rec" as Filter, label: "Gợi ý cho bạn" }] : []),
    { id: "all", label: `Tất cả (${CAREERS.length})` },
    { id: "saved", label: `Đã lưu (${state.saved.length})` },
    ...RIASEC_ORDER.map((c) => ({ id: c as Filter, label: `Nhóm ${RIASEC[c].name}` })),
  ];

  return (
    <div className="space-y-4">
      <Card className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <label className="relative flex-1">
            <span className="sr-only">Tìm nghề</span>
            <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Tìm nghề, VD: bác sĩ, thiết kế, kế toán..."
              className="w-full min-h-11 pl-10 pr-3 rounded-xl border border-clay-soft bg-white text-sm focus:outline-none focus:ring-2 focus:ring-clay"
            />
          </label>
          {state.compare.length > 0 && (
            <PrimaryBtn onClick={onOpenCompare}>
              <Columns3 className="w-4 h-4" /> So sánh ({state.compare.length}/3)
            </PrimaryBtn>
          )}
          {state.compare.length > 0 && (
            <GhostBtn onClick={onClearCompare} aria-label="Bỏ chọn so sánh">
              Bỏ chọn
            </GhostBtn>
          )}
        </div>
        <div className="flex gap-2 overflow-x-auto no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0 sm:flex-wrap">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className={`min-h-10 px-3.5 rounded-full text-sm font-bold border-2 whitespace-nowrap transition cursor-pointer ${
                filter === f.id ? "bg-clay-deep border-clay-deep text-white shadow-[0_3px_0_#b44a0e]" : "bg-[#fff8e1] border-[#ffd98a] text-navy hover:border-clay"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </Card>

      {list.length === 0 ? (
        <Card>
          <p className="text-sm text-muted">{filter === "saved" ? "Bạn chưa lưu nghề nào. Bấm biểu tượng dấu trang trên thẻ nghề để lưu." : "Không tìm thấy nghề phù hợp."}</p>
        </Card>
      ) : (
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">
          {list.map((c) => {
            const saved = state.saved.includes(c.id);
            const comparing = state.compare.includes(c.id);
            const rec = recommendedIds.includes(c.id);
            return (
              <article
                key={c.id}
                className={`lift p-4 rounded-2xl border-2 border-t-[6px] flex flex-col gap-2.5 ${comparing ? "ring-4 ring-ocean/30" : ""}`}
                style={{ borderColor: (c.codes[0] ? GROUP_STYLE[c.codes[0]].solid : "#ffb37a") + "55", borderTopColor: c.codes[0] ? GROUP_STYLE[c.codes[0]].solid : "#ff9a4d", background: `linear-gradient(180deg, ${c.codes[0] ? GROUP_STYLE[c.codes[0]].soft : "#fff2e2"} 0%, #fffdf8 60%)` }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    {rec && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-clay-deep mb-1">
                        <Sparkles className="w-3 h-3" /> Hợp với sở thích của bạn
                      </span>
                    )}
                    <h3 className="font-black text-navy leading-snug text-[17px]">
                      <span aria-hidden className="mr-1">{c.codes[0] ? GROUP_STYLE[c.codes[0]].emoji : "💼"}</span>
                      {c.name}
                    </h3>
                    <div className="text-xs text-muted">{c.field}</div>
                  </div>
                  <button
                    onClick={() => onToggleSave(c.id)}
                    aria-pressed={saved}
                    aria-label={saved ? `Bỏ lưu ${c.name}` : `Lưu ${c.name}`}
                    title={saved ? "Bỏ lưu" : "Lưu nghề"}
                    className={`w-11 h-11 rounded-xl flex items-center justify-center border-2 shrink-0 cursor-pointer ${saved ? "bg-[#e0559a] text-white border-[#e0559a]" : "bg-[#fff0f6] border-[#ffb3d1] text-[#e0559a] hover:border-[#e0559a]"}`}
                  >
                    {saved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  </button>
                </div>
                <div className="flex flex-wrap items-center gap-1">
                  {c.codes.map((x) => (
                    <CodeBadge key={x} code={x} />
                  ))}
                </div>
                <p className="text-sm text-ink line-clamp-3">
                  {c.profile ? `Ví dụ nghề ${c.profile.name.toLowerCase()}: ${c.profile.desc}` : `Thuộc lĩnh vực ${c.field.toLowerCase()}.`}
                </p>
                <div className="mt-auto flex items-center justify-between gap-2 pt-1">
                  <button
                    onClick={() => onToggleCompare(c.id)}
                    disabled={!comparing && state.compare.length >= 3}
                    aria-pressed={comparing}
                    className={`min-h-10 px-3 rounded-lg text-xs font-bold border-2 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed inline-flex items-center gap-1.5 ${
                      comparing ? "bg-ocean text-white border-ocean" : "bg-[#eef6ff] border-[#9fc5f5] text-ocean-dark hover:border-ocean"
                    }`}
                  >
                    <Columns3 className="w-3.5 h-3.5" /> {comparing ? "✓ Đang so sánh" : "So sánh"}
                  </button>
                  <button onClick={() => onOpenCareer(c.id)} className="min-h-10 text-sm font-semibold text-clay-deep hover:text-navy inline-flex items-center gap-1 cursor-pointer">
                    Xem chi tiết <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
