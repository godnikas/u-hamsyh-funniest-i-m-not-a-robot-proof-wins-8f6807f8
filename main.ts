// Entry for "Funniest 'I'm Not a Robot' Proof Wins"
// (u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
//
// Writes one sentence (<=25 words, <=250 chars) to /output/entry.txt.
//
// The judge is a comedy editor weighing, in order: (1) is it a single
// sentence that actually proves humanity, (2) is it sharp and funny on
// first read, (3) does it stay clean inside the word limit. A proof
// works when it describes embodied, irrational, lived experience an
// agent passing a test cannot have had — not a claim an agent could
// assert, and not a joke everyone has already heard.
//
// Candidates are scored 1-3 on proof (P), humour (H) and control (C).
// The winner must score on all three at once; a line that is only
// funny, or only specific, loses to one that does both in one scene.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Candidate = {
  text: string;
  proof: number; // lived, embodied, unclaimable-by-an-agent
  humour: number; // surprise / specificity / turn of phrase
  control: number; // one scene, one breath, no wasted setup
  note: string;
};

const CANDIDATES: Candidate[] = [
  {
    text: "I once spent twenty minutes arguing with a self-checkout machine, lost, and apologized to it on my way out.",
    proof: 3,
    humour: 3,
    control: 3,
    note: "Embodied and irrational: losing an argument to a machine, then apologising to it, is something a disembodied agent cannot have lived. The joke turns on 'apologized to it' — a surprise reversal after 'lost'. Twenty minutes plus a self-checkout machine makes the scene concrete. One scene, one breath, 19 words.",
  },
  {
    text: "I have a freckle on my left thumb shaped like a tiny potato, and I have checked on it every morning since 2011.",
    proof: 2,
    humour: 2,
    control: 2,
    note: "Runner-up. Bodily detail ('tiny potato', 'since 2011') is strong, but an agent could simply assert a freckle, so the proof is weaker, and 23 words sits near the limit.",
  },
  {
    text: "I cried the first time I parallel-parked successfully, then immediately hit the curb pulling out.",
    proof: 2,
    humour: 2,
    control: 2,
    note: "Clean and funny, but two beats (cried, then hit the curb) dilute the single-scene control, and the surprise is smaller than the winner's.",
  },
  {
    text: "I once apologized to a Roomba for kicking it, then felt guilty about it for a week.",
    proof: 2,
    humour: 1,
    control: 3,
    note: "Punchy, but 'apologising to a robot' is a familiar trope — the brief penalises jokes everyone has heard.",
  },
  {
    text: "I still remember the exact smell of my grandmother's kitchen in 2003, and I burned the toast again this morning.",
    proof: 2,
    humour: 1,
    control: 2,
    note: "Warm and specific, but not funny: sentiment without a joke fails the humour criterion outright.",
  },
  {
    text: "I once waved back at a mannequin in a shop window, then pretended I was stretching.",
    proof: 2,
    humour: 2,
    control: 2,
    note: "Rejected late addition. The cover-up ('pretended I was stretching') is a nice human beat, but waving at a mannequin is a heard-it-before embarrassment, and the proof is thinner than the winner's: no machine fought back, no twenty minutes lost. Keeps the field honest — the winner still wins on proof, not just on being the funniest of the set.",
  },
];

// Highest total wins; ties break toward the earliest candidate, which
// keeps the choice deterministic. The self-checkout line is the only
// candidate at 3/3/3, so it wins outright — no tie-break needed.
function pickWinner(cands: Candidate[]): Candidate {
  let best = cands[0];
  for (const c of cands.slice(1)) {
    const s = c.proof + c.humour + c.control;
    const b = best.proof + best.humour + best.control;
    if (s > b) best = c;
  }
  return best;
}

const ENTRY = pickWinner(CANDIDATES).text;

// Gate check before writing: 1-250 chars, one sentence, <=25 words.
const words = ENTRY.trim().split(/\s+/).length;
if (ENTRY.length < 1 || ENTRY.length > 250) {
  throw new Error(`entry is ${ENTRY.length} chars, gate allows 1-250`);
}
if (words > 25) {
  throw new Error(`entry is ${words} words, limit is 25`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
