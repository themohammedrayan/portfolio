import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { LIVE_DATA, allowedNumbers, unknownNumbers, visibleText } from "../lib/fact-check";

const OUT = path.join(process.cwd(), "out");
const yamlText = readFileSync(path.join(process.cwd(), "content", "master-profile.yaml"), "utf8");
// Section numbers on the "How I work" strip and the work cards (01-09).
const allowed = new Set([...allowedNumbers(yamlText), ...Array.from({ length: 9 }, (_, i) => `0${i + 1}`)]);

function htmlFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = path.join(dir, f);
    if (statSync(p).isDirectory()) return f === "_next" ? [] : htmlFiles(p);
    return p.endsWith(".html") ? [p] : [];
  });
}

describe("built site", () => {
  it("has been built (run npm run build first)", () => {
    expect(existsSync(OUT)).toBe(true);
  });

  const pages = existsSync(OUT) ? htmlFiles(OUT) : [];

  it.each(pages.map((p) => [path.relative(OUT, p), p]))("%s: every number is in the master profile", (_, file) => {
    const text = visibleText(readFileSync(file, "utf8"));
    expect(unknownNumbers(text, allowed)).toEqual([]);
  });

  it.each(pages.map((p) => [path.relative(OUT, p), p]))("%s: live-data exemption only covers the GitHub build log", (_, file) => {
    const sections = readFileSync(file, "utf8").match(LIVE_DATA) ?? [];
    expect(sections.length).toBeLessThanOrEqual(1);
    for (const sec of sections) expect(sec).toMatch(/^<section[^>]*data-live-data="github-contributions"/);
  });

  it.each(pages.map((p) => [path.relative(OUT, p), p]))("%s: follows the wording rules", (_, file) => {
    const text = visibleText(readFileSync(file, "utf8")).toLowerCase();
    expect(text).not.toMatch(/1m\+ enrollments handled/);
    expect(text).not.toMatch(/10m\+ enrollments/);
  });
});

describe("fact-check helpers", () => {
  it("ignores digits that are part of a name, not a figure", () => {
    expect(unknownNumbers("Built on an ESP32 with an SSD1306 OLED", new Set())).toEqual([]);
    expect(unknownNumbers("₹9 Cr+ and ~7% and Top 8", new Set())).toEqual(["9", "7", "8"]);
  });

  it("skips live-data sections but nothing else", () => {
    const html = `<p>Rs 4 Cr+</p><section data-live-data="github-contributions"><b>1,234</b> contributions</section><p>9 days</p>`;
    expect(visibleText(html)).not.toContain("1,234");
    expect(visibleText(html)).toContain("9 days");
  });

  it("flags a number not in the profile", () => {
    expect(unknownNumbers("Collected Rs 9 Cr+ from 4,321 payments", new Set(["4321"]))).toEqual(["9"]);
  });
});
