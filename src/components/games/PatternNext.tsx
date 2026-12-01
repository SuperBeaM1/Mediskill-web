"use client";

import { useEffect, useRef, useState } from "react";
import { nowMs, rand } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { useLocale } from "../LocaleProvider";
import { GameResult, StartButton, useReport } from "./ui";

/* Ported from MeditSkillGame-main/js/games/pattern.js (public/brain-gym/games/pattern.html).
   Each tile has 4 attributes; a puzzle varies 1–2 of them on a fixed cycle and asks for the next tile.
   Difficulty adapts: 2 right in a row = next level, 2 wrong in a row = previous level. */

const TRIALS = 10;
const MAX_LEVEL = 4;
const PAUSE_MS = 1100;

const SHAPES = ["circle", "square", "triangle", "diamond"] as const;
const COLORS = ["#F28A1E", "#4F8CFF", "#E0B400", "#B07CFF"] as const; // orange, blue, yellow, purple (no red/green pair)
const SIZES = ["s", "m", "l"] as const;
const ROTS = [0, 90, 180, 270] as const;
const SCALE = { s: 0.55, m: 0.78, l: 1 };

type Tile = { shape: (typeof SHAPES)[number]; color: (typeof COLORS)[number]; size: (typeof SIZES)[number]; rot: (typeof ROTS)[number] };
type Attr = keyof Tile;
const VALUES: { [K in Attr]: readonly Tile[K][] } = { shape: SHAPES, color: COLORS, size: SIZES, rot: ROTS };

/* 0: A B A B ?   1: A B C A B ?   2: two attributes at once   3: two attributes, cycles of 2 and 3   4: full rotation + colour or size */
const LEVELS: { periods: number[]; pool: Attr[]; pool2?: Attr[]; shown: number; opts: number }[] = [
  { periods: [2], pool: ["shape", "color"], shown: 4, opts: 3 },
  { periods: [3], pool: ["shape", "color", "size"], shown: 5, opts: 3 },
  { periods: [2, 2], pool: ["shape", "color", "size"], shown: 5, opts: 4 },
  { periods: [2, 3], pool: ["shape", "color", "size"], shown: 6, opts: 4 },
  { periods: [4, 2], pool: ["rot"], pool2: ["color", "size"], shown: 6, opts: 4 },
];

type Puzzle = { seq: Tile[]; answer: Tile; options: Tile[]; correct: number };

const rnd = (k: number) => Math.floor(rand() * k);
const choose = <T,>(arr: readonly T[]) => arr[rnd(arr.length)];
function shuffle<T>(arr: T[]) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = rnd(i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
const key = (t: Tile) => `${t.shape}|${t.color}|${t.size}|${t.rot}`;
const withAttr = (t: Tile, a: Attr, v: Tile[Attr]) => ({ ...t, [a]: v }) as Tile;

function makePuzzle(level: number): Puzzle {
  const L = LEVELS[level];
  const attrs: Attr[] = level === 4 ? ["rot", choose(L.pool2!)] : shuffle([...L.pool]).slice(0, L.periods.length);

  const base: Tile = { shape: choose(SHAPES), color: choose(COLORS), size: choose(SIZES), rot: 0 };
  if (attrs.includes("rot")) base.shape = "triangle"; // direction must be visible when rotating

  const vals = {} as Record<Attr, Tile[Attr][]>;
  const offs = {} as Record<Attr, number>;
  attrs.forEach((a, i) => {
    vals[a] = shuffle([...VALUES[a]] as Tile[Attr][]).slice(0, L.periods[i]);
    offs[a] = level === 2 && i === 1 ? 1 : 0; // level 2: the second attribute cycles out of phase
  });

  const items: Tile[] = [];
  for (let i = 0; i <= L.shown; i++) {
    let t = { ...base };
    attrs.forEach((a, j) => (t = withAttr(t, a, vals[a][(i + offs[a]) % L.periods[j]])));
    items.push(t);
  }
  const answer = items[L.shown];

  // Wrong options: "repeat the last tile" first (the most common trap), then one-attribute changes, then red herrings.
  const mut: Tile[] = [];
  attrs.forEach((a) => VALUES[a].forEach((v) => v !== answer[a] && mut.push(withAttr(answer, a, v))));
  const herrings: Tile[] = [];
  (["shape", "color", "size"] as const).forEach((a) => {
    if (attrs.includes(a)) return;
    VALUES[a].forEach((v) => v !== answer[a] && herrings.push(withAttr(answer, a, v)));
  });
  const cands = [items[L.shown - 1], ...shuffle(mut), items[L.shown - 2], ...shuffle(herrings)];

  const seen = new Set([key(answer)]);
  const options = [answer];
  for (const c of cands) {
    if (options.length >= L.opts) break;
    if (!seen.has(key(c))) {
      seen.add(key(c));
      options.push(c);
    }
  }
  shuffle(options);
  return { seq: items.slice(0, L.shown), answer, options, correct: options.findIndex((o) => key(o) === key(answer)) };
}

function Shape({ t }: { t: Tile }) {
  const R = 20 * SCALE[t.size];
  let el;
  if (t.shape === "circle") el = <circle cx="24" cy="24" r={R} fill={t.color} />;
  else if (t.shape === "square") el = <rect x={24 - R} y={24 - R} width={2 * R} height={2 * R} rx="3" fill={t.color} />;
  else if (t.shape === "triangle")
    el = <polygon points={`24,${24 - R} ${24 + R},${24 + 0.8 * R} ${24 - R},${24 + 0.8 * R}`} fill={t.color} transform={`rotate(${t.rot} 24 24)`} />;
  else el = <polygon points={`24,${24 - R} ${24 + R},24 24,${24 + R} ${24 - R},24`} fill={t.color} />;
  return (
    <svg viewBox="0 0 48 48" className="size-full" aria-hidden="true">
      {el}
    </svg>
  );
}

const T = dict({
  th: {
    shape: { circle: "วงกลม", square: "สี่เหลี่ยม", triangle: "สามเหลี่ยม", diamond: "ข้าวหลามตัด" },
    color: ["สีส้ม", "สีน้ำเงิน", "สีเหลือง", "สีม่วง"],
    size: { s: "ขนาดเล็ก", m: "ขนาดกลาง", l: "ขนาดใหญ่" },
    rot: { 0: "หันขึ้น", 90: "หันขวา", 180: "หันลง", 270: "หันซ้าย" },
    q: (n: number, of: number) => `ข้อ ${n}/${of} · ภาพไหนมาต่อ?`,
    blank: "ช่องที่ต้องเติม",
    right: "ถูกต้อง",
    wrong: "ไม่ถูก ภาพที่ถูกขึ้นในช่อง “?” แล้ว",
    great: "หากฎเก่งมาก!",
    good: "ดีมาก ลองอีกรอบนะ",
    correct: "ตอบถูก",
    level: "ระดับสูงสุด",
    speed: "เวลาตอบเฉลี่ย",
    sec: (s: string) => `${s} วิ`,
  },
  en: {
    shape: { circle: "circle", square: "square", triangle: "triangle", diamond: "diamond" },
    color: ["orange", "blue", "yellow", "purple"],
    size: { s: "small", m: "medium", l: "large" },
    rot: { 0: "pointing up", 90: "pointing right", 180: "pointing down", 270: "pointing left" },
    q: (n: number, of: number) => `Question ${n}/${of} · Which picture comes next?`,
    blank: "Blank to fill",
    right: "Correct",
    wrong: "Not quite. The right picture is now in the “?” box",
    great: "Great pattern spotting!",
    good: "Well done, try another round",
    correct: "Correct",
    level: "Highest level",
    speed: "Average answer time",
    sec: (s: string) => `${s} s`,
  },
  zh: {
    shape: { circle: "圆形", square: "正方形", triangle: "三角形", diamond: "菱形" },
    color: ["橙色", "蓝色", "黄色", "紫色"],
    size: { s: "小", m: "中", l: "大" },
    rot: { 0: "朝上", 90: "朝右", 180: "朝下", 270: "朝左" },
    q: (n: number, of: number) => `第 ${n}/${of} 题 · 下一个是哪个图案？`,
    blank: "需要填写的格子",
    right: "答对了",
    wrong: "不对，正确的图案已经放进“?”格子里了",
    great: "找规律真厉害！",
    good: "很棒，再来一轮吧",
    correct: "答对",
    level: "最高级别",
    speed: "平均作答时间",
    sec: (s: string) => `${s} 秒`,
  },
});

export function PatternNext() {
  const t = T[useLocale()];
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [n, setN] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [rts, setRts] = useState<number[]>([]);
  const [maxReached, setMaxReached] = useState(0);
  const [done, setDone] = useState(false);
  const lv = useRef({ level: 0, streak: 0, wrongStreak: 0 });
  const shownAt = useRef(0);
  const startedAt = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const report = useReport();

  useEffect(() => () => clearTimeout(timer.current), []);

  function show(level: number) {
    setPuzzle(makePuzzle(level));
    setPicked(null);
    shownAt.current = nowMs();
  }

  function start() {
    clearTimeout(timer.current);
    lv.current = { level: 0, streak: 0, wrongStreak: 0 };
    setN(0);
    setCorrect(0);
    setRts([]);
    setMaxReached(0);
    setDone(false);
    startedAt.current = nowMs();
    show(0);
  }

  function answer(i: number) {
    if (!puzzle || picked != null) return;
    setPicked(i);
    const rt = Math.round(nowMs() - shownAt.current);
    const ok = i === puzzle.correct;
    const s = lv.current;
    if (ok) {
      s.wrongStreak = 0;
      s.streak++;
      if (s.streak >= 2 && s.level < MAX_LEVEL) {
        s.level++;
        s.streak = 0;
      }
    } else {
      s.streak = 0;
      s.wrongStreak++;
      if (s.wrongStreak >= 2 && s.level > 0) {
        s.level--;
        s.wrongStreak = 0;
      }
    }
    const hits = correct + (ok ? 1 : 0);
    const all = ok ? [...rts, rt] : rts;
    const top = Math.max(maxReached, s.level);
    setCorrect(hits);
    setRts(all);
    setMaxReached(top);

    timer.current = setTimeout(() => {
      if (n + 1 >= TRIALS) {
        report({
          code: "pattern_next",
          level: top + 1,
          score: hits,
          accuracy: Math.round((hits / TRIALS) * 100),
          reaction_ms: all.length ? Math.round(all.reduce((a, b) => a + b, 0) / all.length) : null,
          duration_s: Math.round((nowMs() - startedAt.current) / 1000),
        });
        setPuzzle(null);
        setDone(true);
      } else {
        setN(n + 1);
        show(s.level);
      }
    }, PAUSE_MS);
  }

  const label = (x: Tile) =>
    [t.shape[x.shape], t.color[COLORS.indexOf(x.color)], t.size[x.size], x.shape === "triangle" ? t.rot[x.rot] : ""].filter(Boolean).join(" ");

  if (done) {
    const avg = rts.length ? (rts.reduce((a, b) => a + b, 0) / rts.length / 1000).toFixed(1) : "–";
    return (
      <GameResult
        title={correct >= 8 ? t.great : t.good}
        stats={[[t.correct, `${correct}/${TRIALS}`], [t.level, `${maxReached + 1}/5`], [t.speed, rts.length ? t.sec(avg) : avg]]}
        onRetry={start}
      />
    );
  }
  if (!puzzle) return <StartButton onClick={start} />;

  const answered = picked != null;
  const ok = picked === puzzle.correct;

  return (
    <div className="grid justify-items-center gap-5">
      <p className="hint">{t.q(n + 1, TRIALS)}</p>
      <div className="flex w-full flex-wrap justify-center gap-1.5 rounded-2xl bg-mute p-3">
        {puzzle.seq.map((x, i) => (
          <div key={i} role="img" aria-label={label(x)} className="grid size-13 place-items-center rounded-xl border border-line bg-white p-1.5">
            <Shape t={x} />
          </div>
        ))}
        <div
          role="img"
          aria-label={answered ? label(puzzle.answer) : t.blank}
          className={`grid size-13 place-items-center rounded-xl border-2 border-sun bg-white p-1.5 font-display text-2xl font-semibold text-sun ${answered ? "" : "border-dashed"}`}
        >
          {answered ? <Shape t={puzzle.answer} /> : "?"}
        </div>
      </div>
      <div className="grid w-full max-w-[380px] grid-cols-[repeat(auto-fit,minmax(84px,1fr))] gap-3">
        {puzzle.options.map((x, i) => {
          const state = answered && i === puzzle.correct ? "border-[#2e9e5b]" : answered && i === picked ? "border-err" : "border-line hover:border-brand";
          return (
            <button
              key={key(x)}
              type="button"
              aria-label={label(x)}
              disabled={answered}
              onClick={() => answer(i)}
              className={`grid aspect-square cursor-pointer place-items-center rounded-2xl border-2 bg-white p-3 transition disabled:cursor-default ${state}`}
            >
              <Shape t={x} />
            </button>
          );
        })}
      </div>
      <p className={`min-h-[1.65em] font-medium ${ok ? "text-[#2e7d4f]" : "text-err"}`} aria-live="polite">
        {answered ? (ok ? t.right : t.wrong) : ""}
      </p>
    </div>
  );
}
