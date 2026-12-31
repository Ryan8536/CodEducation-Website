import Link from "next/link";
import type { CSSProperties } from "react";
import { joinHref } from "@/lib/site";
import CodeCard, { type Line } from "./CodeCard";
import Draggable from "./Draggable";
import HeroDuck from "./HeroDuck";

// One small program, four languages.
const cards: { file: string; lines: Line[]; className: string; rotate: number; fromX: number }[] = [
  {
    file: "hello.js",
    lines: [
      [["const ", "dim"], ["school = "], ['"FSU"', "accent"], [";"]],
      [["console.log("], ["`hello, ${school}`", "accent"], [");"]],
    ],
    className: "top-[31%] -left-6 w-[276px]",
    rotate: -4,
    fromX: 380,
  },
  {
    file: "hello.py",
    lines: [
      [["school = "], ['"FSU"', "accent"]],
      [["print("], ['f"hello, {school}"', "accent"], [")"]],
    ],
    className: "top-[15%] right-0 w-[262px]",
    rotate: 4,
    fromX: -380,
  },
  {
    file: "hello.cpp",
    lines: [
      [["#include ", "dim"], ["<iostream>"]],
      [["int ", "dim"], ["main() {"]],
      [["  std::cout << "], ['"hello, FSU\\n"', "accent"], [";"]],
      [["}"]],
    ],
    className: "bottom-[11%] left-[3%] w-[308px]",
    rotate: 2.5,
    fromX: 320,
  },
  {
    file: "terminal",
    lines: [
      [["$ ", "dim"], ["python hello.py"]],
      [["hello, FSU", "accent"]],
      [["$ ", "dim"], ["g++ hello.cpp && ./a.out"]],
      [["hello, FSU", "accent"]],
    ],
    className: "right-[3%] bottom-[14%] w-[268px]",
    rotate: -2.5,
    fromX: -320,
  },
];

const delay = (d: number) => ({ "--d": `${d}s` }) as CSSProperties;

export default function Hero() {
  return (
    <section className="overflow-hidden border-b border-ink/12">
      <div className="wrap relative flex min-h-[min(860px,calc(100svh-72px))] flex-col items-center">
        <div aria-hidden className="absolute inset-x-12 inset-y-0 hidden min-[1240px]:block">
          {cards.map((card, i) => (
            <Draggable key={card.file} className={`absolute ${card.className}`}>
              <div
                className="deal"
                style={
                  {
                    transform: `rotate(${card.rotate}deg)`,
                    "--from-x": `${card.fromX}px`,
                    "--d": `${0.45 + i * 0.09}s`,
                  } as CSSProperties
                }
              >
                <CodeCard file={card.file} lines={card.lines} />
              </div>
            </Draggable>
          ))}
        </div>

        <div className="pointer-events-none relative flex flex-col items-center pt-[clamp(56px,9svh,96px)] text-center *:pointer-events-auto">
          <h1 className="heading text-[clamp(46px,11vw,92px)] min-[1240px]:text-[clamp(92px,7.6vw,106px)]">
            <span className="line-mask">
              <span>Learn to code</span>
            </span>
            <span className="line-mask">
              <span style={delay(0.09)}>at Florida State.</span>
            </span>
          </h1>
          <p
            className="enter mt-7 max-w-[33ch] text-[18px] leading-[1.5] text-ink/80 sm:text-[20px]"
            style={delay(0.35)}
          >
            A student-led club that runs events all semester and builds projects together.
          </p>
          <div
            className="enter mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-5"
            style={delay(0.45)}
          >
            <Link
              href={joinHref}
              className="flex h-14 items-center bg-accent px-8 text-[17px] font-medium text-surface transition-colors hover:bg-ink"
            >
              Join GroupMe
            </Link>
            <Link href="/#events" className="link-wipe py-1 text-[17px]">
              See how events work
            </Link>
          </div>
        </div>

        <div className="enter relative mt-auto pt-14" style={delay(0.6)}>
          <HeroDuck />
        </div>
      </div>
    </section>
  );
}
