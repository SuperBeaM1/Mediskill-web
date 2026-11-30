"use client";

import { useEffect, useRef, useState } from "react";
import { nowMs, rand as rnd } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { useLocale } from "../LocaleProvider";
import { GameResult, StartButton, useReport } from "./ui";

const PADS = [
  { id: "blue", base: "bg-[#2b3f9e]", lit: "bg-[#7d93ff]" },
  { id: "orange", base: "bg-[#c4570a]", lit: "bg-[#ffb070]" },
  { id: "yellow", base: "bg-[#b88a00]", lit: "bg-[#ffd95a]" },
  { id: "green", base: "bg-[#1f7a45]", lit: "bg-[#6ee09c]" },
];

const T = dict({
  th: {
    pads: ["น้ำเงิน", "ส้ม", "เหลือง", "เขียว"],
    great: "เก่งมาก!", good: "ดีมาก ลองอีกรอบนะ", longest: "จำได้ยาวสุด", cells: (n: number) => `${n} ช่อง`,
    watch: "ดูให้ดีนะ…", turn: (p: number, n: number) => `ถึงตาเรา กดตามลำดับ (${p}/${n})`, level: (lv: number, n: number) => `ด่าน ${lv} · ลำดับยาว ${n} ช่อง`,
  },
  en: {
    pads: ["Blue", "Orange", "Yellow", "Green"],
    great: "Excellent!", good: "Well done, try another round", longest: "Longest sequence", cells: (n: number) => `${n} pads`,
    watch: "Watch closely…", turn: (p: number, n: number) => `Your turn: tap in order (${p}/${n})`, level: (lv: number, n: number) => `Level ${lv} · sequence of ${n}`,
  },
  zh: {
    pads: ["蓝", "橙", "黄", "绿"],
    great: "太棒了！", good: "很棒，再来一轮吧", longest: "最长记住", cells: (n: number) => `${n} 格`,
    watch: "看仔细哦…", turn: (p: number, n: number) => `轮到你了，按顺序点击（${p}/${n}）`, level: (lv: number, n: number) => `第 ${lv} 关 · 序列长 ${n} 格`,
  },
});

type Phase = "idle" | "show" | "input" | "over";

export function MemorySequence() {
  const t = T[useLocale()];
  const [phase, setPhase] = useState<Phase>("idle");
  const [seq, setSeq] = useState<number[]>([]);
  const [lit, setLit] = useState<number | null>(null);
  const [pos, setPos] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const startedAt = useRef(0);
  const report = useReport();

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function play(next: number[]) {
    setSeq(next);
    setPos(0);
    setPhase("show");
    timers.current.forEach(clearTimeout);
    timers.current = [];
    next.forEach((p, i) => {
      timers.current.push(setTimeout(() => setLit(p), 700 + i * 700));
      timers.current.push(setTimeout(() => setLit(null), 700 + i * 700 + 450));
    });
    timers.current.push(setTimeout(() => setPhase("input"), 700 + next.length * 700));
  }

  function rand() {
    return Math.floor(rnd() * PADS.length);
  }

  function press(p: number) {
    if (phase !== "input") return;
    setLit(p);
    timers.current.push(setTimeout(() => setLit(null), 200));
    if (p !== seq[pos]) {
      setPhase("over");
      const span = seq.length - 1;
      report({ code: "memory_sequence", level: Math.max(span, 1), score: span, accuracy: null, reaction_ms: null, duration_s: Math.round((nowMs() - startedAt.current) / 1000) });
      return;
    }
    if (pos + 1 === seq.length) {
      setPhase("show");
      timers.current.push(setTimeout(() => play([...seq, rand()]), 500));
    } else {
      setPos(pos + 1);
    }
  }

  function start() {
    startedAt.current = nowMs();
    play([rand(), rand()]);
  }

  if (phase === "idle") return <StartButton onClick={start} />;
  if (phase === "over") {
    const span = seq.length - 1;
    return <GameResult title={span >= 5 ? t.great : t.good} stats={[[t.longest, t.cells(span)]]} onRetry={start} />;
  }

  return (
    <div className="grid justify-items-center gap-4">
      <p className="font-display text-lg font-medium">
        {phase === "show" ? t.watch : t.turn(pos + 1, seq.length)}
      </p>
      <div className="grid w-full max-w-[340px] grid-cols-2 gap-3">
        {PADS.map((p, i) => (
          <button
            key={p.id}
            aria-label={t.pads[i]}
            disabled={phase !== "input"}
            onClick={() => press(i)}
            className={`aspect-square cursor-pointer rounded-2xl transition duration-150 disabled:cursor-default ${lit === i ? `${p.lit} scale-105 shadow-lg` : p.base}`}
          />
        ))}
      </div>
      <p className="hint">{t.level(seq.length - 1, seq.length)}</p>
    </div>
  );
}
