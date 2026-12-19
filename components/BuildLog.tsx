import { GITHUB_LOGIN, getContributions, type Day } from "@/lib/github";
import s from "./BuildLog.module.css";

const CELL = 11;
const GAP = 3;
const PITCH = CELL + GAP;
const LEFT = 30; // day-label column
const TOP = 18; // month-label row
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function label(d: Day): string {
  const [y, m, day] = d.date.split("-").map(Number);
  const when = `${day} ${MONTHS[m - 1]} ${y}`;
  return d.count === 0 ? `No contributions on ${when}` : `${d.count} contribution${d.count === 1 ? "" : "s"} on ${when}`;
}

/** GitHub contribution heatmap, drawn in the site's accent scale. Renders nothing when the
 * data could not be fetched at build time. The live count is exempt from the fact check
 * (data-live-data): it comes from GitHub, not the fact bank. */
export default async function BuildLog() {
  const cal = await getContributions();
  if (!cal) return null;

  const weeks = cal.weeks;
  const width = LEFT + weeks.length * PITCH;
  const height = TOP + 7 * PITCH;

  // A month label over the first week that starts in a new month (skipped if it would crowd the previous one).
  const months: { x: number; text: string }[] = [];
  let lastMonth = -1;
  let lastX = -Infinity;
  weeks.forEach((w, i) => {
    const m = Number(w[0].date.slice(5, 7)) - 1;
    if (m !== lastMonth) {
      const x = LEFT + i * PITCH;
      if (x - lastX >= PITCH * 3 && i < weeks.length - 1) {
        months.push({ x, text: MONTHS[m] });
        lastX = x;
      }
      lastMonth = m;
    }
  });

  return (
    <section id="build-log" className={`wrap ${s.section}`} data-live-data="github-contributions" aria-labelledby="build-log-title">
      <div className={s.head} data-reveal>
        <div>
          <p className={s.label}>Build log</p>
          <h2 id="build-log-title" className={s.h2}>
            A year of building, on GitHub.
          </h2>
        </div>
        <p className={s.total}>
          <b className="num">{cal.total.toLocaleString("en-US")}</b> contributions in the last year on{" "}
          <a href={`https://github.com/${GITHUB_LOGIN}`} target="_blank" rel="noopener">
            GitHub
          </a>
        </p>
      </div>
      <div className={s.scroller} data-reveal tabIndex={0} role="region" aria-label="Contribution calendar, scrolls sideways">
        <div className={s.inner}>
          <svg
            className={s.grid}
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            role="img"
            aria-label={`${cal.total} GitHub contributions in the last year`}
          >
            {months.map((m) => (
              <text key={`${m.x}`} x={m.x} y={11} className={s.axis}>
                {m.text}
              </text>
            ))}
            {[
              ["Mon", 1],
              ["Wed", 3],
              ["Fri", 5],
            ].map(([t, row]) => (
              <text key={t} x={0} y={TOP + (row as number) * PITCH + CELL - 1} className={s.axis}>
                {t}
              </text>
            ))}
            {weeks.map((w, i) =>
              w.map((d) => {
                const row = new Date(`${d.date}T00:00:00Z`).getUTCDay();
                return (
                  <rect
                    key={d.date}
                    x={LEFT + i * PITCH}
                    y={TOP + row * PITCH}
                    width={CELL}
                    height={CELL}
                    rx={2.5}
                    className={s[`l${d.level}`]}
                  >
                    <title>{label(d)}</title>
                  </rect>
                );
              }),
            )}
          </svg>
        </div>
      </div>
      <p className={s.legend} aria-hidden="true">
        Less
        {[0, 1, 2, 3, 4].map((l) => (
          <i key={l} className={s[`l${l}`]} />
        ))}
        More
      </p>
    </section>
  );
}
