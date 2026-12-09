import React, { useState } from "react";
import { Phone, Users, MessageSquare, Copy, Check, ShieldAlert, Lightbulb } from "lucide-react";
import { HOTLINES, HOTLINE_FOCUS, SAFETY_LABELS, SAFETY_STEPS, SafetyCategory } from "../../lib/safety";

// Tin nhắn soạn sẵn để nhờ người lớn lắng nghe (em có thể sửa trước khi gửi)
export const ASK_ADULT_MESSAGE =
  "Con/em đang gặp một chuyện khó và thấy không ổn lắm. Bố/mẹ/thầy/cô có thể dành chút thời gian nói chuyện với con/em hôm nay được không ạ?";
// Tin nhắn khẩn khi đang gặp nguy hiểm
export const URGENT_MESSAGE = "Con/em đang gặp nguy hiểm, cần giúp ngay. Con/em đang ở: ";

const GENERAL_STEPS = [
  "Nếu đang gặp nguy hiểm: rời khỏi chỗ đó, đến nơi đông người",
  "Nói ngay với người lớn gần nhất bạn tin (bố mẹ, thầy cô, bảo vệ, hàng xóm)",
  "Gọi 111 để được giúp (miễn phí, 24/7). Khẩn cấp: 113 · 114 · 115",
];

const ADULTS = ["👨‍👩‍👧 Bố mẹ, ông bà", "🧑‍🏫 Giáo viên chủ nhiệm", "💬 Thầy cô tư vấn tâm lý", "🏥 Nhân viên y tế trường", "🛡️ Bảo vệ trường", "🏠 Cô chú hàng xóm", "👮 Chú công an"];

const HOTLINE_STYLE: Record<string, string> = {
  "111": "from-[#ff70a6] to-[#e0559a]",
  "113": "from-[#4a6fd1] to-[#2a4bab]",
  "114": "from-[#ff8a3d] to-[#e2421b]",
  "115": "from-[#ff5d5d] to-[#c81e1e]",
};

/** Khung hỗ trợ: các bước làm ngay, số điện thoại khẩn cấp, người lớn có thể giúp */
export const SupportPanel: React.FC<{ urgent?: boolean; message?: string; category?: SafetyCategory | null }> = ({ urgent, message, category }) => {
  const [showMsg, setShowMsg] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const steps = category ? SAFETY_STEPS[category] : GENERAL_STEPS;
  const focus = category ? HOTLINE_FOCUS[category] : ["111"];
  const hot = urgent || Boolean(category);

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      setTimeout(() => setCopied(null), 2500);
    } catch {
      setCopied(null);
    }
  };

  return (
    <section
      role={hot ? "alert" : "region"}
      aria-label="Tìm người hỗ trợ"
      className={`rounded-2xl border-2 p-4 sm:p-5 space-y-4 ${hot ? "bg-gradient-to-br from-[#fff1f2] to-[#fff7ed] border-[#fda4af]" : "bg-gradient-to-br from-[#fff8e1] to-[#eef6ff] border-[#ffd84a]"}`}
    >
      {/* Tiêu đề + các bước làm ngay */}
      <div className="space-y-2.5">
        <h3 className={`text-base sm:text-lg font-black flex items-center gap-2 ${hot ? "text-[#be123c]" : "text-navy"}`}>
          <ShieldAlert className="w-5 h-5 shrink-0" />
          {category ? `${SAFETY_LABELS[category]}: làm ngay 3 bước này` : "Khi bạn gặp chuyện khó khăn hoặc không an toàn"}
        </h3>
        {message && <p className="text-sm text-ink font-medium leading-relaxed">{message}</p>}
        <ol className="space-y-2">
          {steps.map((s, i) => (
            <li key={s} className="flex items-start gap-2.5 p-2.5 rounded-xl bg-white/85 border border-white">
              <span className={`w-7 h-7 rounded-full text-white text-sm font-black flex items-center justify-center shrink-0 ${hot ? "bg-[#e11d48]" : "bg-navy"}`}>{i + 1}</span>
              <span className="text-sm sm:text-[15px] font-bold text-navy leading-snug pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* Số điện thoại: bấm là gọi được trên điện thoại */}
      <div className="space-y-2">
        <div className="text-sm font-black text-navy">📞 Bấm để gọi (tất cả đều miễn phí)</div>
        <div className="grid sm:grid-cols-2 gap-2">
          {[...HOTLINES].sort((a, b) => (focus.includes(b.number) ? 1 : 0) - (focus.includes(a.number) ? 1 : 0)).map((h) => {
            const on = focus.includes(h.number);
            return (
              <a
                key={h.number}
                href={`tel:${h.number}`}
                className={`min-h-16 px-3 py-2 rounded-xl flex items-center gap-3 transition border-2 ${
                  on ? `bg-gradient-to-r ${HOTLINE_STYLE[h.number]} text-white border-transparent shadow-md hover:brightness-105` : "bg-white border-[#e5e7eb] hover:border-[#fda4af] text-navy"
                }`}
              >
                <span className={`w-12 h-12 rounded-full flex items-center justify-center font-black text-base shrink-0 ${on ? "bg-white text-[#be123c]" : `bg-gradient-to-br ${HOTLINE_STYLE[h.number]} text-white`}`}>
                  {h.number}
                </span>
                <span className="min-w-0 leading-tight">
                  <span className="block text-sm font-black">{h.name}</span>
                  <span className={`block text-xs ${on ? "text-white/90" : "text-muted"}`}>{h.note}</span>
                </span>
                <Phone className={`w-5 h-5 ml-auto shrink-0 ${on ? "text-white" : "text-[#e11d48]"}`} />
              </a>
            );
          })}
        </div>
        <p className="text-xs text-ink flex items-start gap-1.5">
          <Lightbulb className="w-4 h-4 text-[#d9a400] shrink-0" />
          <span>
            Khi gọi, nói rõ: <b>bạn tên gì, đang ở đâu (địa chỉ, gần chỗ nào), chuyện gì đang xảy ra</b>. Giữ máy và làm theo hướng dẫn. Nếu không nói được, hãy nhắn tin cho bố mẹ hoặc chạy tới chỗ đông người.
          </span>
        </p>
      </div>

      {/* Người lớn có thể giúp */}
      <div className="space-y-2">
        <div className="text-sm font-black text-navy flex items-center gap-1.5">
          <Users className="w-4 h-4 text-leaf-deep" /> Người lớn có thể giúp bạn ngay
        </div>
        <div className="flex flex-wrap gap-1.5">
          {ADULTS.map((a) => (
            <span key={a} className="px-2.5 py-1 rounded-full bg-white border border-[#e9df8e] text-xs font-bold text-navy">
              {a}
            </span>
          ))}
        </div>
        <p className="text-xs text-muted">Nếu người đầu tiên chưa tin hoặc chưa giúp, hãy kể với một người lớn khác. Bạn xứng đáng được giúp đỡ.</p>
      </div>

      {/* Soạn sẵn tin nhắn */}
      <div className="space-y-2">
        <button
          onClick={() => setShowMsg(!showMsg)}
          aria-expanded={showMsg}
          className="min-h-11 px-4 rounded-xl bg-white border-2 border-[#9fd3ff] hover:border-ocean text-navy text-sm font-bold inline-flex items-center gap-2 cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 text-ocean" /> Soạn sẵn tin nhắn gửi người lớn
        </button>
        {showMsg && (
          <div className="grid sm:grid-cols-2 gap-2">
            {[
              { title: "Nhờ người lớn lắng nghe", text: ASK_ADULT_MESSAGE },
              { title: "Khi đang gặp nguy hiểm", text: URGENT_MESSAGE },
            ].map((m) => (
              <div key={m.title} className="p-3 rounded-xl bg-white border border-sun-line space-y-2">
                <div className="text-xs font-black text-navy">{m.title}</div>
                <p className="text-sm text-ink">{m.text}</p>
                <div className="flex flex-wrap gap-2">
                  <button onClick={() => copy(m.text)} className="min-h-10 px-3.5 rounded-xl bg-leaf-deep hover:bg-leaf-dark text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer">
                    {copied === m.text ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />} {copied === m.text ? "Đã sao chép" : "Sao chép"}
                  </button>
                  <a href={`sms:?&body=${encodeURIComponent(m.text)}`} className="min-h-10 px-3.5 rounded-xl bg-white border border-sun-line hover:border-leaf text-navy text-sm font-semibold inline-flex items-center gap-1.5">
                    <MessageSquare className="w-4 h-4" /> Mở tin nhắn
                  </a>
                </div>
              </div>
            ))}
            <p className="sm:col-span-2 text-xs text-muted">Bạn có thể sửa lại cho hợp rồi gửi cho người bạn tin. Web không tự gửi gì cả.</p>
          </div>
        )}
      </div>
    </section>
  );
};
