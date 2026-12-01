"use server";

import { revalidateAll } from "@/lib/revalidate";
import type { GameRun } from "@/components/games/ui";
import { dict } from "@/lib/i18n";
import { actionLocale } from "@/lib/action-locale";
import { requireUser } from "@/lib/supabase/server";

const T = dict({
  th: { invalid: "ข้อมูลคะแนนไม่ถูกต้อง", noGame: "ไม่พบเกมนี้ในระบบ", failed: "บันทึกคะแนนไม่สำเร็จ ลองใหม่อีกครั้ง", saved: "บันทึกคะแนนแล้ว ดูประวัติได้ด้านล่าง" },
  en: { invalid: "Invalid score data", noGame: "This game isn't in the system", failed: "Couldn't save the score. Please try again", saved: "Score saved. See your history below" },
  zh: { invalid: "分数数据无效", noGame: "系统中找不到此游戏", failed: "分数保存失败，请重试", saved: "分数已保存，可在下方查看记录" },
});

const UUID = /^[0-9a-f-]{36}$/i;
const CODES = new Set<GameRun["code"]>(["memory_sequence", "go_no_go", "stroop", "breathing_bubble", "pattern_next"]);
const int = (v: unknown, min: number, max: number) => typeof v === "number" && Number.isInteger(v) && v >= min && v <= max;

/** Saves one finished round. RLS only lets a parent insert rows for their own child. */
export async function saveGameSession(childId: string, run: GameRun): Promise<string> {
  const t = T[await actionLocale()];
  if (
    !UUID.test(childId) ||
    !CODES.has(run.code) ||
    !int(run.level, 1, 50) ||
    !int(run.score, 0, 10000) ||
    !int(run.duration_s, 0, 3600) ||
    (run.accuracy != null && !int(run.accuracy, 0, 100)) ||
    (run.reaction_ms != null && !int(run.reaction_ms, 0, 60000))
  ) {
    return t.invalid;
  }

  const { supabase } = await requireUser();
  const { data: game } = await supabase.from("games").select("id").eq("code", run.code).maybeSingle();
  if (!game) return t.noGame;

  const { error } = await supabase.from("game_sessions").insert({
    child_id: childId,
    game_id: game.id,
    level: run.level,
    score: run.score,
    accuracy: run.accuracy,
    reaction_ms: run.reaction_ms,
    duration_s: run.duration_s,
  });
  if (error) return t.failed;

  revalidateAll("/app/games");
  return t.saved;
}
