"use client";

import { useState, type CSSProperties } from "react";
import Duck from "@/components/Duck";

const SKY = "#0b1623";
const HILL = "#101f31";
const WALL = "#23394f";
const TRIM = "#31495f";
const GROUND = "#16283c";
const INK = "#f4efe6";
const AMBER = "#f4b65c";

const FLOOR = 100;
const STARS = [
  [12, 30], [34, 12], [58, 40], [76, 20], [97, 34], [112, 10], [131, 26], [146, 44],
  [268, 14], [281, 38], [299, 22], [312, 46], [22, 54], [240, 8], [196, 6],
];
const WINDOWS = Array.from({ length: 12 }, (_, i) => ({
  x: 192 + (i % 4) * 16,
  y: 46 + Math.floor(i / 4) * 17,
}));
// The order windows switch on as ducks arrive.
const LIGHT_ORDER = [5, 0, 10, 3, 8, 6, 1, 11, 4, 2, 9, 7];
const ALREADY_LIT = 4;

const css = (vars: Record<string, string>) => vars as CSSProperties;

/** Ducks walking into a club event. Each duck you send switches on a light. */
export default function HubScene({ sign }: { sign: string }) {
  const [walking, setWalking] = useState<number[]>([]);
  const [sent, setSent] = useState(0);
  const [arrived, setArrived] = useState(0);
  const lit = new Set(LIGHT_ORDER.slice(0, ALREADY_LIT + arrived));
  const full = lit.size === WINDOWS.length;

  const send = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setArrived((n) => n + 1);
      return;
    }
    setWalking((ids) => [...ids, sent]);
    setSent((n) => n + 1);
  };

  const arrive = (id: number) => {
    setWalking((ids) => ids.filter((other) => other !== id));
    setArrived((n) => n + 1);
  };

  return (
    <div>
      <svg
        viewBox="0 0 320 112"
        preserveAspectRatio="xMidYMax slice"
        className="hub block h-[clamp(280px,35vw,640px)] w-full"
        shapeRendering="crispEdges"
        aria-hidden
      >
        {STARS.map(([x, y], i) => (
          <rect
            key={i}
            x={x}
            y={y}
            width={1}
            height={1}
            fill={INK}
            className="star"
            style={css({ "--d": `${(i * 0.7) % 4}s` })}
          />
        ))}

        <g className="moon">
          <path d="M102 14h8v2h2v2h2v8h-2v2h-2v2h-8v-2h-2v-2h-2v-8h2v-2h2z" fill={INK} />
          <path d="M103 18h3v3h-3zM108 23h2v2h-2z" fill="#cfc8ba" />
        </g>

        <path
          d="M0 82h14v-4h20v-5h26v5h18v4h22v-6h24v-4h40v28H0zM256 100V78h14v-5h24v5h16v-4h10v26z"
          fill={HILL}
        />
        <rect y={FLOOR - 4} width={320} height={10} fill={GROUND} />

        {/* Building, back layer: the left wall and the open doorway */}
        <rect x={150} y={38} width={110} height={FLOOR - 40} fill={WALL} />
        <rect x={146} y={34} width={118} height={4} fill={TRIM} />
        <rect x={158} y={70} width={26} height={28} fill={INK} />
        <path d="M158 98h26l-8 6h-34z" fill={INK} opacity={0.3} />

        {/* The regulars */}
        {[0, 1, 2, 3].map((i) => (
          <g
            key={i}
            className="walk"
            style={css({ "--d": `${-i * 6 - 1.5}s`, "--rest": `${18 + i * 34}px` })}
          >
            <g className="waddle" style={css({ "--d": `${-i * 0.17}s` })}>
              <Duck laptop={false} x={0} y={FLOOR - 15} width={17} height={16} />
            </g>
          </g>
        ))}

        {/* Ducks sent by the visitor */}
        {walking.map((id) => (
          <g
            key={id}
            className="drop-in"
            onAnimationEnd={(e) => e.target === e.currentTarget && arrive(id)}
          >
            <g className="waddle">
              <Duck laptop={false} x={0} y={FLOOR - 13} width={17} height={16} />
            </g>
          </g>
        ))}

        {/* Building, front layer: ducks pass behind this wall */}
        <rect x={184} y={38} width={76} height={FLOOR - 36} fill={WALL} />
        <rect x={155} y={67} width={32} height={3} fill={TRIM} />
        <rect x={184} y={70} width={3} height={FLOOR - 68} fill={TRIM} />
        {WINDOWS.map(({ x, y }, i) => (
          <g key={i}>
            <rect
              x={x}
              y={y}
              width={11}
              height={11}
              fill={lit.has(i) ? AMBER : SKY}
              className={full ? "party" : "transition-[fill] duration-300"}
              style={css({ "--d": `${(i % 5) * -0.23}s` })}
            />
            <rect x={x + 5} y={y} width={1} height={11} fill={WALL} />
          </g>
        ))}

        {/* Roof sign */}
        <path d="M162 24h2v10h-2zM222 24h2v10h-2z" fill={TRIM} />
        <rect x={152} y={12} width={82} height={14} fill={SKY} stroke={AMBER} />
        <text
          x={193}
          y={22}
          textAnchor="middle"
          fill={AMBER}
          className="sign font-pixel"
          fontSize={8}
          letterSpacing={-0.3}
        >
          {sign}
        </text>
      </svg>

      <div className="wrap mt-2 flex items-center gap-5">
        <button
          type="button"
          onClick={send}
          className="h-12 cursor-pointer bg-ink px-6 text-[16px] font-medium text-surface transition-[background-color,translate] hover:bg-accent active:translate-y-0.5"
        >
          Send a duck in
        </button>
        <p aria-live="polite" className="text-[15px] text-ink/80">
          {full ? "Full house." : arrived > 0 && `${arrived} ${arrived === 1 ? "light" : "lights"} on`}
        </p>
      </div>
    </div>
  );
}
