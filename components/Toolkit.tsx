import {
  siClaude,
  siFastapi,
  siFigma,
  siFrappe,
  siGoogleanalytics,
  siGooglesheets,
  siLinear,
  siJavascript,
  siLooker,
  siMetabase,
  siNotion,
  siPosthog,
  siPostgresql,
  siPostman,
  siPython,
  siRazorpay,
  siReact,
  siSupabase,
  type SimpleIcon,
} from "simple-icons";
import { awards, usedIn } from "@/content/site";
import type { Profile } from "@/lib/profile";
import CertLogo, { certBrand } from "./CertLogo";
import s from "./Toolkit.module.css";

/** Brand marks for tools, by the name before any "(...)" detail. Drawn at build time. */
const ICONS: Record<string, SimpleIcon> = {
  sql: siPostgresql,
  python: siPython,
  metabase: siMetabase,
  "looker studio": siLooker,
  "excel / google sheets": siGooglesheets,
  "frappe/erpnext": siFrappe,
  razorpay: siRazorpay,
  javascript: siJavascript,
  fastapi: siFastapi,
  "react native": siReact,
  supabase: siSupabase,
  figma: siFigma,
  notion: siNotion,
  linear: siLinear,
  ga4: siGoogleanalytics,
  posthog: siPosthog,
  postman: siPostman,
  claude: siClaude,
};

const base = (k: string) => k.split(" (")[0].toLowerCase();
const isDark = (hex: string) => {
  const n = parseInt(hex, 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 60;
};

function Mark({ tool }: { tool: string }) {
  const key = base(tool);
  const icon = ICONS[key];
  if (icon) {
    // Near-black brand colours (Notion, Razorpay) use the ink colour so they show in dark mode.
    const color = isDark(icon.hex) ? "var(--ink)" : `#${icon.hex}`;
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" style={{ color }}>
        <path d={icon.path} fill="currentColor" />
      </svg>
    );
  }
  if (key === "power bi")
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <rect x="14" y="2" width="6" height="20" rx="1.6" fill="#F2C811" />
        <rect x="8.5" y="7" width="6" height="15" rx="1.6" fill="#E8B10E" />
        <rect x="3" y="12" width="6" height="10" rx="1.6" fill="#C99A0A" />
      </svg>
    );
  if (key === "rest apis")
    return (
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          d="M8 4c-2 0-3 1-3 3v2.5C5 11 4 12 3 12c1 0 2 1 2 2.5V17c0 2 1 3 3 3M16 4c2 0 3 1 3 3v2.5c0 1.5 1 2.5 2 2.5-1 0-2 1-2 2.5V17c0 2-1 3-3 3"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  // Monogram for tools without a mark (e.g. LeadSquared)
  const letters = tool
    .split(/[\s/]+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");
  return <span className={s.mono}>{letters}</span>;
}

const TROPHY = (
  <svg className={s.trophy} viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
    <path
      d="M7 4h10v4a5 5 0 0 1-10 0V4Zm0 1H4v1a3 3 0 0 0 3 3M17 5h3v1a3 3 0 0 1-3 3M12 13v4m-4 3h8m-6 0 1-3h2l1 3"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** One running line. The list is rendered twice so the loop is seamless; the copy is hidden
 * from screen readers. Hover or focus pauses it; reduced motion turns it into a scroll row. */
function Strip({ label, reverse, children }: { label: string; reverse?: boolean; children: React.ReactNode[] }) {
  return (
    <div className={`${s.strip} ${reverse ? s.reverse : ""}`} role="region" aria-label={label} tabIndex={0}>
      <span className={s.stripLabel}>{label}</span>
      <div className={s.track}>
        <ul className={s.run}>{children}</ul>
        <ul className={`${s.run} ${s.copy}`} aria-hidden="true">
          {children}
        </ul>
      </div>
    </div>
  );
}

/** Toolkit: credentials first, then two running lines, tech and product. Each line leads with
 * what the CV leads with (`default_skills`), then the rest of the fact bank. */
export default function Toolkit({
  skills,
  featured,
  certificates,
}: {
  skills: Profile["skills"];
  featured: Profile["default_skills"];
  certificates: Profile["certificates"];
}) {
  const lead = new Set(featured.technical);
  const tech = [...featured.technical, ...skills.technical.filter((t) => !lead.has(t))];
  const leadP = new Set(featured.product);
  const product = [...featured.product, ...skills.product.filter((k) => !leadP.has(k))];
  const award = awards();

  return (
    <div className={s.toolkit}>
      <div className={s.creds}>
        {award.map((a) => (
          <article key={a.label} className={`${s.card} ${s.award}`} data-reveal>
            {TROPHY}
            <p className={s.awardKicker}>Award</p>
            <p className={`${s.awardValue} num`}>{a.value}</p>
            <p className={s.awardLabel}>{a.label}</p>
            <p className={s.awardBy}>
              <span className={s.awardLogo}>
                <CertLogo brand="google" />
              </span>
              Powered by Google AI
            </p>
          </article>
        ))}
        <article className={`${s.card} ${s.certs}`} data-reveal style={{ "--d": "100ms" } as React.CSSProperties}>
          <h3 className={s.certsHead}>Certificates</h3>
          <ul>
            {certificates.map((c) => {
              const brand = certBrand(c.name, c.issuer);
              return (
                <li key={c.id}>
                  <span className={s.badge}>{brand ? <CertLogo brand={brand} /> : null}</span>
                  <span>
                    <span className={s.certName}>{c.name}</span>
                    {c.issuer ? <span className={s.certIssuer}>{c.issuer}</span> : null}
                  </span>
                </li>
              );
            })}
          </ul>
        </article>
      </div>

      <div className={s.strips} data-reveal style={{ "--d": "180ms" } as React.CSSProperties}>
        <Strip label="Tech">
          {tech.map((t) => {
            const used = usedIn(t);
            return (
              <li key={t} className={s.tool} data-used={used.length ? "" : undefined} title={used.length ? `Used in: ${used.join(", ")}` : undefined}>
                <span className={s.mark}>
                  <Mark tool={t} />
                </span>
                {t.split(" (")[0]}
              </li>
            );
          })}
        </Strip>
        <Strip label="Product" reverse>
          {product.map((k) => (
            <li key={k} className={s.skill}>
              {k}
            </li>
          ))}
        </Strip>
      </div>
    </div>
  );
}
