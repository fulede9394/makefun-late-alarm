// Morning commute excuses, assembled from the parts of a disaster
// that a boss can picture without calling security.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Beat = { weight: number; text: string };

const openers: Beat[] = [
  { weight: 3, text: "Sorry I'm late —" },
  { weight: 1, text: "My apologies, but" },
];

const mishaps: Beat[] = [
  { weight: 5, text: "my alarm clock quit without notice" },
  { weight: 2, text: "my bus took a scenic detour" },
  { weight: 1, text: "my keys hid in my other coat" },
];

const twists: Beat[] = [
  { weight: 5, text: "and the cat I promoted to backup alarm slept through his own shift." },
  { weight: 2, text: "and traffic held a team-building exercise." },
  { weight: 1, text: "and the elevator chose today to retire." },
];

function pickHeaviest(beats: Beat[]): string {
  return beats.reduce((best, b) => (b.weight > best.weight ? b : best)).text;
}

function assembleExcuse(): string {
  const parts = [pickHeaviest(openers), pickHeaviest(mishaps), pickHeaviest(twists)];
  const sentence = parts.join(" ");
  if (sentence.length > 160) {
    throw new Error(`excuse runs ${sentence.length} chars, cap is 160`);
  }
  return sentence;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), assembleExcuse() + "\n", "utf8");
