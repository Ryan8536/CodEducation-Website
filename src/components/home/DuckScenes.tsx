import type { ReactNode } from "react";
import Duck from "@/components/Duck";

type Rect = [x: number, y: number, w: number, h: number, fill: string];

const NAVY = "#0b1623";
const WALL = "#1b3048";
const INK = "#f4efe6";
const AMBER = "#f4b65c";
const STONE = "#8b939d";

const px = (rects: Rect[]) =>
  rects.map(([x, y, width, height, fill], i) => (
    <rect key={i} x={x} y={y} width={width} height={height} fill={fill} />
  ));

const dots = (points: [number, number][], fill: string): Rect[] =>
  points.map(([x, y]) => [x, y, 2, 2, fill]);

const FLIP = "translate(64 0) scale(-1 1)";

function Scene({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 64 48" className="block w-full" shapeRendering="crispEdges" aria-hidden>
      {children}
    </svg>
  );
}

/** Stand-ins for the photo wall until there are real photos. */
export const scenes: { caption: string; art: ReactNode }[] = [
  {
    caption: "An event",
    art: (
      <Scene>
        {px([
          [0, 0, 64, 48, WALL],
          [0, 39, 64, 9, NAVY],
          [12, 4, 40, 20, INK],
          [16, 8, 12, 2, NAVY],
          [20, 12, 20, 2, STONE],
          [20, 16, 14, 2, AMBER],
        ])}
        {[2, 23, 44].map((x) => (
          <Duck key={x} laptop={false} x={x} y={28} width={17} height={16} />
        ))}
      </Scene>
    ),
  },
  {
    caption: "Two people, one bug",
    art: (
      <Scene>
        {px([
          [0, 0, 64, 48, WALL],
          [0, 42, 64, 6, NAVY],
          [31, 6, 2, 8, INK],
          [31, 16, 2, 2, INK],
        ])}
        <Duck laptop={false} x={3} y={20} width={25.5} height={24} />
        <g transform={FLIP}>
          <Duck laptop={false} x={3} y={20} width={25.5} height={24} />
        </g>
      </Scene>
    ),
  },
  {
    caption: "At the whiteboard",
    art: (
      <Scene>
        {px([
          [0, 0, 64, 48, WALL],
          [0, 42, 64, 6, NAVY],
          [4, 5, 36, 25, INK],
          [4, 30, 36, 1, STONE],
          ...dots([[13, 12], [11, 14], [9, 16], [11, 18], [13, 20]], NAVY),
          [18, 19, 2, 3, NAVY],
          [20, 15, 2, 4, NAVY],
          [22, 12, 2, 3, NAVY],
          ...dots([[27, 12], [29, 14], [31, 16], [29, 18], [27, 20]], NAVY),
        ])}
        <g transform={FLIP}>
          <Duck laptop={false} x={1} y={20} width={25.5} height={24} />
        </g>
      </Scene>
    ),
  },
  {
    caption: "Westcott Fountain",
    art: (
      <Scene>
        {px([
          [0, 0, 64, 48, WALL],
          [0, 40, 64, 8, NAVY],
          // jets and falling water
          [31, 4, 2, 8, INK],
          [28, 7, 2, 2, INK],
          [34, 7, 2, 2, INK],
          [26, 14, 1, 8, INK],
          [37, 14, 1, 8, INK],
          [20, 24, 1, 12, INK],
          [43, 24, 1, 12, INK],
          // stone
          [26, 12, 12, 2, STONE],
          [30, 14, 4, 22, STONE],
          [20, 22, 24, 2, STONE],
          [24, 24, 16, 2, STONE],
        ])}
        <Duck laptop={false} x={42} y={21} width={17} height={16} />
        {px([
          [4, 34, 56, 2, INK],
          [4, 36, 56, 2, STONE],
          [7, 38, 50, 6, STONE],
        ])}
      </Scene>
    ),
  },
];
