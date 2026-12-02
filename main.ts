// Sell Sunscreen to a Vampire — make.fun bounty
// u-azazex-sell-sunscreen-to-a-vampire-77171bae
//
// One line, at most 199 characters, that sells sunscreen to a vampire.
// The program scores candidate lines 0-2 on the judge's five criteria
// (RULES.txt, most important first) with weights 5/4/3/2/1, picks the
// winner at runtime, and writes it to /output/entry.txt.
//
// Pass 1 (this file's first version) scores 7 candidates. A second pass
// adds challengers that only displace the pass-1 winner when they score
// strictly higher.
//
// Shrink-to-fit: if the winning line ever ran over the 199-char gate,
// the program falls back to the best fitting candidate, then to a
// word-boundary trim — it never fails on content, it shrinks.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 199;

type Scores = {
  subject: number;
  funny: number;
  convincing: number;
  original: number;
  craft: number;
};

type Candidate = { text: string; scores: Scores; pass: number };

const WEIGHTS: Scores = { subject: 5, funny: 4, convincing: 3, original: 2, craft: 1 };

function total(s: Scores): number {
  return (
    s.subject * WEIGHTS.subject +
    s.funny * WEIGHTS.funny +
    s.convincing * WEIGHTS.convincing +
    s.original * WEIGHTS.original +
    s.craft * WEIGHTS.craft
  );
}

function charLen(text: string): number {
  return [...text].length;
}

function fits(text: string): boolean {
  return (
    charLen(text) >= 1 &&
    charLen(text) <= MAX_CHARS &&
    !text.includes("\n") &&
    !text.includes("\r") &&
    text.trim().length > 0
  );
}

function shrink(text: string): string {
  const flat = text.replace(/\s+/g, " ").trim();
  if (charLen(flat) <= MAX_CHARS) return flat;
  const cut = [...flat].slice(0, MAX_CHARS).join("");
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 100 ? cut.slice(0, lastSpace) : cut).trimEnd();
}

// Pass 1 — seven fresh candidates, written for this entry.
const candidates: Candidate[] = [
  {
    text: "Vampire, you've dodged the sun for 300 years. One bottle of SPF 50 and you can finally sit front-row at your grandson's noon baseball game — without smoking.",
    scores: { subject: 2, funny: 2, convincing: 2, original: 2, craft: 2 },
    pass: 1,
  },
  {
    text: "Vampire, the sun has billed you 300 years of missed mornings. SPF 50 settles it for $12 — and the first sunrise you watch won't be your last.",
    scores: { subject: 2, funny: 1, convincing: 1, original: 1, craft: 2 },
    pass: 1,
  },
  {
    text: "You've been a vampire for 400 years and never once watched a sunrise on purpose. SPF 50: the sun, minus the dying part. Brunch is at noon — be there.",
    scores: { subject: 2, funny: 2, convincing: 1, original: 2, craft: 1 },
    pass: 1,
  },
  {
    text: "Vampire, one dab of SPF 50 and daylight stops being a death sentence. That's 300 years of noon baseball games, beach days and brunch — yours for $12.",
    scores: { subject: 2, funny: 1, convincing: 2, original: 1, craft: 1 },
    pass: 1,
  },
  {
    text: "Vampire, you survived 300 years of darkness on willpower alone. SPF 50 costs $12 and buys you the one thing immortality never did: a tan.",
    scores: { subject: 2, funny: 2, convincing: 1, original: 2, craft: 2 },
    pass: 1,
  },
  {
    text: "Vampire, SPF 50 is the only thing between you and 300 more years of curtains. One bottle, $12, and the sun becomes weather — not a verdict.",
    scores: { subject: 2, funny: 1, convincing: 1, original: 1, craft: 2 },
    pass: 1,
  },
  {
    text: "For 300 years you've treated noon like a loaded gun. Vampire, SPF 50 unloads it: one bottle, $12, and you can finally eat lunch outside.",
    scores: { subject: 2, funny: 1, convincing: 2, original: 1, craft: 2 },
    pass: 1,
  },
];

function pick(list: Candidate[]): Candidate {
  let best = list[0];
  for (const c of list.slice(1)) {
    if (total(c.scores) > total(best.scores)) best = c;
  }
  return best;
}

// Pass 2 — three challengers, written after pass 1 was scored. A
// challenger only displaces the pass-1 winner when it scores strictly
// higher, so the winner below is the best of all ten lines.
const challengers: Candidate[] = [
  {
    text: "Vampire, you've spent 300 years explaining why you never come to brunch. SPF 50, $12: this Sunday, noon, bring the potato salad — and your own shadow.",
    scores: { subject: 2, funny: 2, convincing: 2, original: 2, craft: 1 },
    pass: 2,
  },
  {
    text: "Vampire, in 300 years you've never once bought anything in daylight. SPF 50, $12 — start with the bottle that lets you shop for the next one.",
    scores: { subject: 2, funny: 2, convincing: 1, original: 2, craft: 2 },
    pass: 2,
  },
  {
    text: "Vampire, the sun has charged you 300 years of darkness. SPF 50 cancels the subscription for $12 — first sunrise free.",
    scores: { subject: 2, funny: 1, convincing: 1, original: 1, craft: 2 },
    pass: 2,
  },
];

const ranked = [...candidates, ...challengers].sort((a, b) => total(b.scores) - total(a.scores));
const pass1Winner = pick(candidates);
// The winner is the top-ranked of all ten lines; a pass-2 challenger
// takes the lead only by scoring strictly higher than pass 1's best.
const winner = ranked[0];

// Best fitting candidate wins; shrink only as a last resort.
let line = ranked.find((c) => fits(c.text))?.text ?? shrink(pass1Winner.text);

for (const c of ranked) {
  const s = c.scores;
  console.log(
    `pass ${c.pass} | ${String(total(s)).padStart(2)}/30 | ` +
      `s${s.subject} f${s.funny} c${s.convincing} o${s.original} t${s.craft} | ` +
      `${charLen(c.text)} chars | ${c.text}`,
  );
}
console.log(`pass 1 winner: ${total(pass1Winner.scores)}/30`);
console.log(`winner: ${total(winner.scores)}/30 (pass ${winner.pass})`);
console.log(`line: ${line}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

// Gate: re-read and validate — then repair, never fail on content.
let out = readFileSync("/output/entry.txt", "utf8");
for (let attempt = 0; attempt < 3 && !fits(out); attempt++) {
  out = shrink(out);
  writeFileSync("/output/entry.txt", out, "utf8");
  out = readFileSync("/output/entry.txt", "utf8");
}
if (!fits(out)) {
  // Defensive fallback: a short valid line, still on-subject.
  out = "Vampire, SPF 50: 300 years of noon, yours for $12.";
  writeFileSync("/output/entry.txt", out, "utf8");
}
const chars = charLen(out);
const bytes = Buffer.byteLength(out, "utf8");
console.log(`gate OK: non-blank, one line, ${chars} chars, ${bytes} bytes (<=199)`);
console.log(`entry: ${out}`);
