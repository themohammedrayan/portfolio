import {
  siFastapi,
  siFigma,
  siFrappe,
  siGooglesheets,
  siJavascript,
  siLooker,
  siMetabase,
  siNotion,
  siPostgresql,
  siPython,
  siRazorpay,
  siReact,
  siSupabase,
  type SimpleIcon,
} from "simple-icons";
import { awards, usedIn } from "@/content/site";
import type { Profile } from "@/lib/profile";
import CertLogo, { certBrand } from "./CertLogo";
import ToolFold from "./ToolFold";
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
};

/** Groups for the stack card. Anything not listed lands in "More", so the fact bank stays the source. */
const GROUPS: { title: string; tools: string[] }[] = [
  { title: "Data & BI", tools: ["sql", "python", "power bi", "metabase", "looker studio", "excel / google sheets"] },
  { title: "Platforms & payments", tools: ["frappe/erpnext", "leadsquared crm", "razorpay", "supabase"] },
  { title: "Build & design", tools: ["javascript", "rest apis", "fastapi", "react native", "figma", "notion"] },
];

/** Product skills, sorted into the same find / spec / ship loop as "How I work". */
const CRAFT: { title: string; skills: string[] }[] = [
  {
    title: "Discover",
    skills: ["requirements gathering", "process mapping", "root-cause analysis", "data reconciliation & quality checks", "dashboard design"],
  },
  {
    title: "Define",
    skills: ["product specs & brds", "workflow & approval design", "payments, refunds & approval flows", "prioritisation & roadmapping", "sop design"],
  },
  {
    title: "Deliver",
    skills: ["uat & test cases", "launch & rollout", "stakeholder & vendor management", "team leadership", "process improvement"],
  },
];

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

function Tile({ tool }: { tool: string }) {
  const used = usedIn(tool);
  const [name, detail] = tool.split(" (");
  return (
    <li
      className={s.tile}
      {...(used.length ? { "data-used": `Used in: ${used.join(", ")}`, tabIndex: 0 } : {})}
    >
      <span className={s.mark}>
        <Mark tool={tool} />
      </span>
      <span className={s.tileText}>
        <span className={s.tileName}>{name}</span>
        {detail ? <span className={s.tileDetail}>{detail.replace(/\)$/, "")}</span> : null}
      </span>
    </li>
  );
}

function Chip({ tool }: { tool: string }) {
  const used = usedIn(tool);
  return (
    <li className={s.chip} {...(used.length ? { "data-used": `Used in: ${used.join(", ")}`, tabIndex: 0 } : {})}>
      <Mark tool={tool} />
      {tool.split(" (")[0]}
    </li>
  );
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

/** The Toolkit leads with what the CV leads with (`default_skills`); the rest of the fact bank's
 * skills follow under "Also". Credentials sit first so they're seen, not buried in a last tab. */
export default function Toolkit({
  skills,
  featured,
  certificates,
}: {
  skills: Profile["skills"];
  featured: Profile["default_skills"];
  certificates: Profile["certificates"];
}) {
  const lead = new Set(featured.technical.map(base));
  const byKey = new Map(featured.technical.map((t) => [base(t), t]));
  const grouped = GROUPS.map((g) => ({ title: g.title, tools: g.tools.map((k) => byKey.get(k)).filter(Boolean) as string[] })).filter(
    (g) => g.tools.length,
  );
  const placed = new Set(GROUPS.flatMap((g) => g.tools));
  const unplaced = featured.technical.filter((t) => !placed.has(base(t)));
  if (unplaced.length) grouped.push({ title: "More", tools: unplaced });
  const alsoTools = skills.technical.filter((t) => !lead.has(base(t)));

  const leadProduct = new Map(featured.product.map((k) => [k.toLowerCase(), k]));
  const craft = CRAFT.map((c) => ({ title: c.title, skills: c.skills.map((k) => leadProduct.get(k)).filter(Boolean) as string[] }));
  const inCraft = new Set(CRAFT.flatMap((c) => c.skills));
  const craftExtra = featured.product.filter((k) => !inCraft.has(k.toLowerCase()));
  if (craftExtra.length) craft[craft.length - 1].skills.push(...craftExtra);
  const alsoProduct = skills.product.filter((k) => !leadProduct.has(k.toLowerCase()));

  const award = awards();

  return (
    <div className={s.bento}>
      <div className={s.creds}>
        {award.map((a) => (
          <article key={a.label} className={`${s.card} ${s.award}`} data-reveal>
            {TROPHY}
            <p className={s.awardKicker}>Award</p>
            <p className={`${s.awardValue} num`}>{a.value}</p>
            <p className={s.awardLabel}>{a.label}</p>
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

      <ToolFold title="Stack" meta={`${skills.technical.length} tools`} defaultOpen className={s.stack}>
        <article className={`${s.card} ${s.foldCard}`} data-reveal style={{ "--d": "160ms" } as React.CSSProperties}>
          <header className={s.cardHead}>
            <h3>Stack</h3>
            <p>
              <span className={s.usedKey} aria-hidden="true" /> used in a case study
            </p>
          </header>
          {grouped.map((g) => (
            <div key={g.title} className={s.group}>
              <h4>{g.title}</h4>
              <ul className={s.tiles}>
                {g.tools.map((t) => (
                  <Tile key={t} tool={t} />
                ))}
              </ul>
            </div>
          ))}
          {alsoTools.length ? (
            <div className={s.group}>
              <h4>Also</h4>
              <ul className={s.chips}>
                {alsoTools.map((t) => (
                  <Chip key={t} tool={t} />
                ))}
              </ul>
            </div>
          ) : null}
        </article>
      </ToolFold>

      <ToolFold title="Product craft" meta={`${skills.product.length} skills`} className={s.craft}>
        <article className={`${s.card} ${s.foldCard}`} data-reveal style={{ "--d": "220ms" } as React.CSSProperties}>
          <header className={s.cardHead}>
            <h3>Product craft</h3>
          </header>
          <div className={s.loop}>
            {craft.map((c) => (
              <div key={c.title} className={s.phase}>
                <h4>{c.title}</h4>
                <ul>
                  {c.skills.map((k) => (
                    <li key={k}>{k}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {alsoProduct.length ? (
            <p className={s.alsoLine}>
              <span>Also</span> {alsoProduct.join(" · ")}
            </p>
          ) : null}
        </article>
      </ToolFold>
    </div>
  );
}
