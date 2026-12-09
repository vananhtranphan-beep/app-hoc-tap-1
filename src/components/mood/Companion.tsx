import React, { useEffect, useRef, useState } from "react";
import { Send, Heart, User, Info } from "lucide-react";
import { MathMarkdown } from "../MathMarkdown";
import { SAFETY_MESSAGES, SafetyCategory, detectSafety, isSevere } from "../../lib/safety";
import { SupportPanel } from "./SupportPanel";

// ============================================================
// GÓC TÂM SỰ: trò chuyện nhiều lượt với AI đồng hành
// - KHÔNG lưu tin nhắn (đóng trang là mất)
// - Lớp an toàn chạy TRƯỚC khi gọi AI (trình duyệt) và trên máy chủ (api/_safety.js)
// - Chỉ gửi kèm thời tiết, nguyên nhân em vừa chọn nếu em đồng ý
// ============================================================

interface Msg {
  role: "user" | "model";
  content: string;
  safety?: SafetyCategory;
}

interface Props {
  grade: string;
  /** Thời tiết + nguyên nhân của lần check-in gần nhất (chỉ gửi nếu em tích chọn) */
  checkinContext?: string;
  onCareTurn: () => void; // một lượt tâm sự có phản hồi → cây tươi lại
}

const STARTERS = ["Hôm nay mình thấy hơi mệt", "Mình đang lo về bài kiểm tra", "Mình muốn hiểu vì sao mình buồn", "Mình chỉ muốn có người nghe"];

export const Companion: React.FC<Props> = ({ grade, checkinContext, onCareTurn }) => {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [shareContext, setShareContext] = useState(false);
  const [danger, setDanger] = useState<SafetyCategory | null>(null);
  const [needHelp, setNeedHelp] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (msgs.length) endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [msgs.length, loading]);

  const send = async (text: string) => {
    const q = text.trim().slice(0, 1500);
    if (!q || loading) return;
    setError("");
    const history: Msg[] = [...msgs, { role: "user", content: q }];
    setInput("");

    // Lớp an toàn 1 (trên máy): có dấu hiệu nguy hiểm → không gửi cho AI, hiện hỗ trợ ngay
    // Tình huống NẶNG (muốn chết, khẩn cấp, bắt cóc, xâm hại, bạo lực): không gửi AI, hiện hướng dẫn cố định ngay
    // Tình huống NHẸ (bị ép buộc, bắt nạt): hiện khung hỗ trợ và AI vẫn tiếp tục lắng nghe
    const cat = detectSafety(q);
    if (cat) setDanger(cat);
    if (cat && isSevere(cat)) {
      setMsgs([...history, { role: "model", content: SAFETY_MESSAGES[cat], safety: cat }]);
      return;
    }

    setMsgs(history);
    setLoading(true);
    try {
      const firstUserIdx = history.findIndex((m) => m.role === "user");
      const toSend = history
        .filter((m) => !m.safety)
        .slice(-10)
        .map((m, i, arr) => ({
          role: m.role,
          content:
            shareContext && checkinContext && i === arr.findIndex((x) => x.role === "user") && firstUserIdx >= 0
              ? `(Bối cảnh bạn ấy đồng ý chia sẻ: ${checkinContext})\n\n${m.content}`
              : m.content,
        }));
      const r = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject: "Tâm Sự Học Đường", grade, messages: toSend }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok || !data.reply) throw new Error();
      // Lớp an toàn 2 (máy chủ) có thể trả về cờ an toàn
      if (data.safety) setDanger(data.safety);
      setMsgs([...history, { role: "model", content: data.reply, safety: data.safety && isSevere(data.safety) ? data.safety : undefined }]);
      if (!data.safety) onCareTurn();
    } catch {
      // AI lỗi mà tin nhắn có dấu hiệu nguy hiểm: vẫn hiện hướng dẫn an toàn
      if (cat) {
        setMsgs([...history, { role: "model", content: SAFETY_MESSAGES[cat], safety: cat }]);
        return;
      }
      setMsgs(msgs);
      setInput(q);
      setError("AI đồng hành tạm chưa dùng được. Bạn vẫn có thể thử các hoạt động chăm sóc bản thân bên dưới, hoặc nói chuyện với một người bạn tin.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <p className="flex items-start gap-1.5 text-xs text-muted flex-1 min-w-[14rem]">
          <Info className="w-4 h-4 text-leaf-deep shrink-0" />
          Tin nhắn không được lưu lại. Khi bạn gửi, nội dung được chuyển tới dịch vụ AI để trả lời. AI không phải chuyên gia tâm lý và có thể sai.
        </p>
        <button
          onClick={() => setNeedHelp(!needHelp)}
          aria-expanded={needHelp}
          className="min-h-10 px-3.5 rounded-xl bg-[#e11d48] hover:bg-[#be123c] text-white text-sm font-black shadow-[0_3px_0_#9f1239] cursor-pointer"
        >
          🆘 Cần giúp đỡ ngay
        </button>
      </div>

      {needHelp && !danger && <SupportPanel urgent />}

      {msgs.length > 0 && (
        <div className="space-y-3 max-h-[55vh] overflow-y-auto pr-1" aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={`flex items-start gap-2.5 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
              <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${m.role === "user" ? "bg-[#7650d8] text-white" : m.safety ? "bg-rose-100 text-rose-700" : "bg-leaf-soft text-leaf-deep"}`}>
                {m.role === "user" ? <User className="w-4 h-4" /> : <Heart className="w-4 h-4" />}
              </span>
              <div
                className={`max-w-[85%] min-w-0 rounded-2xl px-4 py-3 text-sm ${
                  m.role === "user" ? "bg-gradient-to-br from-[#7650d8] to-[#c2479a] text-white rounded-tr-sm" : m.safety ? "bg-rose-50 border-2 border-rose-300 rounded-tl-sm" : "bg-gradient-to-br from-[#e9fbe3] to-[#fffbe6] border-2 border-[#bfe8a8] rounded-tl-sm"
                }`}
              >
                <MathMarkdown tone={m.role === "user" ? "dark" : "light"}>{m.content}</MathMarkdown>
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex items-center gap-2.5" role="status">
              <span className="w-8 h-8 rounded-full bg-leaf-soft text-leaf-deep flex items-center justify-center">
                <Heart className="w-4 h-4 animate-pulse" />
              </span>
              <span className="text-sm text-muted">Đang lắng nghe...</span>
            </div>
          )}
          <div ref={endRef} />
        </div>
      )}

      {danger && <SupportPanel category={danger} />}

      {msgs.length === 0 && (
        <div className="flex flex-wrap gap-2">
          {STARTERS.map((s) => (
            <button key={s} onClick={() => send(s)} className="min-h-10 px-3.5 rounded-full bg-gradient-to-r from-[#fff0f6] to-[#f1eaff] border-2 border-[#f3b0d0] hover:border-[#c2479a] text-navy text-sm font-bold cursor-pointer">
              {s}
            </button>
          ))}
        </div>
      )}

      {error && (
        <div role="alert" className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-900">
          {error}
        </div>
      )}

      {checkinContext && msgs.length === 0 && (
        <label className="flex items-start gap-2 text-sm text-navy cursor-pointer">
          <input type="checkbox" checked={shareContext} onChange={(e) => setShareContext(e.target.checked)} className="w-5 h-5 mt-0.5 accent-[#557b4c]" />
          <span>
            Gửi kèm điều bạn vừa chọn khi check-in (<i>{checkinContext}</i>) để AI hiểu bối cảnh. Ghi chú riêng và nhật ký cũ không được gửi.
          </span>
        </label>
      )}

      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex items-end gap-2"
      >
        <label className="flex-1 min-w-0">
          <span className="sr-only">Tin nhắn tâm sự</span>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send(input);
              }
            }}
            rows={2}
            placeholder="Bạn muốn kể gì cũng được..."
            className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#d9c7ff] bg-white text-[15px] focus:outline-none focus:ring-2 focus:ring-grape resize-none"
          />
        </label>
        <button type="submit" disabled={loading || !input.trim()} className="min-h-12 w-12 rounded-xl bg-gradient-to-br from-[#7650d8] to-[#c2479a] hover:brightness-110 disabled:opacity-50 text-white flex items-center justify-center cursor-pointer shadow-[0_3px_0_#5a37b5]" aria-label="Gửi">
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
