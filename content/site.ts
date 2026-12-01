// Site narrative. Facts and figures are pulled from the master profile by bullet id
// (bullet(), metric()); the prose around them adds framing only, never new numbers.
// tests/fact-check.test.ts fails the build if a number on any page is not in the YAML.
import { bullet, loadProfile, metric, rupees } from "@/lib/profile";

// Vercel sets VERCEL_PROJECT_PRODUCTION_URL at build time to the project's production domain.
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://portfolio-lime-three-nn4etos41v.vercel.app";
export const GITHUB = "github.com/themohammedrayan";
export const CV_PATH = "/Mohammed-Rayan-CV.pdf";

export type Stat = { value: string; label: string };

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
  stats: Stat[];
  problem: string[];
  did: string[];
  outcome: string[];
};

/** Roles for the hero ticker: the default headline, then each angle's headline from the profile. */
export function roles(): string[] {
  const c = loadProfile().contact;
  return [c.headline_default, ...Object.values(c.headlines)];
}

/** Case studies whose stack uses a skill (matched on the skill's name before any brackets). */
export function usedIn(skill: string): string[] {
  const key = skill.split(" (")[0].toLowerCase();
  return caseStudies()
    .filter((c) => c.stack.some((x) => x.toLowerCase().split(" (")[0] === key))
    .map((c) => c.short);
}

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
      slug: "rivlo",
      short: "Rivlo",
      kicker: "Zero to one · Side project",
      title: "Rivlo: a ranked 1v1 exam-prep battle app, built solo",
      summary: bullet("rv_build", 0),
      period: "Beta",
      role: "Solo builder and product owner",
      stack: ["React Native", "FastAPI", "Supabase"],
      link: { href: "https://rivlo.live", label: "rivlo.live" },
      stats: [
        { value: metric("rv_build", "endpoints"), label: "FastAPI endpoints" },
        { value: metric("rv_question_quality", "questions"), label: "question bank" },
        { value: "JEE · NEET · CAT", label: "exams covered" },
      ],
      problem: [
        "Exam prep is lonely and repetitive. Students grind question banks with no sense of where they stand, and practice apps don't adapt to what a student actually knows.",
      ],
      did: [
        bullet("rv_build", 2),
        bullet("rv_engine", 0),
        bullet("rv_engine", 1),
        bullet("rv_bots", 0),
        bullet("rv_readiness", 0),
        bullet("rv_question_quality", 0),
      ],
      outcome: [bullet("rv_build", 1)],
    },
    {
      slug: "freelance",
      short: "Freelance",
      kicker: "Client work · Freelance",
      title: "Four live websites for one group of companies",
      summary: bullet("sg_sites", 0),
      period: "2026",
      role: "Freelance builder, solo",
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS", "Vercel"],
      links: [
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
      link: { href: "https://github.com/themohammedrayan/job-portal", label: "Job Portal on GitHub" },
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
export const TIMELINE_BULLETS: Record<string, string[]> = {
  xylem_lead: ["xl_platform_revenue", "xl_collection_rates", "xl_infinity", "xl_portal", "xl_approvals", "xa_reconciliation"],
  outlier: ["ol_training"],
};
