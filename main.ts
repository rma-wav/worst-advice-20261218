// One Line: The Worst Advice You Ever Actually Followed
// A deterministic program/v1 entry: it writes exactly one line, at most
// 140 characters, naming the worst advice actually followed and what
// it cost, to the harness output file.
//
// Selection notes (this build session):
//   24 candidates were drafted across five families, then scored on
//   five axes (punch, specificity, surprise, cost clarity, first-read
//   clarity; 0-5 each, 25 max). Scores are in brackets.
//
//   Family A, money and investing:
//     A1 "Buy the dip" seven times, $3,200, own the falling staircase [23]
//     A2 Uncle's "diamond hands", $4,000 down to $11, framed screenshot [22]
//     A3 "Never rent, buy ASAP", $18k closing, landlord is now a bank [19]
//     A4 "Invest in yourself", $2,400 course, skills still buffering [18]
//     A5 "Say yes to everything", timeshare tour, minus $1,900 [17]
//   Family B, career and education:
//     B1 "Just wing the presentation", winged a promotion to the slide guy [20]
//     B2 "Work harder, not smarter", 80-hour weeks, smarter guy got parking [18]
//     B3 "Fake it till you make it", lost job, two references, LinkedIn lie [18]
//     B4 "Follow your passion", $9k of cameras filming unboxings of regret [19]
//     B5 "Always say what you think", one meeting, HR now thinks for me [19]
//   Family C, dating and social life:
//     C1 "Text her again, persistence wins", a block and a group-chat name [18]
//     C2 "Just be yourself", three dinners, $210, myself is still single [19]
//     C3 "Marry your best friend", she said no, $90 ring cannot be returned [20]
//     C4 "Get her name tattooed", $300, she regrets it for both of us [20]
//     C5 "Be spontaneous", $700 Vegas flight, slept in the airport [16]
//   Family D, health, food, and the body:
//     D1 "Trust your gut", gas-station sushi, $340 ER bill, gut on probation [21]
//     D2 "Sleep when you're dead", flu arrived, death sent a calendar invite [19]
//     D3 Grandma's "eat, you're skinny", $600 of trousers, skinny but wider [20]
//     D4 "No pain, no gain", one deadlift, $480 physio, pain kept the gain [18]
//   Family E, family and fine print:
//     E1 "Don't read it, it's standard", $4,800, now own a gym in Ohio [21]
//     E2 "Family first, lend him money", $2,000 loan, cousin changed numbers [17]
//     E3 "Kids will complete you", complete with a 4 a.m. tiny manager [16]
//     E4 "Hustle while they sleep", slept through the interview instead [18]
//     E5 "Never apologize first", three silent years, apology now vintage [16]
//
//   Pairwise tournament, top five (A1, A2, D1, E1, B1):
//     A1 vs A2: A2's framed screenshot is deadpan, but "diamond hands"
//       is insider jargon and the uncle is a stock character. A1's
//       staircase turns an abstract chart into a physical thing the
//       narrator now owns, so A1 wins on surprise and first-read.
//     A1 vs D1: D1 is vivid, but the cost is a hospital bill anyone
//       could get; A1's cost was caused by obeying the advice seven
//       separate times, which is the brief's whole point. A1 wins.
//     A1 vs E1: E1's Ohio gym is absurd-funny, yet the advice is
//       generic carelessness. A1 quotes advice people really chant.
//     A1 vs B1: B1 has no concrete cost anchor. A1 has two: seven
//       dips and $3,200. A1 takes the final.
//
//   Three compressions of A1 were tried:
//     1. "'Buy the dip,' they said, so I bought the dip seven times
//        for $3,200 in total and now I own the whole falling
//        staircase." (clear, but "in total" is dead weight)
//     2. "'Buy the dip': seven dips, $3,200, one falling staircase,
//        all mine." (shortest, but reads like a receipt, no verb
//        of following, twist arrives too early)
//     3. "'Buy the dip,' they said. I bought seven dips for $3,200;
//        now I own the whole falling staircase." (advice quoted,
//        obedience counted, cost anchored, twist saved for the
//        final clause) -- shipped, the shortest version whose
//        punchline stays intact.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "'Buy the dip,' they said. I bought seven dips for $3,200; " +
  "now I own the whole falling staircase.";

// Gate guard: the brief accepts ONE line of at most 140 characters.
// This build also holds itself to the tighter 75-110 character
// target from winner studies, so a future edit cannot silently
// bloat the line past the length where one-liners land hardest.
// Failing loudly here beats writing an entry the gate would
// score as invalid or a judge would skim past.
function assertGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 140) {
    throw new Error(`entry length ${length} is outside the 1-140 gate`);
  }
  if (length < 75 || length > 110) {
    throw new Error(`entry length ${length} is outside the 75-110 target`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
}

// Anchor check: the brief asks for the advice, the following of it,
// and what it cost, with the twist in the last clause. Each piece
// chosen during selection is verified before anything is written:
// the quoted advice up front, the counted obedience and the dollar
// cost in the middle, and the staircase twist closing the line.
// If a later rewrite drops or reorders one, this fails instead of
// quietly shipping a vaguer, weaker joke.
function assertAnchors(text: string): void {
  const anchors = [
    "'Buy the dip,' they said.",
    "seven dips",
    "$3,200",
    "now I own the whole falling staircase.",
  ];
  let cursor = -1;
  for (const anchor of anchors) {
    const at = text.indexOf(anchor);
    if (at === -1) {
      throw new Error(`entry is missing its concrete anchor: ${anchor}`);
    }
    if (at < cursor) {
      throw new Error(`entry anchor out of order: ${anchor}`);
    }
    cursor = at;
  }
  if (!text.endsWith("falling staircase.")) {
    throw new Error("the twist must stay in the last clause");
  }
}

assertGate(entry);
assertAnchors(entry);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
