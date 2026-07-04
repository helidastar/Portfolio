/* Pixel-art avatar drawn as an SVG grid — a girl with glasses and
   ash-brown hair, in the site palette. Edit the GRID strings to tweak
   the face; each character is one pixel. */

const COLORS: Record<string, string> = {
  H: "#9a8574", // ash brown hair
  S: "#f7e4d5", // skin
  B: "#eacfd9", // blush cheeks
  L: "#ce8f9e", // lips
  G: "#33282a", // glasses frame + eyes
  E: "#33282a",
  W: "#fdfcfb", // lenses + sweater
};

const GRID = [
  "....HHHHHH....",
  "..HHHHHHHHHH..",
  ".HHHHHHHHHHHH.",
  ".HHHHHHHHHHHH.",
  ".HHSSSSSSSSHH.",
  ".HHSSSSSSSSHH.",
  ".HGGGGSSGGGGH.",
  ".HGWEGSSGWEGH.",
  ".HGGGGSSGGGGH.",
  ".HSBSSSSSSBSH.",
  ".HSSSSLLSSSSH.",
  ".HHSSSSSSSSHH.",
  ".HHHSSSSSSHHH.",
  ".HHH..SS..HHH.",
  "..WWWWWWWWWW..",
  ".WWWWWWWWWWWW.",
];

export default function PixelGirl({ size = 96 }: { size?: number }) {
  return (
    <svg
      viewBox={`0 0 ${GRID[0].length} ${GRID.length}`}
      width={size}
      height={(size / GRID[0].length) * GRID.length}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel-art avatar of Cha: a girl with glasses and ash-brown hair"
    >
      {GRID.flatMap((row, y) =>
        row.split("").map((ch, x) =>
          ch === "." ? null : (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width={1}
              height={1}
              fill={COLORS[ch]}
            />
          )
        )
      )}
    </svg>
  );
}
