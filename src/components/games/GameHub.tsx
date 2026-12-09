"use client";

import { useEffect, useRef, useState } from "react";
import { nowMs } from "@/lib/format";
import { dict } from "@/lib/i18n";
import { BreathCircle } from "@/components/BreathCircle";
import { type CardId, GameCards } from "./BrainGym";
import { useLocale } from "../LocaleProvider";
import { GameGuide } from "./GameGuide";
import { GoNoGo } from "./GoNoGo";
import { MemorySequence } from "./MemorySequence";
import { PatternNext } from "./PatternNext";
import { Stroop } from "./Stroop";
import { ReportContext, type GameRun } from "./ui";

const GAMES = [
  { id: "breath", name: "Breathing Bubble", age: "5+" },
  { id: "memory", name: "Memory Sequence", age: "5+" },
  { id: "gonogo", name: "Go/No-Go", age: "5+" },
  { id: "stroop", name: "Color-Word Stroop", age: "8+" },
  { id: "pattern", name: "Pattern Next", age: "8+" },
] as const;

type Id = (typeof GAMES)[number]["id"];

/** Card ids (shared with the public /games page) → games playable here. */
const FROM_CARD: Partial<Record<CardId, Id>> = { memory: "memory", gonogo: "gonogo", stroop: "stroop", breathing: "breath", pattern: "pattern" };
const TO_CARD = Object.fromEntries(Object.entries(FROM_CARD).map(([c, i]) => [i, c])) as Record<Id, CardId>;
type Info = { skill: string; how: string };

const T = dict({
  th: {
    games: {
      breath: { skill: "EQ · Art of Focus", how: "มองลูกบอล หายใจเข้าตอนขยาย หายใจออกตอนหด 4 วินาทีเท่ากัน" },
      memory: { skill: "IQ · EF ความจำใช้งาน", how: "ดูช่องสีที่กระพริบ แล้วกดตามลำดับ ลำดับจะยาวขึ้นทุกด่าน" },
      gonogo: { skill: "EF การยับยั้ง · AQ", how: "เห็นผลไม้ให้กดเร็ว ๆ เห็นระเบิดห้ามกด" },
      stroop: { skill: "EF ต้านสิ่งรบกวน", how: "ตอบสีของตัวอักษรที่เห็น ไม่ใช่คำที่อ่านได้" },
      pattern: { skill: "IQ ตรรกะ", how: "ดูกฎของแถวภาพ แล้วเลือกภาพที่มาต่อในช่อง ?" },
    } as Record<Id, Info>,
    years: "ปี",
    pick: "เลือกเกม",
    saving: "กำลังบันทึกคะแนน…",
    saveFail: "บันทึกคะแนนไม่สำเร็จ ลองใหม่อีกครั้ง",
    saved: "บันทึกแล้ว",
    done: "ฝึกเสร็จแล้ว บันทึกเลย",
    wait: "หายใจตามอย่างน้อย 2 รอบ…",
  },
  en: {
    games: {
      breath: { skill: "EQ · Art of Focus", how: "Watch the ball: breathe in as it grows, out as it shrinks, 4 seconds each" },
      memory: { skill: "IQ · EF working memory", how: "Watch the pads light up, then tap them in order. The sequence gets longer each level" },
      gonogo: { skill: "EF inhibition · AQ", how: "Tap fast when you see fruit. Don't tap the bomb" },
      stroop: { skill: "EF resisting distraction", how: "Answer the colour of the ink, not the word you read" },
      pattern: { skill: "IQ logic", how: "Work out the rule in the row of pictures, then pick the one that comes next" },
    },
    years: "yrs",
    pick: "Choose a game",
    saving: "Saving score…",
    saveFail: "Couldn't save the score. Please try again",
    saved: "Saved",
    done: "Finished, save it",
    wait: "Follow at least 2 breaths…",
  },
  zh: {
    games: {
      breath: { skill: "EQ · Art of Focus", how: "看着圆球：变大时吸气，缩小时呼气，各 4 秒" },
      memory: { skill: "IQ · EF 工作记忆", how: "看色块闪烁，然后按顺序点击，每关序列都会变长" },
      gonogo: { skill: "EF 抑制力 · AQ", how: "看到水果快点，看到炸弹别点" },
      stroop: { skill: "EF 抗干扰", how: "回答字的颜色，而不是字的意思" },
      pattern: { skill: "IQ 逻辑", how: "找出这一排图案的规律，选出下一个图案" },
    },
    years: "岁",
    pick: "选择游戏",
    saving: "正在保存分数…",
    saveFail: "分数保存失败，请重试",
    saved: "已保存",
    done: "练习完成，保存",
    wait: "跟着至少呼吸 2 次…",
  },
});

type Props = {
  /** Saves a finished round and returns a status line. Omit for the public demo. */
  onSave?: (run: GameRun) => Promise<string>;
  /** Shown instead of the game, e.g. when today's time limit is used up. */
  locked?: string | null;
};

export function GameHub({ onSave, locked }: Props) {
  const t = T[useLocale()];
  const [id, setId] = useState<Id>("memory");
  const [status, setStatus] = useState<string | null>(null);
  const game = GAMES.find((g) => g.id === id)!;
  const panel = useRef<HTMLElement>(null);

  function report(run: GameRun) {
    if (!onSave) return;
    setStatus(t.saving);
    onSave(run).then(setStatus, () => setStatus(t.saveFail));
  }

  return (
    <div className="grid gap-6">
      <nav aria-label={t.pick}>
        <GameCards
          selected={TO_CARD[id]}
          playable={Object.keys(FROM_CARD)}
          onSelect={(c) => {
            const next = FROM_CARD[c];
            if (!next) return;
            setId(next);
            setStatus(null);
            panel.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
        />
      </nav>
      <section ref={panel} className="panel scroll-mt-24" aria-live="polite">
        <div>
          <span className="inline-block rounded-full bg-sun-tint px-3 py-0.5 text-xs font-semibold text-sun">{t.games[id].skill} · {game.age} {t.years}</span>
          <h2 className="mt-2 text-2xl font-semibold">{game.name}</h2>
          <p className="mt-1 text-soft">{t.games[id].how}</p>
        </div>
        <GameGuide id={id} saves={!!onSave} />
        {locked ? (
          <p className="rounded-xl bg-sun-tint px-4 py-6 text-center font-medium text-sun">{locked}</p>
        ) : (
          <ReportContext value={report}>
            {id === "breath" && <BreathCircle />}
            {id === "breath" && onSave && <BreathDone t={t} />}
            {id === "memory" && <MemorySequence />}
            {id === "gonogo" && <GoNoGo />}
            {id === "stroop" && <Stroop />}
            {id === "pattern" && <PatternNext />}
          </ReportContext>
        )}
        {status && <p className="hint text-center" role="status">{status}</p>}
      </section>
    </div>
  );
}

/** Breathing has no win state: the child presses "done" after at least 2 breaths (16 s). */
function BreathDone({ t }: { t: { saved: string; done: string; wait: string } }) {
  const startedAt = useRef(0);
  const [ready, setReady] = useState(false);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    startedAt.current = nowMs();
    const timer = setTimeout(() => setReady(true), 16000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ReportContext.Consumer>
      {(report) => (
        <button
          className="btn-ghost justify-self-center"
          disabled={!ready || sent}
          onClick={() => {
            const sec = Math.round((nowMs() - startedAt.current) / 1000);
            setSent(true);
            report({ code: "breathing_bubble", level: 1, score: Math.floor(sec / 8), accuracy: null, reaction_ms: null, duration_s: sec });
          }}
        >
          {sent ? t.saved : ready ? t.done : t.wait}
        </button>
      )}
    </ReportContext.Consumer>
  );
}
