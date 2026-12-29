// Line drawing of a suspension bridge, used behind the home page hero.
const DECK = 170;

function cable(x0, y0, x1, y1, sag, n = 60) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const u = i / n;
    return [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + 4 * sag * u * (1 - u)];
  });
}

const SPANS = [cable(-60, 162, 420, 62, 24), cable(420, 62, 1160, 62, 96), cable(1160, 62, 1660, 160, 24)];
const path = (pts) => `M${pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' L')}`;

export default function Bridge({ className = '' }) {
  return (
    <svg viewBox="0 0 1600 230" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={className}>
      <g fill="none" stroke="#F3C9A0">
        {SPANS.map((pts, i) => (
          <g key={i}>
            <path d={path(pts)} strokeWidth="2.5" />
            <g strokeWidth="1" opacity="0.4">
              {pts
                .filter((_, j) => j % 2 === 1)
                .map(([x, y]) => (
                  <line key={x} x1={x} x2={x} y1={y} y2={DECK} />
                ))}
            </g>
          </g>
        ))}
        <line x1="0" x2="1600" y1={DECK} y2={DECK} strokeWidth="5" />
        {[420, 1160].map((x) => (
          <g key={x} strokeWidth="4">
            <path d={`M${x - 8},54 L${x - 12},230 M${x + 8},54 L${x + 12},230`} />
            <path d={`M${x - 9},70 H${x + 9} M${x - 10},108 H${x + 10}`} strokeWidth="3" />
          </g>
        ))}
      </g>
    </svg>
  );
}
