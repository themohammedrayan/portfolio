import Link from "next/link";
import CopyEmail from "@/components/CopyEmail";
import RoleTicker from "@/components/RoleTicker";
import BuildLog from "@/components/BuildLog";
import MobileCta from "@/components/MobileCta";
import WorkNav from "@/components/WorkNav";
import OffTheClock from "@/components/OffTheClock";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";
import {
  CV_PATH,
  GITHUB,
  SITE_URL,
  TIMELINE_BULLETS,
  awards,
  caseStudies,
  heroStats,
  howIWork,
  proofStrip,
  roles,
  usedIn,
} from "@/content/site";
import { imageSize } from "@/lib/image-size";
import { bullet, formatMonth, loadProfile, positionsOf } from "@/lib/profile";
import s from "./home.module.css";

const HEADLINE = ["I", "find", "the", "problem", "in", "the", "data,", "write", "the", "spec,"];

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export default function Home() {
  const p = loadProfile();
  const c = p.contact;
  const work = caseStudies();
  const edu = p.education[0];
  const strip = proofStrip();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: c.name,
    jobTitle: c.headline_default,
    worksFor: { "@type": "Organization", name: p.experience[0].company },
    alumniOf: edu.institution,
    email: `mailto:${c.email}`,
    url: SITE_URL,
    sameAs: [`https://${c.linkedin}`, `https://${GITHUB}`],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <header className={s.heroShell} data-spotlight data-hero>
        <div className={s.bg} aria-hidden="true">
          <div className={s.dots} />
          <div className={`${s.blob} ${s.blobA}`} />
          <div className={`${s.blob} ${s.blobB}`} />
          <div className={`${s.blob} ${s.blobC}`} />
          <div className={s.spot} />
        </div>

        <div className={`wrap ${s.hero}`}>
          <div>
            <p className={`${s.whoami} ${s.heroIn}`} style={delay(80)}>
              {c.name} <span className={s.slash}>/</span> <RoleTicker roles={roles()} />
            </p>
            <h1 className={s.title}>
              {HEADLINE.map((w, i) => (
                <span key={i} className={s.word} style={{ "--i": i } as React.CSSProperties}>
                  {w}{" "}
                </span>
              ))}
              <span className={s.word} style={{ "--i": 10 } as React.CSSProperties}>
                <span className={s.hl}>
                  <em>build&nbsp;it</em>
                  <svg className={s.scribble} viewBox="0 0 220 24" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M3 16 C 50 6, 110 4, 217 12 M 20 21 C 80 14, 140 13, 200 18" />
                  </svg>
                </span>
                ,{" "}
              </span>
              <span className={s.word} style={{ "--i": 11 } as React.CSSProperties}>
                and{" "}
              </span>
              <span className={s.word} style={{ "--i": 12 } as React.CSSProperties}>
                launch{" "}
              </span>
              <span className={s.word} style={{ "--i": 13 } as React.CSSProperties}>
                it.
              </span>
            </h1>
            <blockquote className={`${s.quote} ${s.heroIn}`} style={delay(700)}>
              <p>&ldquo;Jack of all trades, master of none, though oftentimes better than a master of one.&rdquo;</p>
              <footer>Still working on the <em>none</em>.</footer>
            </blockquote>
            <div className={`${s.ctas} ${s.heroIn}`} style={delay(850)}>
              <a className={s.primary} href={CV_PATH} download data-magnetic>
                <span>Download CV</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M12 4v12m0 0-5-5m5 5 5-5M5 20h14"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </a>
              <CopyEmail email={c.email} className={s.secondary} />
              <a
                className={s.iconBtn}
                href={`https://${c.linkedin}`}
                target="_blank"
                rel="noopener"
                aria-label="LinkedIn (shortcut L)"
                data-tip="LinkedIn · L"
                data-magnetic
              >
                <LinkedInIcon />
              </a>
              <a
                className={s.iconBtn}
                href={`https://${GITHUB}`}
                target="_blank"
                rel="noopener"
                aria-label="GitHub (shortcut G)"
                data-tip="GitHub · G"
                data-magnetic
              >
                <GitHubIcon />
              </a>
            </div>
          </div>

          <dl className={s.stats}>
            {heroStats().map((st, i) => (
              <div key={st.label} className={`${s.stat} ${s.heroIn}`} style={delay(900 + i * 140)}>
                <dt className={`${s.statValue} num`} data-count>
                  {st.value}
                </dt>
                <dd className={s.statLabel}>{st.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <a href="#work" className={s.scrollCue} aria-label="Scroll to work">
          <span />
        </a>
      </header>

      {/* Marquee */}
      <section className={s.marquee} aria-label="At a glance">
        {[0, 1].map((copy) => (
          <div key={copy} className={s.track} aria-hidden={copy === 1 ? "true" : undefined}>
            {strip.map((st) => (
              <span key={st.label} className={s.mItem}>
                <b className="num">{st.value}</b> {st.label}
                <i aria-hidden="true">✦</i>
              </span>
            ))}
            {p.default_skills.technical.map((t) => (
              <span key={t} className={`${s.mItem} ${s.mTool}`}>
                {t.split(" (")[0]}
                <i aria-hidden="true">✦</i>
              </span>
            ))}
          </div>
        ))}
      </section>

      {/* Build log: GitHub contributions, fetched at build time (hidden if unavailable) */}
      <BuildLog />

      {/* Work */}
      <section id="work" className={`wrap ${s.section}`}>
        <div className={s.head} data-reveal>
          <p className={s.label}>Selected work</p>
          <h2 className={s.h2}>Things I&rsquo;ve shipped, and what they changed.</h2>
          <p className={s.headNote}>
            Each card opens a case study.
            <span className="desktop-only">
              {" "}
              Press <kbd>⌘K</kbd> to jump anywhere.
            </span>
          </p>
        </div>
        <div className={s.stack} id="work-cards">
          {work.map((w, i) => (
            <div key={w.slug} className={s.stackItem} data-stack style={{ "--i": i } as React.CSSProperties}>
              <div className={s.card} data-reveal data-spotlight>
                <span className={s.cardGlow} aria-hidden="true" />
                <div className={s.cardMain}>
                  <p className={s.cardTop}>
                    <span className={`num ${s.cardIndex}`}>{String(i + 1).padStart(2, "0")}</span>
                    <span className={s.kicker}>{w.kicker}</span>
                    {w.live ? <span className={s.live}>Live</span> : null}
                  </p>
                  <h3 className={s.cardTitle}>
                    <Link href={`/work/${w.slug}/`} className={s.cardLink}>
                      {w.title}
                    </Link>
                  </h3>
                  <p className={s.cardText}>{w.summary}</p>
                  {w.image ? (
                    <p className={s.cardInline}>
                      {w.stats.slice(0, 2).map((st) => (
                        <span key={st.label}>
                          <b className="num">{st.value}</b> {st.label}
                        </span>
                      ))}
                    </p>
                  ) : null}
                  <span className={s.more} aria-hidden="true">
                    Read the case study <span className={s.arrow}>→</span>
                  </span>
                  {w.cardLink ? (
                    <a className={s.cardExt} href={w.cardLink.href} target="_blank" rel="noopener">
                      {w.cardLink.label} <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </div>
                {w.image ? (
                  <figure className={s.shot}>
                    <span className={s.shotBar} aria-hidden="true">
                      <i />
                      <i />
                      <i />
                      {w.image.url ? <em>{w.image.url}</em> : null}
                    </span>
                    <img src={w.image.src} alt={w.image.alt} {...imageSize(w.image.src)} loading="lazy" decoding="async" />
                  </figure>
                ) : (
                  <dl className={s.cardStats}>
                    {w.stats.slice(0, 3).map((st) => (
                      <div key={st.label}>
                        <dt className="num">{st.value}</dt>
                        <dd>{st.label}</dd>
                      </div>
                    ))}
                  </dl>
                )}
              </div>
            </div>
          ))}
        </div>
        <WorkNav target="work-cards" count={work.length} />
      </section>

      {/* How I work: scroll-driven pipeline */}
      <section id="process" className={s.band}>
        <div className={`wrap ${s.section}`}>
          <div className={s.head} data-reveal>
            <p className={s.label}>How I work</p>
            <h2 className={s.h2}>A product manager who starts in the data.</h2>
          </div>
          <div className={s.pipeline} data-progress data-steps="4">
            <div className={s.rail} aria-hidden="true">
              <div className={s.railFill} />
            </div>
            <ol className={s.steps}>
              {howIWork().map((h, i) => (
                <li key={h.step} className={s.step}>
                  <span className={s.stepDot} aria-hidden="true" />
                  <span className={`${s.stepNum} num`}>0{i + 1}</span>
                  <h3>{h.step}</h3>
                  <p>{h.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className={`wrap ${s.section}`}>
        <div className={s.head} data-reveal>
          <p className={s.label}>Experience</p>
          <h2 className={s.h2}>Where I&rsquo;ve done it.</h2>
        </div>
        <ol className={s.timeline} data-progress>
          {p.experience.map((e) => (
            <li key={e.id} className={s.role} data-reveal>
              <span className={s.node} aria-hidden="true" />
              <div className={s.when}>
                <span className="num">
                  {formatMonth(e.start)} – {formatMonth(e.end)}
                </span>
                <span>{e.location}</span>
              </div>
              <div>
                <h3 className={s.roleTitle}>{e.company}</h3>
                <ol className={s.positions}>
                  {positionsOf(e).map((x, n, all) => (
                    <li key={x.title} className={n === 0 ? s.posCurrent : undefined}>
                      <span className={s.posTitle}>{x.title}</span>
                      {all.length > 1 ? (
                        <span className="num">
                          {formatMonth(x.start)} – {formatMonth(x.end)}
                        </span>
                      ) : null}
                    </li>
                  ))}
                </ol>
                <ul className={s.bullets}>
                  {(TIMELINE_BULLETS[e.id] ?? []).map((id) => (
                    <li key={id}>{bullet(id)}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Toolkit */}
      <section id="toolkit" className={s.band}>
        <div className={`wrap ${s.section}`}>
          <div className={s.head} data-reveal>
            <p className={s.label}>Toolkit</p>
            <h2 className={s.h2}>What I reach for.</h2>
            <p className={s.headNote}>
              <span className="hover-only">Hover or tap</span>
              <span className="touch-only">Tap</span> a highlighted tool to see where I used it.
            </p>
          </div>
          <div className={s.tools}>
            <div data-reveal>
              <h3>Product</h3>
              <ul className={s.chips}>
                {p.skills.product.map((k) => (
                  <li key={k}>{k}</li>
                ))}
              </ul>
            </div>
            <div data-reveal style={delay(120)}>
              <h3>Technical</h3>
              <ul className={s.chips}>
                {p.skills.technical.map((k) => {
                  const used = usedIn(k);
                  return used.length ? (
                    <li key={k} className={s.usedChip} tabIndex={0} data-used={`Used in: ${used.join(", ")}`}>
                      {k}
                    </li>
                  ) : (
                    <li key={k}>{k}</li>
                  );
                })}
              </ul>
            </div>
            <div data-reveal style={delay(240)}>
              <h3>Certificates</h3>
              <ul className={s.certs}>
                {p.certificates.map((k) => (
                  <li key={k.id}>
                    {k.name}
                    {k.issuer ? <span> · {k.issuer}</span> : null}
                  </li>
                ))}
              </ul>
              <h3 className={s.awardsHead}>Awards</h3>
              <ul className={s.certs}>
                {awards().map((a) => (
                  <li key={a.label}>
                    <b>{a.value}</b>
                    <span> · {a.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className={`wrap ${s.section} ${s.about}`}>
        <div className={s.head} data-reveal>
          <p className={s.label}>About</p>
          <h2 className={s.h2}>Engineer by training, product person by habit.</h2>
        </div>
        <div className={s.aboutBody} data-reveal>
          <p>
            I studied Mechanical Engineering at NIT Calicut, spent my final year writing and evaluating code to train
            large language models at Outlier, and joined Xylem Learning as an analyst. The job quickly became less
            about reporting what happened and more about fixing why: first by writing specs for a vendor, then by
            building the fixes myself.
          </p>
          <p>
            Today I&rsquo;m the associate product manager for that platform and lead a team of 5. On the side I run{" "}
            <a href="https://rivlo.live" target="_blank" rel="noopener">
              Rivlo
            </a>
            , my software studio that builds websites, apps and WhatsApp bots for small businesses, and I&rsquo;m co-founding Vidya, a
            voice AI tutor for coaching institutes.
          </p>
          <div className={s.edu}>
            <p className={s.eduDeg}>{edu.degree}</p>
            <p>
              {edu.institution} ·{" "}
              <span className="num">
                {formatMonth(edu.start)} – {formatMonth(edu.end)}
              </span>
            </p>
            {edu.extra ? <p className={s.eduExtra}>{edu.extra}</p> : null}
          </div>
        </div>
      </section>

      {/* Off the clock: hardware and side builds */}
      <OffTheClock />

      {/* Contact */}
      <footer id="contact" className={s.contact} data-spotlight>
        <div className={s.contactSpot} aria-hidden="true" />
        <div className={`wrap ${s.section}`}>
          <p className={s.label}>Contact</p>
          <h2 className={s.contactTitle} data-reveal>
            Hiring for product, analytics or ops? <br />
            <a href={`mailto:${c.email}`} className={s.sweep}>
              Let&rsquo;s talk.
            </a>
          </h2>
          <p className={s.openTo} data-reveal>
            Open to product roles in Bangalore &amp; Delhi NCR · {c.availability}
          </p>
          <ul className={s.contactList}>
            <li data-reveal>
              <span>Email</span>
              <CopyEmail email={c.email} className={s.contactLink} />
            </li>
            <li data-reveal style={delay(80)}>
              <span>Phone</span>
              <a href={`tel:${c.phone.replace(/\s/g, "")}`} className={`${s.contactLink} num`}>
                {c.phone}
              </a>
            </li>
            <li data-reveal style={delay(160)}>
              <span>LinkedIn</span>
              <a href={`https://${c.linkedin}`} target="_blank" rel="noopener" className={s.contactLink}>
                {c.linkedin}
              </a>
            </li>
            <li data-reveal style={delay(240)}>
              <span>GitHub</span>
              <a href={`https://${GITHUB}`} target="_blank" rel="noopener" className={s.contactLink}>
                {GITHUB}
              </a>
            </li>
            <li data-reveal style={delay(320)}>
              <span>Location</span>
              {c.location} · {c.availability}
            </li>
          </ul>
          <p className={s.fine}>
            Every number on this site comes from the same hand-verified fact bank as my CV, and a test fails the build if
            one doesn&rsquo;t.
          </p>
          <p className={`${s.fine} ${s.keys} desktop-only`}>
            Shortcuts: <kbd>L</kbd> LinkedIn · <kbd>G</kbd> GitHub · <kbd>E</kbd> copy email · <kbd>C</kbd> CV ·{" "}
            <kbd>T</kbd> theme · <kbd>⌘K</kbd> everything
          </p>
        </div>
      </footer>

      <MobileCta cv={CV_PATH} email={c.email} />
    </>
  );
}
