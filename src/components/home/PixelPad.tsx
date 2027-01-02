"use client";

import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { FILL, GRID } from "@/components/Duck";

const COLS = 17;
const ROWS = GRID.length;
const KEYS = ".YSO"; // the eye is a gap that shows the background
const COLORS = [
  { name: "Empty", fill: "transparent" },
  { name: "Yellow", fill: FILL.Y },
  { name: "Brown", fill: FILL.S },
  { name: "Orange", fill: FILL.O },
  { name: "Cream", fill: "#f4efe6" },
];

// The same grid the duck on this page is drawn from, minus the laptop.
const DUCK = GRID.flatMap((row) => [...row.slice(0, COLS)].map((c) => Math.max(0, KEYS.indexOf(c))));

export default function PixelPad() {
  const [cells, setCells] = useState(DUCK);
  const [color, setColor] = useState(3);
  const [cursor, setCursor] = useState<number | null>(null);
  const last = useRef<{ x: number; y: number } | null>(null);

  const paint = (indexes: number[]) => {
    setCells((prev) => {
      const next = [...prev];
      for (const i of indexes) next[i] = color;
      return next;
    });
    setCursor(indexes[indexes.length - 1]);
  };

  const at = (e: PointerEvent<HTMLDivElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const clamp = (n: number, max: number) => Math.min(max - 1, Math.max(0, Math.floor(n)));
    return {
      x: clamp(((e.clientX - box.left) / box.width) * COLS, COLS),
      y: clamp(((e.clientY - box.top) / box.height) * ROWS, ROWS),
    };
  };

  const down = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const p = at(e);
    last.current = p;
    paint([p.y * COLS + p.x]);
  };

  const move = (e: PointerEvent<HTMLDivElement>) => {
    const from = last.current;
    if (!from) return;
    const to = at(e);
    // Fill the cells between two events so quick strokes have no gaps.
    const n = Math.max(Math.abs(to.x - from.x), Math.abs(to.y - from.y));
    if (n === 0) return;
    paint(
      Array.from({ length: n }, (_, i) => {
        const t = (i + 1) / n;
        const x = Math.round(from.x + (to.x - from.x) * t);
        const y = Math.round(from.y + (to.y - from.y) * t);
        return y * COLS + x;
      }),
    );
    last.current = to;
  };

  const up = () => {
    last.current = null;
  };

  const key = (e: KeyboardEvent) => {
    const i = cursor ?? 0;
    const x = i % COLS;
    const y = Math.floor(i / COLS);
    if (e.key === " " || e.key === "Enter") paint([i]);
    else if (e.key === "ArrowLeft") setCursor(x > 0 ? i - 1 : i);
    else if (e.key === "ArrowRight") setCursor(x < COLS - 1 ? i + 1 : i);
    else if (e.key === "ArrowUp") setCursor(y > 0 ? i - COLS : i);
    else if (e.key === "ArrowDown") setCursor(y < ROWS - 1 ? i + COLS : i);
    else return;
    e.preventDefault();
  };

  return (
    <section id="paint" className="py-[clamp(88px,11vw,160px)]">
      <div className="wrap">
        <div className="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[7fr_5fr]">
          <h2 className="heading text-[clamp(44px,6.4vw,92px)]">Our duck is {COLS * ROWS} numbers.</h2>
          <p className="max-w-[42ch] text-[18px] leading-[1.55]">
            Each number is a color. Paint on the grid and watch the list change. That&rsquo;s how a
            computer stores a picture.
          </p>
        </div>

        <div className="mt-14 grid border border-ink/25 lg:grid-cols-2">
          <div className="border-b border-ink/25 p-5 sm:p-8 lg:border-r lg:border-b-0">
            <div
              role="application"
              tabIndex={0}
              aria-label="Pixel grid. Move with the arrow keys and press space to paint."
              onPointerDown={down}
              onPointerMove={move}
              onPointerUp={up}
              onPointerCancel={up}
              onKeyDown={key}
              className="grid cursor-crosshair touch-none border-t border-l border-ink/12 select-none"
              style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
            >
              {cells.map((c, i) => (
                <span
                  key={i}
                  className={`aspect-square border-r border-b border-ink/12 ${i === cursor ? "outline-2 -outline-offset-2 outline-ink" : ""}`}
                  style={{ backgroundColor: COLORS[c].fill }}
                />
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
              <div role="radiogroup" aria-label="Paint color" className="flex gap-2">
                {COLORS.map(({ name, fill }, i) => (
                  <button
                    key={name}
                    type="button"
                    role="radio"
                    aria-checked={color === i}
                    aria-label={`${i}, ${name}`}
                    onClick={() => setColor(i)}
                    className={`grid size-11 cursor-pointer place-items-center border font-mono text-[14px] ${i === 0 ? "text-ink" : "text-surface"} ${color === i ? "border-ink outline-2 outline-offset-2 outline-ink" : "border-ink/30"}`}
                    style={{ backgroundColor: fill }}
                  >
                    {i}
                  </button>
                ))}
              </div>
              <div className="flex gap-6 text-[16px]">
                <button
                  type="button"
                  onClick={() => setCells(DUCK.map(() => 0))}
                  className="link-wipe cursor-pointer py-2"
                >
                  Clear
                </button>
                <button
                  type="button"
                  onClick={() => setCells(DUCK)}
                  className="link-wipe cursor-pointer py-2"
                >
                  Bring back the duck
                </button>
              </div>
            </div>
          </div>

          <div
            aria-hidden
            className="flex flex-col justify-center overflow-hidden p-5 font-mono text-[clamp(9px,2.5vw,15px)] leading-[1.6] text-ink/60 sm:p-8 lg:text-[clamp(13px,1.45vw,20px)]"
          >
            <p>
              <span className="text-ink">picture</span> = [
            </p>
            {Array.from({ length: ROWS }, (_, y) => (
              <p key={y} className="whitespace-pre">
                {"  ["}
                {cells.slice(y * COLS, (y + 1) * COLS).map((c, x) => (
                  <span key={x}>
                    <span
                      className={
                        y * COLS + x === cursor ? "bg-ink text-surface" : c > 0 ? "text-accent" : ""
                      }
                    >
                      {c}
                    </span>
                    {x < COLS - 1 && ","}
                  </span>
                ))}
                {"],"}
              </p>
            ))}
            <p>]</p>
          </div>
        </div>
      </div>
    </section>
  );
}
