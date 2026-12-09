// ============================================================
// ÂM THANH (tạo bằng Web Audio của trình duyệt, không dùng file nhạc → không lo bản quyền, không tốn tải)
// - playTing: bấm nút   - playCorrect / playWrong: trả lời đúng / sai   - playChest: mở rương kho báu
// - startMusic / stopMusic: nhạc nền vui nhộn ở Bản đồ chinh phục
// Có thể tắt toàn bộ âm thanh (nút loa ở đầu trang) hoặc chỉ tắt nhạc nền. Lựa chọn được nhớ trên máy.
// ============================================================

const SOUND_KEY = "aiyc_sound_off";
const MUSIC_KEY = "aiyc_music_off";

const read = (k: string) => {
  try {
    return localStorage.getItem(k) === "1";
  } catch {
    return false;
  }
};
const write = (k: string, v: boolean) => {
  try {
    localStorage.setItem(k, v ? "1" : "0");
  } catch {}
};

let soundOff = read(SOUND_KEY);
let musicOff = read(MUSIC_KEY);
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((f) => f());

export const isSoundOn = () => !soundOff;
export const isMusicOn = () => !soundOff && !musicOff;
export const subscribeSound = (f: () => void) => {
  listeners.add(f);
  return () => listeners.delete(f);
};
export function setSoundOn(on: boolean) {
  soundOff = !on;
  write(SOUND_KEY, soundOff);
  if (!on) stopMusic();
  emit();
}
export function setMusicOn(on: boolean) {
  musicOff = !on;
  write(MUSIC_KEY, musicOff);
  if (!on) stopMusic();
  emit();
}

let ctx: AudioContext | null = null;
function audio(): AudioContext | null {
  if (soundOff) return null;
  try {
    const AC = window.AudioContext || (window as any).webkitAudioContext;
    if (!AC) return null;
    if (!ctx) ctx = new AC();
    if (ctx.state === "suspended") ctx.resume().catch(() => {});
    return ctx;
  } catch {
    return null;
  }
}

function note(ac: AudioContext, freq: number, at: number, dur: number, type: OscillatorType, vol: number, out: AudioNode = ac.destination) {
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, at);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(vol, at + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(out);
  o.start(at);
  o.stop(at + dur + 0.02);
}

/** Tiếng "ting" nhẹ khi bấm */
export function playTing() {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  note(ac, 1318.5, t, 0.12, "triangle", 0.045);
  note(ac, 1975.5, t + 0.045, 0.14, "sine", 0.03);
}

/** Trả lời đúng: chuỗi nốt đi lên vui tai */
export function playCorrect() {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => note(ac, f, t + i * 0.085, 0.22, "triangle", 0.085));
}

/** Trả lời sai: hai nốt đi xuống, nhẹ nhàng (không gây khó chịu) */
export function playWrong() {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  note(ac, 392, t, 0.2, "sine", 0.08);
  note(ac, 311.13, t + 0.17, 0.32, "sine", 0.08);
}

/** Mở rương kho báu: tiếng lấp lánh */
export function playChest() {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98, 2093].forEach((f, i) => note(ac, f, t + i * 0.07, 0.35, i % 2 ? "sine" : "triangle", 0.07));
  note(ac, 261.63, t, 0.6, "sine", 0.06);
}

// ---------- Nhạc nền Bản đồ chinh phục ----------
// 4 ô nhịp vòng lặp (C – G – Am – F), giai điệu ngũ cung tươi vui, 116 nhịp/phút
const NOTE = { C3: 130.81, F2: 87.31, G2: 98, A2: 110, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880, C6: 1046.5 } as const;
const MELODY: (keyof typeof NOTE | null)[] = [
  "E5", "G5", "A5", "G5", "E5", null, "D5", "E5",
  "D5", "G5", "G5", "E5", "D5", null, "C5", "D5",
  "E5", "A5", "C6", "A5", "G5", null, "E5", "G5",
  "A5", "G5", "E5", "D5", "C5", null, "C5", null,
];
const BASS: (keyof typeof NOTE)[] = ["C3", "G2", "A2", "F2"];
const STEP = 60 / 116 / 2; // nốt móc đơn

let timer: number | null = null;
let master: GainNode | null = null;
let nextTime = 0;
let step = 0;

function schedule() {
  if (!ctx || !master) return;
  while (nextTime < ctx.currentTime + 0.3) {
    const m = MELODY[step % MELODY.length];
    if (m) note(ctx, NOTE[m], nextTime, STEP * 1.6, "triangle", 0.5, master);
    if (step % 8 === 0) note(ctx, NOTE[BASS[Math.floor(step / 8) % 4]], nextTime, STEP * 7, "sine", 0.7, master);
    if (step % 2 === 1) note(ctx, 3500, nextTime, 0.03, "square", 0.04, master); // tiếng gõ nhẹ
    nextTime += STEP;
    step += 1;
  }
}

export function startMusic() {
  if (!isMusicOn() || timer !== null) return;
  const ac = audio();
  if (!ac) return;
  master = ac.createGain();
  master.gain.setValueAtTime(0.0001, ac.currentTime);
  master.gain.exponentialRampToValueAtTime(0.09, ac.currentTime + 1.2);
  master.connect(ac.destination);
  nextTime = ac.currentTime + 0.1;
  step = 0;
  timer = window.setInterval(schedule, 120);
  schedule();
}

export function stopMusic() {
  if (timer !== null) {
    window.clearInterval(timer);
    timer = null;
  }
  if (master && ctx) {
    const m = master;
    try {
      m.gain.cancelScheduledValues(ctx.currentTime);
      m.gain.setValueAtTime(m.gain.value, ctx.currentTime);
      m.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.4);
      window.setTimeout(() => m.disconnect(), 500);
    } catch {}
  }
  master = null;
}

// ---------- Nhạc chúc mừng (khi bắn pháo hoa / nhận giấy khen) ----------
// Giai điệu kèn tự soạn (không lấy từ bài hát nào), phát 1 lần rồi tự dừng.
// short: ~4 giây cho lời chúc nhỏ; long: ~9 giây cho giấy khen. Trả về hàm dừng nhạc.
const F: Record<string, number> = {
  G3: 196, C4: 261.63, E4: 329.63, F4: 349.23, G4: 392, A4: 440, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880, C6: 1046.5,
};
// [nốt, số phách bắt đầu, độ dài phách]
const FANFARE_SHORT: [string, number, number][] = [
  ["G4", 0, 0.33], ["G4", 0.33, 0.33], ["G4", 0.66, 0.33], ["C5", 1, 1.5],
  ["E5", 2.5, 0.5], ["D5", 3, 0.5], ["E5", 3.5, 0.5], ["G5", 4, 2],
];
const FANFARE_LONG: [string, number, number][] = [
  ...FANFARE_SHORT,
  ["A5", 6, 0.5], ["G5", 6.5, 0.5], ["E5", 7, 0.5], ["C5", 7.5, 0.5],
  ["D5", 8, 0.75], ["E5", 8.75, 0.25], ["F5", 9, 0.5], ["E5", 9.5, 0.5], ["D5", 10, 1],
  ["G4", 11, 0.33], ["C5", 11.33, 0.33], ["E5", 11.66, 0.33], ["G5", 12, 0.5], ["A5", 12.5, 0.5], ["C6", 13, 3],
];
// Hợp âm đệm theo phách: [phách, các nốt]
const PADS_SHORT: [number, string[]][] = [[1, ["C4", "E4", "G4"]], [4, ["C4", "E4", "G4"]]];
const PADS_LONG: [number, string[]][] = [...PADS_SHORT, [6, ["F4", "A4", "C5"]], [8, ["G3", "B4", "D5"]], [11, ["G3", "B4", "F4"]], [13, ["C4", "E4", "G4"]]];

let fanfareGain: GainNode | null = null;

export function playFanfare(long = false): () => void {
  const ac = audio();
  if (!ac) return () => {};
  stopFanfare();
  const beat = 60 / 132;
  const t0 = ac.currentTime + 0.05;
  const out = ac.createGain();
  out.gain.value = 0.9;
  // Lọc bớt tiếng chói cho giống kèn đồng
  const lp = ac.createBiquadFilter();
  lp.type = "lowpass";
  lp.frequency.value = 2600;
  lp.connect(out).connect(ac.destination);
  fanfareGain = out;

  const brass = (freq: number, at: number, dur: number) => {
    [0, 4].forEach((detune) => {
      const o = ac.createOscillator();
      const g = ac.createGain();
      o.type = "sawtooth";
      o.frequency.setValueAtTime(freq, at);
      o.detune.value = detune;
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(0.05, at + 0.03);
      g.gain.setValueAtTime(0.05, at + Math.max(0.04, dur - 0.08));
      g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
      o.connect(g).connect(lp);
      o.start(at);
      o.stop(at + dur + 0.02);
    });
  };
  const notes = long ? FANFARE_LONG : FANFARE_SHORT;
  notes.forEach(([n, b, d]) => brass(F[n], t0 + b * beat, d * beat * 0.95));
  (long ? PADS_LONG : PADS_SHORT).forEach(([b, chord]) =>
    chord.forEach((n) => note(ac, F[n], t0 + b * beat, beat * 2.4, "triangle", 0.05, out))
  );
  // Trống: tiếng "bùm" trầm ở các phách chính
  const lastBeat = long ? 16 : 6;
  for (let b = 1; b < lastBeat; b += 1) note(ac, 70, t0 + b * beat, 0.25, "sine", b % 2 ? 0.18 : 0.1, out);
  // Chuông lấp lánh ở cuối
  const endAt = t0 + (lastBeat - 2) * beat;
  [1567.98, 2093, 2637, 3136].forEach((f, i) => note(ac, f, endAt + i * 0.08, 0.5, "sine", 0.035, out));

  return stopFanfare;
}

export function stopFanfare() {
  if (fanfareGain && ctx) {
    const g = fanfareGain;
    try {
      g.gain.cancelScheduledValues(ctx.currentTime);
      g.gain.setValueAtTime(g.gain.value, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.3);
      window.setTimeout(() => g.disconnect(), 400);
    } catch {}
  }
  fanfareGain = null;
}

/** Tiếng "bụp" nhỏ khi pháo hoa nổ */
export function playPop() {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime;
  const len = Math.floor(ac.sampleRate * 0.25);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const f = ac.createBiquadFilter();
  f.type = "lowpass";
  f.frequency.value = 900 + Math.random() * 700;
  const g = ac.createGain();
  g.gain.value = 0.12;
  src.connect(f).connect(g).connect(ac.destination);
  src.start(t);
}
