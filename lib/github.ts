// GitHub contribution calendar for the "Build log" strip, fetched once at build time.
// With GITHUB_TOKEN (any read-only token; no scopes needed) it uses the GraphQL API. Without
// one it reads the public contributions fragment GitHub serves for profile pages. Any failure
// returns null and the section is left out: a GitHub outage never breaks the build.
// The token is only read here, on the server during the build; it never reaches the client.
import { readFileSync } from "node:fs";

export const GITHUB_LOGIN = "themohammedrayan";

export type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
export type Calendar = { total: number; weeks: Day[][] };

const LEVELS: Record<string, Day["level"]> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const QUERY = `query($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount contributionLevel } }
      }
    }
  }
}`;

async function fromGraphQL(token: string): Promise<Calendar> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `bearer ${token}`, "Content-Type": "application/json", "User-Agent": "portfolio-build" },
    body: JSON.stringify({ query: QUERY, variables: { login: GITHUB_LOGIN } }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`GitHub GraphQL ${res.status}`);
  const json = await res.json();
  const cal = json?.data?.user?.contributionsCollection?.contributionCalendar;
  if (!cal) throw new Error(`GitHub GraphQL: ${JSON.stringify(json?.errors ?? json).slice(0, 200)}`);
  return {
    total: cal.totalContributions,
    weeks: cal.weeks.map((w: { contributionDays: { date: string; contributionCount: number; contributionLevel: string }[] }) =>
      w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: LEVELS[d.contributionLevel] ?? 0 })),
    ),
  };
}

/** Parses the HTML fragment at github.com/users/<login>/contributions. */
export function parseContributionsHtml(html: string): Calendar {
  const days: Day[] = [];
  const counts = new Map<string, number>();
  // Tooltips: <tool-tip for="contribution-day-component-0-0" ...>3 contributions on May 1st.</tool-tip>
  for (const m of html.matchAll(/<tool-tip[^>]*\bfor="([^"]+)"[^>]*>\s*([^<]*)<\/tool-tip>/g)) {
    const n = m[2].match(/^([\d,]+) contributions?/);
    counts.set(m[1], n ? Number(n[1].replace(/,/g, "")) : 0);
  }
  for (const m of html.matchAll(/<td\b[^>]*\bdata-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g)) {
    const tag = m[0];
    const id = tag.match(/\bid="([^"]+)"/)?.[1] ?? "";
    const level = Number(tag.match(/\bdata-level="(\d)"/)?.[1] ?? 0) as Day["level"];
    days.push({ date: m[1], count: counts.get(id) ?? 0, level });
  }
  if (days.length < 7) throw new Error("no contribution days found");
  days.sort((a, b) => a.date.localeCompare(b.date));
  const totalText = html.match(/([\d,]+)\s+contributions?\s+in the last year/);
  const total = totalText ? Number(totalText[1].replace(/,/g, "")) : days.reduce((n, d) => n + d.count, 0);
  return { total, weeks: toWeeks(days) };
}

/** Groups days (sorted by date) into Sunday-first weeks, as GitHub draws them. */
export function toWeeks(days: Day[]): Day[][] {
  const weeks: Day[][] = [];
  for (const d of days) {
    const dow = new Date(`${d.date}T00:00:00Z`).getUTCDay();
    if (!weeks.length || dow === 0) weeks.push([]);
    weeks[weeks.length - 1].push(d);
  }
  return weeks;
}

async function fromPublicPage(): Promise<Calendar> {
  const res = await fetch(`https://github.com/users/${GITHUB_LOGIN}/contributions`, {
    headers: { "User-Agent": "portfolio-build" },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`GitHub contributions page ${res.status}`);
  return parseContributionsHtml(await res.text());
}

let pending: Promise<Calendar | null> | undefined;

export function getContributions(): Promise<Calendar | null> {
  pending ??= (async () => {
    try {
      // Local testing only: a saved Calendar as JSON.
      const fixture = process.env.CONTRIBUTIONS_FIXTURE;
      if (fixture) return JSON.parse(readFileSync(fixture, "utf8")) as Calendar;
      const token = process.env.GITHUB_TOKEN;
      let cal: Calendar;
      try {
        cal = token ? await fromGraphQL(token) : await fromPublicPage();
      } catch (err) {
        if (!token) throw err;
        console.warn(`[build log] GraphQL failed (${(err as Error).message}), trying the public page`);
        cal = await fromPublicPage();
      }
      return cal.weeks.length ? cal : null;
    } catch (err) {
      console.warn(`[build log] contributions unavailable, section hidden: ${(err as Error).message}`);
      return null;
    }
  })();
  return pending;
}
