import type { SVGProps } from "react";

// The club's logo duck, redrawn on a pixel grid.
// Y body, S wing, K eye, O beak and feet, L laptop.
export const GRID = [
  "......YYYYY.............",
  ".....YYYYYYY............",
  "....YYYYYYYYY...........",
  "....YYYYYYKYY...........",
  "....YYYYYYYYOOO.........",
  "....YYYYYYYYOOOO........",
  ".....YYYYYYYOO..........",
  "......YYYYY............L",
  "Y....YYYYYYY..........LL",
  "YY..YYYYYYYYY.........LL",
  "YYYYYYYSSSYYYY.......LL.",
  "YYYYYYSSSSSSSYYY.....LL.",
  ".YYYYYYSSSSSSSYYY...LL..",
  ".YYYYYYYYYYYYY......LL..",
  "..YYYYYYYYYYY.LLLLLLL...",
  "...YYOOYYOOY..LLLLLLL...",
];

export const FILL: Record<string, string> = {
  Y: "#f4b65c",
  S: "#d9913a",
  O: "#e0702a",
  K: "#0b1623",
  L: "#8b939d",
};

export default function Duck({ laptop = true, ...svg }: { laptop?: boolean } & SVGProps<SVGSVGElement>) {
  const rects = GRID.flatMap((row, y) =>
    [...row.matchAll(/([YSOKL])\1*/g)].map((m) => ({ c: m[1], x: m.index, y, w: m[0].length })),
  ).filter((r) => laptop || r.c !== "L");

  return (
    <svg
      viewBox={`0 0 ${laptop ? 24 : 17} ${GRID.length}`}
      {...svg}
      shapeRendering="crispEdges"
      aria-hidden
    >
      {rects.map(({ c, x, y, w }) => (
        <g key={`${x}-${y}`}>
          {c === "K" && <rect x={x} y={y} width={w} height={1.15} fill={FILL.S} />}
          <rect
            x={x}
            y={y}
            width={w}
            height={y === GRID.length - 1 ? 1 : 1.15}
            fill={FILL[c]}
            className={c === "K" ? "duck-eye" : undefined}
          />
        </g>
      ))}
    </svg>
  );
}
