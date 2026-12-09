import React, { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Download, X } from "lucide-react";
import { playFanfare, playPop, stopFanfare } from "../lib/sound";

// ============================================================
// BẮN PHÁO HOA CHÚC MỪNG (dùng chung cho cả web)
// - Pháo hoa vẽ bằng canvas, không cần thư viện ngoài
// - Hộp lời chúc ở giữa màn hình; có thể kèm GIẤY KHEN (tải về dạng ảnh PNG)
// - Người dùng bật "giảm chuyển động" thì chỉ bắn ít pháo hoa hơn
// ============================================================

export interface CertificateInfo {
  name: string; // tên / biệt danh người nhận
  title: string; // VD "NHÀ CHINH PHỤC TOÁN 7"
  reason: string; // VD "Đã chinh phục toàn bộ 9 chương của Cao nguyên Số hữu tỉ"
}

export interface CelebrationData {
  emoji?: string;
  title: string;
  message: string;
  certificate?: CertificateInfo;
}

interface Props {
  data: CelebrationData | null;
  onClose: () => void;
}

const COLORS = ["#ff4d6d", "#ffd60a", "#3a86ff", "#06d6a0", "#ff9f1c", "#c77dff", "#ff70a6", "#4cc9f0"];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  color: string;
  size: number;
  rocket?: boolean;
  targetY?: number;
}

/** Pháo hoa toàn màn hình (không chặn bấm chuột) */
export const Fireworks: React.FC<{ duration?: number; sound?: boolean }> = ({ duration = 5000, sound = true }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const parts: Particle[] = [];
    const W = () => window.innerWidth;
    const H = () => window.innerHeight;
    const pick = () => COLORS[Math.floor(Math.random() * COLORS.length)];

    const launch = () => {
      parts.push({
        x: W() * (0.15 + Math.random() * 0.7),
        y: H(),
        vx: (Math.random() - 0.5) * 2,
        vy: -(H() / 70 + Math.random() * 4),
        life: 0,
        max: 200,
        color: pick(),
        size: 3,
        rocket: true,
        targetY: H() * (0.12 + Math.random() * 0.35),
      });
    };
    let lastPop = 0;
    const burst = (x: number, y: number, color: string) => {
      // Tiếng nổ nhỏ (giới hạn để không ồn khi nhiều quả nổ cùng lúc)
      if (sound && performance.now() - lastPop > 180) {
        lastPop = performance.now();
        try {
          playPop();
        } catch {}
      }
      const n = reduce ? 30 : 70;
      const second = pick();
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n + Math.random() * 0.2;
        const sp = 2 + Math.random() * 5;
        parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: 55 + Math.random() * 35, color: i % 3 ? color : second, size: 2 + Math.random() * 2 });
      }
    };
    // Mưa giấy màu từ trên xuống cho vui mắt
    const confetti = () => {
      for (let i = 0; i < (reduce ? 20 : 60); i++) {
        parts.push({ x: Math.random() * W(), y: -20 - Math.random() * 200, vx: (Math.random() - 0.5) * 2, vy: 2 + Math.random() * 3, life: 0, max: 220, color: pick(), size: 5 + Math.random() * 4 });
      }
    };

    const start = performance.now();
    let lastLaunch = 0;
    let raf = 0;
    confetti();
    const tick = (t: number) => {
      const elapsed = t - start;
      const gap = reduce ? 900 : 380;
      if (elapsed < duration && t - lastLaunch > gap) {
        launch();
        if (!reduce && Math.random() < 0.4) launch();
        lastLaunch = t;
      }
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W(), H());
      ctx.globalCompositeOperation = "lighter";
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.life++;
        if (p.rocket) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy *= 0.985;
          if (p.y <= (p.targetY || 0) || p.vy > -1.5) {
            burst(p.x, p.y, p.color);
            parts.splice(i, 1);
            continue;
          }
          ctx.fillStyle = "#fff6c9";
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
          ctx.fill();
          continue;
        }
        const isConfetti = p.size >= 5;
        p.x += p.vx;
        p.y += p.vy;
        if (isConfetti) {
          p.vx += Math.sin((p.life + i) / 10) * 0.05;
        } else {
          p.vx *= 0.97;
          p.vy = p.vy * 0.97 + 0.06;
        }
        const alpha = Math.max(0, 1 - p.life / p.max);
        if (alpha <= 0 || p.y > H() + 30) {
          parts.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        if (isConfetti) {
          ctx.globalCompositeOperation = "source-over";
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.life + i) / 8);
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          ctx.restore();
          ctx.globalCompositeOperation = "lighter";
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }
      if (elapsed < duration || parts.length) raf = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, W(), H());
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [duration, sound]);

  return <canvas ref={ref} aria-hidden className="fixed inset-0 w-screen h-screen pointer-events-none z-[120]" />;
};

const todayVN = () => {
  const d = new Date();
  return `Ngày ${d.getDate()} tháng ${d.getMonth() + 1} năm ${d.getFullYear()}`;
};

/** Vẽ giấy khen ra ảnh PNG để tải về / in */
function downloadCertificate(c: CertificateInfo) {
  const W = 1600;
  const H = 1130;
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext("2d");
  if (!ctx) return;
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#fff8dc");
  g.addColorStop(1, "#ffe9b8");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  // Viền kép
  ctx.strokeStyle = "#c8102e";
  ctx.lineWidth = 18;
  ctx.strokeRect(40, 40, W - 80, H - 80);
  ctx.strokeStyle = "#d4a017";
  ctx.lineWidth = 6;
  ctx.strokeRect(78, 78, W - 156, H - 156);
  // Góc trang trí
  ctx.fillStyle = "#d4a017";
  [
    [78, 78],
    [W - 78, 78],
    [78, H - 78],
    [W - 78, H - 78],
  ].forEach(([x, y]) => {
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.textAlign = "center";
  ctx.fillStyle = "#263a56";
  ctx.font = "700 30px Nunito, 'Be Vietnam Pro', Arial, sans-serif";
  ctx.fillText("AI YOUTH COMPASS – LA BÀN TUỔI TEEN", W / 2, 170);
  ctx.fillStyle = "#c8102e";
  ctx.font = "900 120px Nunito, 'Be Vietnam Pro', Arial, sans-serif";
  ctx.fillText("GIẤY KHEN", W / 2, 320);
  ctx.fillStyle = "#263a56";
  ctx.font = "600 40px Nunito, 'Be Vietnam Pro', Arial, sans-serif";
  ctx.fillText("Trân trọng khen tặng bạn", W / 2, 420);
  ctx.fillStyle = "#1d5fb8";
  ctx.font = "italic 900 92px Nunito, 'Be Vietnam Pro', Arial, sans-serif";
  ctx.fillText(c.name, W / 2, 545);
  ctx.fillStyle = "#e2621b";
  ctx.font = "900 56px Nunito, 'Be Vietnam Pro', Arial, sans-serif";
  ctx.fillText(`Danh hiệu: ${c.title}`, W / 2, 655);
  ctx.fillStyle = "#1b2b36";
  ctx.font = "600 38px Nunito, 'Be Vietnam Pro', Arial, sans-serif";
  // Xuống dòng lí do nếu dài
  const words = c.reason.split(" ");
  const lines: string[] = [];
  let line = "";
  for (const w of words) {
    const t = line ? `${line} ${w}` : w;
    if (ctx.measureText(t).width > W - 360) {
      lines.push(line);
      line = w;
    } else line = t;
  }
  if (line) lines.push(line);
  lines.forEach((l, i) => ctx.fillText(l, W / 2, 750 + i * 52));
  ctx.font = "italic 600 32px Nunito, 'Be Vietnam Pro', Arial, sans-serif";
  ctx.fillStyle = "#5b6b77";
  ctx.fillText(todayVN(), W - 380, H - 170);
  // Huy chương
  ctx.fillStyle = "#c8102e";
  ctx.beginPath();
  ctx.moveTo(300, H - 260);
  ctx.lineTo(270, H - 140);
  ctx.lineTo(300, H - 160);
  ctx.lineTo(330, H - 140);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffcc33";
  ctx.beginPath();
  ctx.arc(300, H - 270, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c8102e";
  ctx.font = "900 70px Arial, sans-serif";
  ctx.fillText("★", 300, H - 245);

  const a = document.createElement("a");
  a.href = cv.toDataURL("image/png");
  a.download = `Giay khen - ${c.title}.png`.replace(/[^\p{L}\p{N} ._-]/gu, "");
  a.click();
}

/** Pháo hoa + hộp chúc mừng (có thể kèm giấy khen) */
export const Celebration: React.FC<Props> = ({ data, onClose: onCloseProp }) => {
  const closeRef = useRef(onCloseProp);
  closeRef.current = onCloseProp;
  const onClose = React.useCallback(() => closeRef.current(), []);
  useEffect(() => {
    if (!data) return;
    // Nhạc chúc mừng: bản dài cho giấy khen, bản ngắn cho lời chúc; đóng hộp là tắt nhạc
    try {
      playFanfare(Boolean(data.certificate));
    } catch {}
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    // Lời chúc nhỏ tự đóng sau vài giây; giấy khen thì để em tự đóng
    const t = data.certificate ? undefined : setTimeout(onClose, 6500);
    return () => {
      window.removeEventListener("keydown", onKey);
      if (t) clearTimeout(t);
      stopFanfare();
    };
  }, [data, onClose]);

  if (!data) return null;
  const c = data.certificate;

  return createPortal(
    <>
      <Fireworks key={data.title + data.message} duration={c ? 7000 : 4200} />
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-navy-deep/40 backdrop-blur-[2px] animate-fadeIn" onClick={onClose} role="dialog" aria-modal="true" aria-label={data.title}>
        <div
          onClick={(e) => e.stopPropagation()}
          className={`relative w-full ${c ? "max-w-xl" : "max-w-md"} rounded-3xl p-1.5 animate-rise`}
          style={{ background: "linear-gradient(135deg,#ff4d6d,#ffd60a,#06d6a0,#3a86ff,#c77dff)" }}
        >
          <div className="rounded-[20px] bg-gradient-to-b from-[#fffbea] to-[#fff1d6] p-5 sm:p-7 text-center space-y-3">
            <button onClick={onClose} aria-label="Đóng" className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/90 text-navy flex items-center justify-center shadow cursor-pointer hover:bg-white">
              <X className="w-5 h-5" />
            </button>

            {!c ? (
              <>
                <div className="text-6xl leading-none" aria-hidden>
                  {data.emoji || "🎉"}
                </div>
                <h3 className="text-2xl font-black text-[#e2621b]">{data.title}</h3>
                <p className="text-base font-semibold text-navy leading-relaxed">{data.message}</p>
                <button onClick={onClose} className="btn-3d btn-sun min-h-12 px-6 rounded-xl font-black cursor-pointer">
                  Cảm ơn nhé! 💛
                </button>
              </>
            ) : (
              <>
                <div className="text-xs font-black tracking-[0.2em] text-navy/70">AI YOUTH COMPASS</div>
                <div className="mx-auto max-w-md rounded-2xl border-[6px] border-double border-[#d4a017] bg-[#fffdf5] p-5 space-y-2 shadow-inner">
                  <div className="text-4xl" aria-hidden>
                    🏆
                  </div>
                  <div className="text-3xl sm:text-4xl font-black text-[#c8102e] tracking-wide">GIẤY KHEN</div>
                  <div className="text-sm font-semibold text-muted">Trân trọng khen tặng bạn</div>
                  <div className="text-2xl sm:text-3xl font-black italic text-ocean-dark break-words">{c.name}</div>
                  <div className="inline-block px-3 py-1 rounded-full bg-[#ffedd5] text-[#b44a0e] text-sm font-black">🎖️ {c.title}</div>
                  <p className="text-sm text-ink font-semibold">{c.reason}</p>
                  <div className="text-xs italic text-muted">{todayVN()}</div>
                </div>
                <p className="text-base font-bold text-navy">{data.message}</p>
                <div className="flex flex-wrap justify-center gap-2.5">
                  <button onClick={() => downloadCertificate(c)} className="btn-3d btn-mint min-h-12 px-5 rounded-xl font-black inline-flex items-center gap-2 cursor-pointer">
                    <Download className="w-4 h-4" /> Tải giấy khen
                  </button>
                  <button onClick={onClose} className="btn-3d btn-sun min-h-12 px-5 rounded-xl font-black cursor-pointer">
                    Tuyệt vời! 🎉
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </>,
    document.body
  );
};

// Lời chúc sau mỗi hoạt động chăm sóc bản thân (chọn ngẫu nhiên)
export const SELF_CARE_CHEERS = [
  "Bạn vừa làm một việc nhỏ nhưng thật tử tế cho tâm hồn mình. Cây cảm xúc đang mỉm cười đó! 🌱",
  "Mỗi phút dành cho bản thân là một hạt mầm bình yên. Hôm nay bạn đã gieo thêm một hạt rồi!",
  "Bạn đã dừng lại, hít thở và lắng nghe chính mình. Điều đó thật đáng tự hào!",
  "Một chút dịu dàng cho bản thân hôm nay, tâm hồn bạn lại xanh thêm một chiếc lá. 🍃",
  "Chăm sóc bản thân cũng là một kỹ năng, và bạn vừa luyện tập nó rất tốt!",
  "Bạn đối xử tử tế với chính mình, giống như cách bạn vẫn tử tế với người khác. Tuyệt lắm!",
];
export const randomCheer = (list: string[]) => list[Math.floor(Math.random() * list.length)];
