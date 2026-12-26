// Per-axis colours (IQ EF EQ AQ MQ SQ): the /report-6i hero radar's hues, darkened to read on a white panel.
const AXIS_COLOR = ["#c2540a", "#4f5bd5", "#0f8a7c", "#c43d78", "#a66f00", "#3f8a1f"];
// The same hues as they are on /report-6i, for dark panels (the homepage phone mockup).
const AXIS_COLOR_DARK = ["#FDA85A", "#7c8cff", "#5ad1c4", "#f58ab0", "#FFC94D", "#8fd16a"];

/** Hexagon radar for 6-I, styled like the /report-6i hero in the light theme: previous month (dashed) and this month
    (glowing orange) grow out of the centre inside slow orbiting rings. Missing values plot at 0 and get no dot. */
export function SixIRadar({ now, prev, label, dark }: { now: (number | null)[]; prev?: (number | null)[]; label: string; dark?: boolean }) {
  const hue = dark ? AXIS_COLOR_DARK : AXIS_COLOR;
  const axes = ["IQ", "EF", "EQ", "AQ", "MQ", "SQ"];
  const C = 150;
  const R = 110;
  const pt = (i: number, v: number) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 3;
    return [C + Math.cos(a) * R * (v / 100), C + Math.sin(a) * R * (v / 100)] as const;
  };
  const poly = (vals: (number | null)[]) => vals.map((v, i) => pt(i, v ?? 0).join(",")).join(" ");
  const grow = "origin-center [transform-box:fill-box] animate-[age-open_1.4s_cubic-bezier(0.2,0.7,0.2,1)_backwards]";

  return (
    <div className="relative mx-auto w-full max-w-[340px] overflow-hidden p-4">
      <span aria-hidden="true" className="absolute inset-[10%] animate-[orb-breathe_6s_ease-in-out_infinite] rounded-full bg-[radial-gradient(closest-side,rgb(242_122_18/.16),transparent)]" />
      <span aria-hidden="true" className="absolute inset-0 animate-[orbit_40s_linear_infinite] rounded-full border border-dashed border-orange/25" />
      <span aria-hidden="true" className="absolute inset-[6%] animate-[orbit_26s_linear_infinite_reverse] rounded-full border border-sun/15 border-t-sun/60" />
      <svg viewBox="0 0 300 300" className="relative w-full overflow-visible" role="img" aria-label={label}>
        <defs>
          <radialGradient id="sixi-radar-fill">
            <stop offset="0" stopColor="#FFC94D" stopOpacity=".55" />
            <stop offset="1" stopColor="#F27A12" stopOpacity=".22" />
          </radialGradient>
        </defs>
        {[25, 50, 75, 100].map((r) => (
          <polygon key={r} points={poly(axes.map(() => r))} fill={r === 100 ? "var(--mute)" : "none"} fillOpacity={0.5} stroke="var(--line)" strokeWidth="1" />
        ))}
        {axes.map((_, i) => {
          const [x, y] = pt(i, 100);
          return <line key={i} x1={C} y1={C} x2={x} y2={y} stroke="var(--line)" strokeWidth="1" />;
        })}
        {prev && (
          <polygon points={poly(prev)} fill="none" stroke="var(--soft)" strokeWidth="1.5" strokeDasharray="4 4" className={grow} style={{ animationDelay: "0.3s" }} />
        )}
        <polygon
          points={poly(now)}
          fill="url(#sixi-radar-fill)"
          stroke="#F27A12"
          strokeWidth="2.5"
          strokeLinejoin="round"
          className={grow}
          style={{ animationDelay: "0.6s", filter: "drop-shadow(0 0 8px rgb(242 122 18 / .55))" }}
        />
        {now.map((v, i) => {
          const [x, y] = pt(i, v ?? 0);
          return v == null ? null : (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="4.5"
              fill={hue[i]}
              className="animate-[fade-in_0.6s_backwards]"
              style={{ animationDelay: `${1.2 + i * 0.1}s`, filter: `drop-shadow(0 0 5px ${hue[i]})` }}
            />
          );
        })}
        {axes.map((a, i) => {
          const [x, y] = pt(i, 122);
          return (
            <text key={a} x={x} y={y} textAnchor="middle" dominantBaseline="middle" fill={hue[i]} fontSize="15" fontWeight="700" fontFamily="var(--font-display)">
              {a}
            </text>
          );
        })}
      </svg>
    </div>
  );
}
