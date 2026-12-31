const COLS = 48;
const ROWS = 5;

// Small integer hash, so server and client agree on the pattern.
const noise = (x: number, y: number) => {
  let h = Math.imul(x + 1, 374761393) ^ Math.imul(y + 1, 668265263);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 2 ** 32;
};

/** Dissolves between the dark surface and a light section, pixel by pixel. */
export default function PixelEdge({
  flip = false,
  fill = "fill-accent",
}: {
  flip?: boolean;
  fill?: string;
}) {
  const cells = [];
  for (let y = 0; y < ROWS; y++) {
    for (let x = 0; x < COLS; x++) {
      const n = noise(x, y);
      if (n > (y + 1) / (ROWS + 0.5)) continue;
      const row = flip ? ROWS - 1 - y : y;
      const order = ROWS - 1 - y; // the row touching the light section fills first
      cells.push(
        <rect
          key={`${x}-${y}`}
          x={x}
          y={row}
          width={1.06}
          height={1.06}
          style={{ "--s": `${(8 + order * 5 + n * 10).toFixed(1)}%` } as React.CSSProperties}
        />,
      );
    }
  }
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${COLS} ${ROWS}`}
      preserveAspectRatio="xMidYMid slice"
      className={`pixel-edge -my-px block h-[max(72px,10.42vw)] w-full ${fill}`}
      shapeRendering="crispEdges"
    >
      {cells}
    </svg>
  );
}
