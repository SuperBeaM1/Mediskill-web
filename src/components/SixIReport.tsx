import { SixIBars } from "@/components/SixIBars";
import { SixIRadar } from "@/components/SixIRadar";
import { fmtMonth } from "@/lib/format";
import { dict, type Locale } from "@/lib/i18n";
import { SIX_KEYS, SIX_LABEL, type SixBasis, type SixScores } from "@/lib/sixI";

const T = dict({
  th: {
    radar: "ภาพรวม 6 ด้าน",
    radarLabel: (n: string) => `กราฟเรดาร์ 6-I ของ${n} เดือนนี้เทียบเดือนก่อน`,
    thisMonth: "เดือนนี้", lastMonth: "เดือนก่อน",
    bars: "คะแนนเทียบเดือนก่อน",
    barsLabel: (n: string) => `คะแนน 6-I ของ${n}`,
    basis: "คะแนนแต่ละด้านมาจากไหน",
    trend: "แนวโน้ม 6 เดือน",
    area: "ด้าน",
    up: "เพิ่มขึ้น", down: "ลดลง",
    note: "คะแนนเต็ม 100 ทุกด้าน เทียบกับตัวเองเท่านั้น ไม่เทียบกับผู้เรียนคนอื่น · “–” คือข้อมูลเดือนนั้นยังไม่พอ",
  },
  en: {
    radar: "Overview of 6 areas",
    radarLabel: (n: string) => `${n}'s 6-I radar chart, this month vs last month`,
    thisMonth: "This month", lastMonth: "Last month",
    bars: "Scores vs last month",
    barsLabel: (n: string) => `${n}'s 6-I scores`,
    basis: "Where each score comes from",
    trend: "6-month trend",
    area: "Area",
    up: "Up", down: "Down",
    note: "Every area is scored out of 100 and compared only with the learner's own past, never with others · “–” means not enough data that month",
  },
  zh: {
    radar: "6 个维度总览",
    radarLabel: (n: string) => `${n} 的 6-I 雷达图，本月对比上月`,
    thisMonth: "本月", lastMonth: "上月",
    bars: "与上月对比的分数",
    barsLabel: (n: string) => `${n} 的 6-I 分数`,
    basis: "各维度分数的来源",
    trend: "6 个月趋势",
    area: "维度",
    up: "上升", down: "下降",
    note: "每个维度满分 100，只与自己比较，不与其他学员比较 · “–”表示当月数据不足",
  },
});

export type SixIMonth = { month: string; scores: SixScores; basis: SixBasis };

/**
 * The body of a 6-I report (radar, bars, where scores come from, 6-month trend).
 * Shared by the parent report (/app/report) and the teacher's learner page (/teacher/learners/[id]).
 * `byMonth` is oldest first; the last entry is this month. `dark`: on the parent app's dark theme (radar in its bright hues, softer cards).
 */
export function SixIReport({ byMonth, nickname, l, dark }: { byMonth: SixIMonth[]; nickname: string; l: Locale; dark?: boolean }) {
  const t = T[l];
  const panel = dark ? "panel rounded-3xl" : "panel";
  const cur = byMonth[byMonth.length - 1];
  const prev = byMonth[byMonth.length - 2];

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-2">
        <section className={panel} aria-labelledby="h-radar">
          <h2 id="h-radar" className="text-lg font-semibold">{t.radar}</h2>
          <SixIRadar now={SIX_KEYS.map((k) => cur.scores[k])} prev={SIX_KEYS.map((k) => prev?.scores[k] ?? null)} label={t.radarLabel(nickname)} dark={dark} />
          <div className="flex justify-center gap-5 text-[0.8125rem] text-soft">
            <span><i className="mr-1.5 inline-block h-0.5 w-5 bg-[#F27A12] align-middle" />{t.thisMonth}</span>
            <span><i className="mr-1.5 inline-block h-0.5 w-5 border-t-2 border-dashed border-soft align-middle" />{t.lastMonth}</span>
          </div>
        </section>
        <section className={panel} aria-labelledby="h-bars">
          <h2 id="h-bars" className="text-lg font-semibold">{t.bars}</h2>
          <SixIBars
            rows={SIX_KEYS.map((k) => [k.toUpperCase(), prev?.scores[k] ?? null, cur.scores[k]] as [string, number | null, number | null])}
            label={t.barsLabel(nickname)}
          />
        </section>
      </div>

      <section className={panel} aria-labelledby="h-basis">
        <h2 id="h-basis" className="text-lg font-semibold">{t.basis}</h2>
        <ul className="grid gap-3 md:grid-cols-2">
          {SIX_KEYS.map((k) => (
            <li key={k} className="flex gap-3 rounded-[10px] border border-line p-3.5">
              <span className="grid size-11 flex-none place-items-center rounded-[10px] bg-brand-tint font-display font-semibold text-brand">{k.toUpperCase()}</span>
              <div className="min-w-0">
                <div className="flex items-baseline justify-between gap-2">
                  <b className="font-medium">{SIX_LABEL[l][k]}</b>
                  <span className="font-display text-lg font-semibold tabular-nums">{cur.scores[k] ?? "–"}</span>
                </div>
                <p className="hint">{cur.basis[k]}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className={panel} aria-labelledby="h-trend">
        <h2 id="h-trend" className="text-lg font-semibold">{t.trend}</h2>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-center text-[0.9375rem] tabular-nums">
            <thead className="border-b border-line text-sm text-soft">
              <tr>
                <th className="py-2 text-left font-medium">{t.area}</th>
                {byMonth.map((m) => (
                  <th key={m.month} className="py-2 font-medium">{fmtMonth(m.month, l)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SIX_KEYS.map((k) => (
                <tr key={k} className="border-b border-line last:border-0">
                  <th scope="row" className="py-2.5 text-left font-display font-semibold">{k.toUpperCase()}</th>
                  {byMonth.map((m, i) => {
                    const v = m.scores[k];
                    const before = i > 0 ? byMonth[i - 1].scores[k] : null;
                    const up = v != null && before != null && v > before;
                    const down = v != null && before != null && v < before;
                    return (
                      <td key={m.month} className="py-2.5">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="inline-block h-1.5 w-8 overflow-hidden rounded-full bg-mute" aria-hidden="true">
                            <span className="block h-full rounded-full bg-brand" style={{ width: `${v ?? 0}%` }} />
                          </span>
                          {v ?? "–"}
                          {up && <span className="text-xs text-brand" aria-label={t.up}>▲</span>}
                          {down && <span className="text-xs text-coral" aria-label={t.down}>▼</span>}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="hint">{t.note}</p>
      </section>
    </>
  );
}
