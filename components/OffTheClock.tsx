import { offTheClock } from "@/content/site";
import s from "./OffTheClock.module.css";
import View3D from "./View3D";

/** Pixel's face as drawn on its OLED: two rounded eyes that blink and glance around (CSS only). */
function PixelFace() {
  return (
    <div className={s.device} aria-hidden="true">
      <div className={s.oled}>
        <div className={s.eyes}>
          <i />
          <i />
        </div>
      </div>
      <div className={s.lcd}>
        <span>♪ now playing…</span>
      </div>
      <div className={s.strip}>
        {Array.from({ length: 8 }, (_, i) => (
          <b key={i} style={{ "--k": i } as React.CSSProperties} />
        ))}
      </div>
    </div>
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
            Microcontrollers, a soldering iron and some big plans. What&rsquo;s built is marked built; the rest is
            designed and modelled in 3D, waiting for the bench.
          </p>
        </div>

        <article className={s.feature} data-reveal>
          <PixelFace />
          <div>
            <p className={s.status} data-status={feature.status}>
              {feature.status}
            </p>
            <h3 className={s.name}>{feature.name}</h3>
            <p className={s.tagline}>{feature.tagline}</p>
            <ul className={s.points}>
              {feature.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className={s.stack}>
              {feature.stack.map((x) => (
                <span key={x}>{x}</span>
              ))}
            </p>
            {feature.link ? (
              <a className={s.link} href={feature.link.href} target="_blank" rel="noopener">
                {feature.link.label} <span aria-hidden="true">↗</span>
              </a>
            ) : null}
            {feature.model ? <View3D src={feature.model} title={feature.name} note="A 3D sketch of the desk build" /> : null}
          </div>
        </article>

        <ul className={s.grid}>
          {more.map((t, i) => (
            <li
              key={t.name}
              className={s.card}
              data-status={t.status}
              data-reveal
              style={{ "--d": `${i * 80}ms` } as React.CSSProperties}
            >
              <p className={s.status} data-status={t.status}>
                {t.status}
              </p>
              <h3>{t.name}</h3>
              <p className={s.cardTag}>{t.tagline}</p>
              {t.points.map((p) => (
                <p key={p} className={s.cardText}>
                  {p}
                </p>
              ))}
              <p className={s.stack}>
                {t.stack.map((x) => (
                  <span key={x}>{x}</span>
                ))}
              </p>
              {t.model ? <View3D src={t.model} title={t.name} note="Designed, not built yet" /> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
