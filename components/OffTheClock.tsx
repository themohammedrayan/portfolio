import { offTheClock, type Tinker } from "@/content/site";
import s from "./OffTheClock.module.css";
import View3D from "./View3D";
import WorkNav from "./WorkNav";

const dots = (n: number, cls?: string) =>
  Array.from({ length: n }, (_, i) => <b key={i} className={cls} style={{ "--k": i } as React.CSSProperties} />);

/** CSS-drawn previews of each build, roughly as it looks on the desk (decorative). */
function Art({ kind }: { kind: Tinker["art"] }) {
  switch (kind) {
    case "pixel":
      return (
        <>
          <div className={s.oled}>
            <div className={s.eyes}>
              <i />
              <i />
            </div>
          </div>
          <div className={s.lcd}>
            <span>♪ now playing…</span>
          </div>
          <div className={s.strip}>{dots(8)}</div>
        </>
      );
    case "cyberdeck":
      return (
        <div className={s.cdeck}>
          <div className={s.cdKeys}>
            <span className={s.cdPad} />
            <span className={s.cdBtns}>{dots(4)}</span>
          </div>
          <div className={s.cdScreen}>
            <p>
              <em>rayan@deck:~$</em> whoami
            </p>
            <p>jack of all trades</p>
            <p>
              <em>rayan@deck:~$</em> <i />
            </p>
          </div>
        </div>
      );
    case "rover":
      return (
        <div className={s.rover}>
          <div className={s.rvHead}>
            <i />
            <i />
          </div>
          <div className={s.rvNeck} />
          <div className={s.rvBody}>
            <span />
          </div>
          <div className={s.rvArm} />
          <div className={s.rvArm} />
          <div className={s.rvTracks}>
            <span />
            <span />
          </div>
        </div>
      );
    case "nowplaying":
      return (
        <>
          <div className={s.npScreen}>
            <div className={s.npCover} />
            <div className={s.npEq}>{dots(5)}</div>
          </div>
          <div className={`${s.strip} ${s.npStrip}`}>{dots(8)}</div>
        </>
      );
    case "rlgl":
      return (
        <div className={s.rl}>
          <div className={s.rlLamps}>
            <b />
            <b />
          </div>
          <div className={s.rlSide}>
            <div className={s.rlLcd}>
              <span>green light</span>
              <span>red light!</span>
            </div>
            <div className={s.rlPir} />
          </div>
        </div>
      );
  }
}

function Card({ t, feature, i }: { t: Tinker; feature?: boolean; i: number }) {
  return (
    <li className={`${s.item} ${feature ? s.featureItem : ""}`}>
      <article
        className={`${s.card} ${feature ? s.feature : ""}`}
        data-status={t.status}
        data-reveal
        style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
      >
        <div className={s.device} aria-hidden="true">
          <Art kind={t.art} />
        </div>
        <div className={s.body}>
          <p className={s.status} data-status={t.status}>
            {t.status}
          </p>
          <h3 className={s.name}>{t.name}</h3>
          <p className={s.cardTag}>{t.tagline}</p>
          {feature ? (
            <ul className={s.points}>
              {t.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          ) : (
            t.points.map((p) => (
              <p key={p} className={s.cardText}>
                {p}
              </p>
            ))
          )}
          <p className={s.stack}>
            {t.stack.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </p>
          {t.link || t.model ? (
            <div className={s.actions}>
              {t.link ? (
                <a className={s.link} href={t.link.href} target="_blank" rel="noopener">
                  {t.link.label} <span aria-hidden="true">↗</span>
                </a>
              ) : null}
              {t.model ? (
                <View3D
                  src={`${t.model}?theme=dark`}
                  title={t.name}
                  note={
                    t.status === "Built"
                      ? "A 3D sketch of the desk build"
                      : t.status === "In progress"
                        ? "On the bench now"
                        : "Designed, not built yet"
                  }
                />
              ) : null}
            </div>
          ) : null}
        </div>
      </article>
    </li>
  );
}

export default function OffTheClock() {
  const { feature, more } = offTheClock();
  return (
    <section id="off-the-clock" className={s.band}>
      <div className={`wrap ${s.section}`}>
        <div className={s.head} data-reveal>
          <p className={s.label}>Off the clock</p>
          <h2 className={s.h2}>Things I build because I can&rsquo;t not.</h2>
          <p className={s.note}>
            Microcontrollers, a soldering iron and some big plans. Each one is marked built, in progress or in planning; the
            plans are designed and modelled in 3D first.
          </p>
        </div>
        <ul className={s.deck} id="tinker-cards">
          <Card t={feature} feature i={0} />
          {more.map((t, i) => (
            <Card key={t.name} t={t} i={i + 1} />
          ))}
        </ul>
        <WorkNav target="tinker-cards" count={more.length + 1} />
      </div>
    </section>
  );
}
