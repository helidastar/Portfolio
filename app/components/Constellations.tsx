/* Static constellation network drawn across the viewport, behind the page.
   Coordinates are on a 100x100 grid stretched to fill the screen. */

type Cluster = { nodes: [number, number][]; links: [number, number][] };

const clusters: Cluster[] = [
  {
    // upper left
    nodes: [
      [6, 12],
      [14, 7],
      [21, 16],
      [12, 23],
      [27, 9],
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [1, 4],
    ],
  },
  {
    // upper right
    nodes: [
      [72, 8],
      [80, 15],
      [90, 10],
      [86, 24],
      [95, 28],
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [1, 3],
    ],
  },
  {
    // mid left
    nodes: [
      [4, 46],
      [13, 52],
      [9, 62],
      [20, 60],
    ],
    links: [
      [0, 1],
      [1, 2],
      [1, 3],
      [2, 3],
    ],
  },
  {
    // mid right
    nodes: [
      [78, 46],
      [88, 41],
      [93, 52],
      [83, 57],
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
    ],
  },
  {
    // lower band
    nodes: [
      [16, 84],
      [28, 78],
      [38, 88],
      [52, 82],
      [64, 90],
      [76, 80],
      [88, 87],
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 4],
      [4, 5],
      [5, 6],
    ],
  },
  {
    // center accent
    nodes: [
      [44, 34],
      [55, 30],
      [60, 40],
      [49, 44],
    ],
    links: [
      [0, 1],
      [1, 2],
      [2, 3],
      [3, 0],
      [0, 2],
    ],
  },
];

export default function Constellations() {
  return (
    <svg
      className="constellations"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {clusters.map((c, ci) => (
        <g key={ci}>
          {c.links.map(([a, b], li) => (
            <line
              key={li}
              x1={c.nodes[a][0]}
              y1={c.nodes[a][1]}
              x2={c.nodes[b][0]}
              y2={c.nodes[b][1]}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {c.nodes.map(([x, y], ni) => (
            <circle
              key={ni}
              cx={x}
              cy={y}
              r={0.35}
              style={{ animationDelay: `${(ci * 3 + ni) * 0.4}s` }}
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
