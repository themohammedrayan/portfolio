// Site narrative. Facts and figures are pulled from the master profile by bullet id
// (bullet(), metric()); the prose around them adds framing only, never new numbers.
// tests/fact-check.test.ts fails the build if a number on any page is not in the YAML.
import { bullet, loadProfile, metric, rupees } from "@/lib/profile";

// The custom domain. Pinned so canonical links, the sitemap and link previews never fall back
// to the *.vercel.app address.
export const SITE_URL = "https://rayan.rivlo.live";
export const GITHUB = "github.com/themohammedrayan";
export const CV_PATH = "/Mohammed-Rayan-CV.pdf";

export type Stat = { value: string; label: string };

export type Shot = { src: string; alt: string; url?: string; caption?: string };

export type CaseStudy = {
  slug: string;
  /** Short name for chips and tooltips. */
  short: string;
  kicker: string;
  title: string;
  summary: string;
  period: string;
  role: string;
  stack: string[];
  link?: { href: string; label: string };
  /** More than one link (shown instead of `link`). */
  links?: { href: string; label: string }[];
  /** A live product link shown on the home-page card itself. */
  cardLink?: { href: string; label: string };
  /** Shows a "Live" badge on the card and the case study. */
  live?: boolean;
  /** Screenshot on the card (and atop the case study). `url` is shown in the browser-frame bar. */
  image?: Shot;
  /** More screenshots on the case study. */
  gallery?: Shot[];
  stats: Stat[];
  problem: string[];
  did: string[];
  outcome: string[];
};

/** Roles for the hero ticker: the default headline, then only the APM variants among the
 * profile's headlines (the site is pinned to APM; analyst and ops headlines are CV-only). */
export function roles(): string[] {
  const c = loadProfile().contact;
  const apm = Object.values(c.headlines).filter((h) => h.startsWith("Associate Product Manager"));
  return [...new Set([c.headline_default, ...apm])];
}

/** Awards, worded exactly as the fact bank states them (a placement, not a win). */
export function awards(): Stat[] {
  return [{ value: metric("at_build", "placement"), label: "Kochi round, Startup Buildathon India 2026" }];
}

export const JOB_PORTAL_URL = "https://jobs.rivlo.live";

/** Case studies whose stack uses a skill (matched on the skill's name before any brackets). */
export function usedIn(skill: string): string[] {
  const key = skill.split(" (")[0].toLowerCase();
  return caseStudies()
    .filter((c) => c.stack.some((x) => x.toLowerCase().split(" (")[0] === key))
    .map((c) => c.short);
}

/** Big numbers shown on a role in Experience (same metrics as heroStats, shorter labels). */
export const ROLE_STATS: Record<string, () => Stat[]> = {
  xylem_lead: () => [
    { value: rupees(metric("xl_platform_revenue", "revenue")), label: "annual fees through the ERP platform I own" },
    {
      value: metric("xl_collection_rates", "hostel_after"),
      label: `hostel fee collection, up from ${metric("xl_collection_rates", "hostel_before")}`,
    },
    { value: metric("xl_infinity", "uplift"), label: "more online revenue per customer (Infinity)" },
  ],
};

/** Used by the social share card (opengraph-image). */
export function heroStats(): Stat[] {
  return [
    {
      value: rupees(metric("xl_platform_revenue", "revenue")),
      label: `in annual fees run through the ERP platform I own, used by ${metric("xl_platform_revenue", "users")} staff`,
    },
    {
      value: metric("xl_collection_rates", "hostel_after"),
      label: `hostel fee collection, up from ${metric("xl_collection_rates", "hostel_before")} a year earlier (courses: ${metric("xl_collection_rates", "course_before")} to ${metric("xl_collection_rates", "course_after")})`,
    },
    {
      value: metric("xl_infinity", "uplift"),
      label: "more online revenue per customer after launching Infinity, plan-based pricing",
    },
  ];
}

export function proofStrip(): Stat[] {
  return [
    { value: metric("xl_portal", "handling_after"), label: `per admission, down from ${metric("xl_portal", "handling_before")}` },
    { value: rupees(metric("xl_collection_rates", "collected_online")), label: "collected online in the first two months of the payment apps" },
    { value: metric("xl_platform_revenue", "brds"), label: "product specs written" },
    { value: metric("xl_platform_revenue", "team"), label: "people on the team I lead" },
    ...awards(),
  ];
}

export function howIWork() {
  return [
    {
      step: "Find it in the data",
      text: `Payment reconciliation across app, CRM and ERP, ${metric("xl_reports", "reports")} SQL reports, and root-cause analyses that turn a complaint into a problem worth solving.`,
    },
    {
      step: "Spec it",
      text: `${metric("xa_brds_vendor", "brds")} BRDs, a costed task list for the external vendor, and rules signed off with finance before anything is built.`,
    },
    {
      step: "Build it",
      text: `Not a hand-off: I took over the codebase directly. The Admission Portal now exposes ${metric("xl_portal", "api_endpoints")} API endpoints.`,
    },
    {
      step: "Launch and land it",
      text: `Go-live plans, training and launch notes so it actually gets used, then the number that shows it worked: collection rates, revenue per customer, minutes per admission.`,
    },
  ];
}

export function caseStudies(): CaseStudy[] {
  return [
    {
      slug: "admission-portal",
      short: "Admission Portal",
      kicker: "Product ownership · Xylem Learning",
      title: "One portal for admissions, payments, approvals and hostels",
      summary: bullet("xl_portal", 0),
      period: `Launched ${metric("xl_portal", "launch")}`,
      role: "Product owner and builder: requirements, specs, build, launch, training",
      stack: ["Frappe/ERPNext", "Python", "JavaScript", "SQL (MariaDB)", "Role-based access"],
      image: { src: "/work/xylem-portal-home.webp", alt: "Xylem student portal home: tiles for dashboard, admissions, collections, academics, hostel and more", url: "Xylem ERP · Student Portal" },
      gallery: [
        { src: "/work/xylem-portal-home.webp", alt: "Student portal home with module tiles", url: "Xylem ERP · Student Portal", caption: "Portal home: every daily task one click away" },
        { src: "/work/xylem-enrollment.webp", alt: "Enrollment detail with fee progress and actions", url: "Xylem ERP · Enrollment Detail", caption: "Enrollment detail: fees, payments and actions on one screen (sensitive data blurred)" },
      ],
      stats: [
        { value: metric("xl_portal", "handling_after"), label: `per conversion, down from ${metric("xl_portal", "handling_before")}` },
        { value: metric("xl_portal", "staff"), label: "staff using it" },
        { value: metric("xl_portal", "launch"), label: "go-live" },
      ],
      problem: [
        "Admissions, payment collection, approvals and hostel management lived in separate places. Every enrollment meant hopping between modules, and every exception meant an email to someone in accounts.",
        "Staff across admissions, accounts and hostels needed one place to do their job, with the right people seeing the right records.",
      ],
      did: [
        bullet("xl_portal", 1),
        bullet("xl_portal", 2),
        bullet("xl_modules", 0),
        bullet("xl_academics_analytics", 0),
        bullet("xl_self_serve", 0),
        bullet("xl_meal_tracker", 0),
      ],
      outcome: [bullet("xl_portal", 0)],
    },
    {
      slug: "payments",
      short: "Collections",
      kicker: "Payments & collections · Xylem Learning",
      title: "Lifting fee collection to 93-94% with a parent app and SMS payment links",
      summary: bullet("xl_collection_rates", 0),
      period: `Live since ${metric("xl_parent_app", "launch")}`,
      role: "Built and launched end to end",
      stack: ["Razorpay", "Webhooks", "Frappe/ERPNext", "JavaScript", "Python"],
      image: { src: "/work/xylem-fee-components.webp", alt: "Fee components for an enrollment, every installment paid", url: "Xylem ERP · Fee Components" },
      gallery: [
        { src: "/work/xylem-fee-components.webp", alt: "Fee components table with installments, GST and paid status", url: "Xylem ERP · Fee Components", caption: "Fee schedule with GST, installments and paid status (sensitive data blurred)" },
        { src: "/work/xylem-enrollment.webp", alt: "Enrollment detail showing payment on track", url: "Xylem ERP · Enrollment Detail", caption: "Payment status a counsellor sees at a glance (sensitive data blurred)" },
      ],
      stats: [
        { value: metric("xl_collection_rates", "hostel_after"), label: `hostel fee collection (was ${metric("xl_collection_rates", "hostel_before")})` },
        { value: metric("xl_collection_rates", "course_after"), label: `course fee collection (was ${metric("xl_collection_rates", "course_before")})` },
        { value: rupees(metric("xl_collection_rates", "collected_online")), label: "collected online, first two months" },
      ],
      problem: [
        "Parents had no self-serve way to see what was due for each child and pay it, and every payment that didn't post itself against the right fee head became a matching task for accounts.",
      ],
      did: [bullet("xl_parent_app", 0), bullet("xl_parent_app", 1), bullet("xl_collections_reporting", 0), bullet("xl_money_movement", 1)],
      outcome: [bullet("xl_collection_rates", 1)],
    },
    {
      slug: "refunds-approvals",
      short: "Refunds",
      kicker: "Workflows · Xylem Learning",
      title: "Refunds and approvals that follow policy, not inbox threads",
      summary: bullet("xl_refunds", 2),
      period: `Refunds in-app since ${metric("xl_refund_app", "live")}`,
      role: "Designed the policy logic, specified and built the workflow",
      stack: ["Workflow design", "Frappe/ERPNext", "Python", "UAT"],
      stats: [
        { value: metric("xl_refunds", "approval_levels"), label: "approval levels" },
        { value: metric("xl_hostel_billing", "test_scenarios"), label: "scenario test pack signed off with accounts" },
        { value: metric("xl_refund_app", "live"), label: "refunds live in the app" },
      ],
      problem: [
        "Discounts, drops, fee transfers and refunds each needed sign-off from different people, and the refund amount depended on a policy someone had to apply by hand. Nothing in the flow asked whether the student could be kept.",
      ],
      did: [
        bullet("xl_refunds", 0),
        bullet("xa_retention_proposal", 0),
        bullet("xl_refund_app", 0),
        bullet("xl_money_movement", 0),
        bullet("xl_hostel_billing", 0),
        bullet("xl_approvals", 0),
      ],
      outcome: [bullet("xl_refunds", 1)],
    },
    {
      slug: "data-trust",
      short: "Data trust",
      kicker: "Data quality & security · Xylem Learning",
      title: "Making the numbers finance relies on actually add up",
      summary: bullet("xa_reconciliation", 1),
      period: "2024 – present",
      role: "Analyst, then owner of the data layer",
      stack: ["SQL", "Metabase", "Power BI", "LeadSquared CRM", "Python (pandas)"],
      image: { src: "/work/xylem-dashboard.webp", alt: "Enrollment analytics dashboard with filters and KPI cards", url: "Xylem ERP · Dashboard" },
      gallery: [
        { src: "/work/xylem-dashboard.webp", alt: "Enrollment analytics dashboard", url: "Xylem ERP · Dashboard", caption: "Leadership dashboard: vertical, centre, hostel, discounts, refunds, attendance and exam views (figures blurred)" },
      ],
      stats: [
        { value: metric("xl_reports", "reports"), label: "SQL reports and data pulls" },
        { value: metric("xl_trust_data", "doctypes"), label: "record types locked down" },
        { value: metric("xl_dashboards", "enrollment_rows"), label: "enrollment records queried daily" },
      ],
      problem: [
        "Payments travel from the app to the CRM to the ERP, and some went missing on the way. Finance reports are only as good as the weakest hand-off, and student records needed tighter control over who could export them.",
      ],
      did: [
        bullet("xa_reconciliation", 0),
        bullet("xa_data_quality", 1),
        bullet("xa_rcas", 0),
        bullet("xl_fee_sanity", 0),
        bullet("xl_trust_data", 2),
        bullet("xl_data_flow_mapping", 0),
        bullet("xl_reports", 0),
        bullet("xl_dashboards", 0),
      ],
      outcome: [bullet("xl_fee_sanity", 1), bullet("xl_trust_data", 0)],
    },
    {
      slug: "ai-tutor",
      short: "AI Tutor",
      kicker: "Zero to one · Startup",
      title: "Vidya: a voice AI tutor that draws while it explains",
      summary: bullet("at_product", 0),
      period: "Nov 2026 – now",
      role: "Co-founder, product and GTM; built the buildathon prototype",
      stack: ["React", "TypeScript", "FastAPI", "Gemini Live", "SymPy", "Cloud Run"],
      image: { src: "/work/ai-tutor.webp", alt: "Vidya, the AI tutor: a doubt box with voice input and a how-it-works panel", url: "aitutor" },
      stats: [
        { value: metric("at_build", "placement"), label: "Kochi round, Startup Buildathon India 2026" },
        { value: "SymPy", label: "checks every number before it's shown" },
        { value: "Voice", label: "live, interruptible, draws as it talks" },
      ],
      problem: [
        "Coaching institutes can't give every student a teacher when a doubt hits late at night, and generic AI answers don't match how the institute teaches or get numbers reliably right.",
      ],
      did: [bullet("at_product", 0), bullet("at_b2b", 0), bullet("at_build", 0), bullet("at_scaler", 0)],
      outcome: [
        "A working prototype built in two days that placed Top 15 at the Kochi buildathon. Now building it into a product with my co-founders: they lead engineering, I lead product, ops and go-to-market.",
      ],
    },
    {
      slug: "freelance",
      short: "Rivlo studio",
      kicker: "Client work · Rivlo, my software studio",
      title: "Rivlo: four live websites for one group of companies",
      summary: bullet("sg_sites", 0),
      period: "2026",
      role: "Founder, Rivlo (design, build, launch)",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS", "Vercel"],
      live: true,
      image: { src: "/work/saaco-global.webp", alt: "SAACO Global home page", url: "saacoglobal.com" },
      gallery: [
        { src: "/work/saaco-global.webp", alt: "SAACO Global home page", url: "saacoglobal.com", caption: "SAACO Global: English/Arabic export site" },
        { src: "/work/viraz.webp", alt: "VIRAZ perfume shop home page", url: "viraz.in", caption: "VIRAZ: perfume and soap shop" },
        { src: "/work/vira-coffee.webp", alt: "VIRA Coffee brand page", url: "viracoffee.com", caption: "VIRA Coffee: brand page" },
        { src: "/work/saaco-tech.webp", alt: "SAACO IT & Security Solutions landing page", url: "saaco.tech", caption: "SAACO, Jeddah: company profile" },
      ],
      links: [
        { href: "https://rivlo.live", label: "rivlo.live (studio)" },
        { href: "https://saacoglobal.com", label: "saacoglobal.com" },
        { href: "https://viraz.in", label: "viraz.in" },
        { href: "https://www.viracoffee.com", label: "viracoffee.com" },
        { href: "https://www.saaco.tech", label: "saaco.tech" },
      ],
      stats: [
        { value: metric("sg_sites", "sites"), label: "live websites, one client group" },
        { value: metric("sg_export", "products"), label: `export products across ${metric("sg_export", "categories")} categories` },
        { value: metric("sg_viraz", "products"), label: "products in the VIRAZ shop" },
      ],
      problem: [
        "SAACO runs a spice export business in Kerala, a perfume and beauty brand, a coffee brand and an IT company in Jeddah. Buyers in the Gulf read Arabic, orders come in on WhatsApp, and none of the businesses had a site that matched how they actually sell.",
      ],
      did: [bullet("sg_export", 0), bullet("sg_viraz", 0), bullet("sg_small_sites", 0)],
      outcome: [
        "All four sites are live. Enquiries and orders arrive on WhatsApp or email with a reference ID already attached, so the client can follow up without retyping anything.",
      ],
    },
    {
      slug: "side-builds",
      short: "Side builds",
      kicker: "Shipping for real users · Side projects",
      title: "A live WhatsApp bot, and the tool that tailored my CV",
      summary:
        "Two small products built end to end: a Malayalam WhatsApp enquiry bot in production for an Akshaya e-Centre, and a CV generator that won't let an LLM invent a single fact.",
      period: "2026",
      role: "Solo builder",
      stack: ["Next.js", "TypeScript", "Supabase", "WhatsApp Cloud API", "OpenAI API", "Playwright"],
      live: true,
      image: { src: "/work/akshaya-site.webp", alt: "Akshaya e-Centre website with request and tracking", url: "Akshaya e-Centre" },
      gallery: [
        { src: "/work/akshaya-site.webp", alt: "Akshaya e-Centre website", url: "Akshaya e-Centre", caption: "Website: start a request online and track it with a code" },
        { src: "/work/akshaya-followups.webp", alt: "Staff follow-up queue in Malayalam", url: "Akshaya staff app", caption: "Follow-up queue fed by the WhatsApp bot (customer details blurred)" },
        { src: "/work/akshaya-billing.webp", alt: "Counter billing screen in Malayalam", url: "Akshaya staff app", caption: "Counter billing: tap a service, take cash, UPI or card" },
      ],
      cardLink: { href: JOB_PORTAL_URL, label: "Try the job portal: jobs.rivlo.live" },
      links: [
        { href: JOB_PORTAL_URL, label: "jobs.rivlo.live (live)" },
        { href: "https://github.com/themohammedrayan/job-portal", label: "Job Portal on GitHub" },
      ],
      stats: [
        { value: "Live", label: "WhatsApp bot in production" },
        { value: "Fact-checked", label: "every CV number validated in code" },
        { value: "Malayalam", label: "bot conversations" },
      ],
      problem: [
        "A local e-Centre answered the same questions all day on WhatsApp: which documents, what fee, how long. Separately, every job application needs a tailored CV, and LLMs happily make up numbers.",
      ],
      did: [
        bullet("wa_bot", 0),
        bullet("wa_followups", 0),
        bullet("wa_webhook", 0),
        bullet("wa_webhook", 1),
        bullet("jp_tailor", 0),
        bullet("jp_guardrails", 0),
        bullet("jp_fit", 0),
        bullet("jp_tracker", 0),
      ],
      outcome: [
        "The bot is live and logging real enquiries. The CV you can download from this site was rendered by the job-portal pipeline, from the same fact bank that powers every number on this page.",
      ],
    },
  ];
}

/** Which bullets the experience timeline shows per role, in order (first variant each). */
/** Points shown per role before "Show more". */
export const TIMELINE_VISIBLE = 2;

export const TIMELINE_BULLETS: Record<string, string[]> = {
  // Same points, in the same order, as the default CV (job-portal render:default).
  xylem_lead: [
    "xl_platform_revenue",
    "xl_collection_rates",
    "xl_infinity",
    "xl_portal",
    "xl_approvals",
    "xl_trust_data",
    "xa_reconciliation",
  ],
  outlier: ["ol_training", "ol_review", "ol_platforms"],
};

export type Tinker = {
  name: string;
  /** Built and running, being built now, or planned (designed and modelled in 3D, not built yet). */
  status: "Built" | "In progress" | "In planning";
  tagline: string;
  points: string[];
  stack: string[];
  link?: { href: string; label: string };
  /** An interactive 3D model page in public/lab, opened in a dialog. Showcase only: no specs. */
  model?: string;
  /** Which CSS-drawn preview to show on the card. */
  art: "pixel" | "cyberdeck" | "rover" | "nowplaying" | "rlgl";
};

const MAKER_REPO = "https://github.com/themohammedrayan/esp32-maker-projects";

/** "Off the clock": hardware builds. Built items come from the esp32-maker-projects README;
 * planned ones from Rayan's own build plans (cyberdeck Rev D, Desk Rover blueprint). No
 * figures or dates here, so there is nothing to check against the fact bank. */
export function offTheClock(): { feature: Tinker; more: Tinker[] } {
  return {
    feature: {
      name: "Pixel the DJ",
      art: "pixel",
      status: "Built",
      tagline: "A Wi-Fi desk robot that dances to my music and talks to me on Telegram.",
      points: [
        "Animated eyes that blink, look around and change mood, and a servo head that sways on every beat.",
        "When a song starts on my phone, it shows the album art, scrolls the title and pulses an LED strip to the beat in the cover's colour.",
        "A Telegram bot runs it from anywhere: what's playing, room conditions, reminders, a focus timer, a desk alarm and games.",
        "Network work runs on one core and the pet on the other, so the eyes never freeze mid-download.",
      ],
      stack: ["ESP32", "Arduino", "FreeRTOS", "Telegram Bot API", "Last.fm"],
      link: { href: MAKER_REPO, label: "Code and build notes" },
      model: "/lab/pixel/",
    },
    more: [
      {
        name: "Slider cyberdeck",
        art: "cyberdeck",
        status: "In planning",
        tagline: "A pocket Linux computer that slides open like an old phone",
        points: [
          "A Raspberry Pi CM5 in a screen slab, with a split keyboard that slides out from underneath, a circle pad for a mouse, and modules that snap onto the back, starting with a 5G backpack.",
          "Modelled in 3D before a single part is bought. Slide it open, explode it, X-ray it.",
        ],
        stack: ["Raspberry Pi CM5", "KiCad", "3D printing", "Linux"],
        model: "/lab/cyberdeck/",
      },
      {
        name: "WALL-E desk rover",
        art: "rover",
        status: "In progress",
        tagline: "Pixel's bigger sibling, on tracks",
        points: [
          "Tracks, arms, a camera and OLED eyes. It listens, looks and answers: the robot streams its mic and camera to a small server where an LLM decides what to say and how to move.",
        ],
        stack: ["ESP32-S3", "FastAPI", "Whisper", "LLM tool calls"],
        model: "/lab/desk-rover/",
      },
      {
        name: "Now Playing",
        art: "nowplaying",
        status: "Built",
        tagline: "Album art on a thumbnail-sized OLED",
        points: [
          "Downloads the cover of whatever I'm playing, dithers it to black and white, and lights an LED strip in its main colour. A second version adds a beat-synced equaliser.",
        ],
        stack: ["ESP32", "Last.fm API"],
      },
      {
        name: "Red Light, Green Light",
        art: "rlgl",
        status: "Built",
        tagline: "A statue game you can't cheat",
        points: ["A motion sensor catches you moving on red. The high score survives a power cut."],
        stack: ["ESP32", "PIR sensor"],
      },
    ],
  };
}
