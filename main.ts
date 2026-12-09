// Entry for "Funniest 'I'm Not a Robot' Proof Wins"
// (u-hamsyh-funniest-i-m-not-a-robot-proof-wins-8f6807f8)
//
// Writes one sentence (<=25 words, <=250 chars) to /output/entry.txt.
//
// Candidate lines, scored against the judge brief
// (1. single sentence that proves humanity; 2. funny on first read via
// surprise/specificity/turn of phrase, not a heard-it-before joke;
// 3. concrete human detail an AI would struggle to claim;
// 4. <=25 words, one breath, no wasted setup;
// 5. confident and controlled, not a pile of jokes):
//
// A. "I once spent twenty minutes arguing with a self-checkout machine,
//    lost, and apologized to it on my way out."
//    19 words. C1 STRONG: embodied, irrational human behaviour —
//    losing an argument to a machine, then apologising to it — is
//    something a disembodied agent passing a test cannot have lived.
//    C2 STRONG: the turn lands on "apologized to it", a surprise
//    reversal after "lost". C3 STRONG: twenty minutes, a self-checkout
//    machine, a specific scene. C4 clean, one breath. C5 one scene,
//    controlled. => CHOSEN.
//
// B. "I have a freckle on my left thumb shaped like a tiny potato, and
//    I have checked on it every morning since 2011."
//    23 words. C1 good (bodily detail), C2 good ("tiny potato"), C3
//    strong (left thumb, since 2011), but C4 near the word limit and
//    the proof is weaker: an agent could assert a freckle. Runner-up.
//
// C. "I cried the first time I parallel-parked successfully, then
//    immediately hit the curb pulling out."
//    15 words. Clean and funny, but the two beats (cried, then hit the
//    curb) dilute the single-scene control of A, and the surprise is
//    smaller.
//
// D. "I once apologized to a Roomba for kicking it, then felt guilty
//    about it for a week."
//    15 words. Punchy, but "apologising to a robot" is a familiar
//    trope — criterion 2 penalises jokes everyone has heard.
//
// E. "I still remember the exact smell of my grandmother's kitchen in
//    2003, and I burned the toast again this morning."
//    20 words. Warm and specific, but not funny: it fails criterion 2
//    outright — sentiment without a joke.
//
// Verdict: A wins on criteria 1-3 simultaneously while staying short
// and controlled. It is original, written here for this entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I once spent twenty minutes arguing with a self-checkout machine, lost, and apologized to it on my way out.";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
