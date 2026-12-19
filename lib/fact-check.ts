// Fact check for the built site: every number shown must exist in the master profile.
import { parse } from "yaml";

// A figure is a number not glued to letters before it: "ESP32", "SSD1306" or "L1" are names
// and codes, not metrics. "₹350", "~30%" and "Top 15" are all still checked.
const NUM = /(?<![A-Za-z0-9])\d[\d,.]*/g;

/** "1,212,958" -> "1212958", "4." -> "4". */
function norm(n: string): string {
  return n.replace(/,/g, "").replace(/\.$/, "");
}

/** Every number in the YAML's values (comments excluded: they hold unpublished counts). */
export function allowedNumbers(yamlText: string): Set<string> {
  const out = new Set<string>();
  const walk = (v: unknown): void => {
    if (typeof v === "string" || typeof v === "number") {
      for (const m of String(v).match(NUM) ?? []) out.add(norm(m));
    } else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === "object") Object.values(v).forEach(walk);
  };
  walk(parse(yamlText));
  return out;
}

/** Sections holding live third-party data (the GitHub contribution count), not fact-bank
 * figures. Only <section data-live-data="..."> elements qualify; the test caps how many. */
export const LIVE_DATA = /<section\b[^>]*\bdata-live-data="[^"]*"[^>]*>[\s\S]*?<\/section>/gi;

/** Visible text of an HTML page: drops scripts, styles, tags and live-data sections. */
export function visibleText(html: string): string {
  return html
    .replace(LIVE_DATA, " ")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .replace(/\s+/g, " ");
}

/** Numbers in `text` not found in `allowed`. Step labels like "01" are allowed by the caller. */
export function unknownNumbers(text: string, allowed: Set<string>): string[] {
  return [...new Set((text.match(NUM) ?? []).map(norm))].filter((n) => n && !allowed.has(n));
}
