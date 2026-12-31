"use client";

import { useState } from "react";
import Duck from "@/components/Duck";

const code = [
  "def average(scores):",
  "    total = 0",
  "    for s in scores:",
  "        total = s",
  "    return total / len(scores)",
];
const BUG = 3;
const FIXED = "        total += s";

// What you say to the duck at each step; `line` is the line being explained.
const steps: { line: number | null; say: string }[] = [
  { line: null, say: "The average of 90, 80 and 100 should be 90. I'm getting 33.3." },
  { line: 0, say: "So this takes a list of scores." },
  { line: 1, say: "I start the total at zero." },
  { line: 2, say: "Then I go through the scores one at a time." },
  { line: 3, say: "And I set the total to the score. Wait. I'm replacing it, not adding to it." },
  { line: 3, say: "It needs to be +=. Thanks, duck." },
];

export default function DuckDebug() {
  const [step, setStep] = useState(0);
  const last = steps.length - 1;
  const fixed = step === last;
  const { line, say } = steps[step];

  return (
    <section id="duck" className="bg-accent text-surface">
      <div className="wrap grid gap-x-16 gap-y-14 py-[clamp(72px,9vw,130px)] lg:grid-cols-[5fr_7fr] lg:items-center">
        <div>
          <h2 className="heading text-[clamp(44px,6.4vw,92px)]">Stuck? Tell the duck.</h2>
          <p className="mt-7 max-w-[42ch] text-[18px] leading-[1.55]">
            Programmers explain broken code to a rubber duck, one line at a time. Saying it out
            loud is usually how you find the bug. Ours comes with a laptop.
          </p>
          <button
            type="button"
            onClick={() => setStep(fixed ? 0 : step + 1)}
            className="mt-9 h-14 min-w-[230px] cursor-pointer bg-surface px-8 text-[17px] font-medium text-ink transition-colors hover:bg-ink hover:text-surface"
          >
            {fixed ? "Start over" : step === 0 ? "Explain the code" : step === BUG + 1 ? "Fix it" : "Next line"}
          </button>
        </div>

        <div className="min-w-0 bg-surface text-ink">
          <div className="flex justify-between border-b border-ink/12 px-5 py-4 font-mono text-[13px] text-ink/70 sm:px-8">
            <span className="hidden sm:block">average.py</span>
            <span>
              average([90, 80, 100]) ={" "}
              <span className={fixed ? "text-accent" : "text-ink"}>{fixed ? "90.0" : "33.3"}</span>
            </span>
          </div>
          <ol className="overflow-x-auto py-6 font-mono text-[clamp(13px,1.35vw,18px)] leading-[2.1]">
            {code.map((text, i) => (
              <li
                key={i}
                className={`px-5 whitespace-pre transition-colors duration-300 sm:px-8 ${
                  line === i ? "bg-ink text-surface" : line === null || fixed ? "" : "text-ink/60"
                }`}
              >
                {fixed && i === BUG ? FIXED : text}
              </li>
            ))}
          </ol>
          <div className="flex items-end gap-6 border-t border-ink/12 px-5 pt-7 sm:gap-10 sm:px-8">
            <span key={fixed ? "hop" : "sit"} className={`block shrink-0 ${fixed ? "duck-hop" : ""}`}>
              <Duck laptop={false} className="block w-[104px] sm:w-[150px]" />
            </span>
            <p
              key={step}
              aria-live="polite"
              className="enter min-h-[128px] flex-1 self-start text-[18px] leading-[1.4] sm:text-[23px]"
            >
              {say}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
