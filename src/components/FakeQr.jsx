import { useMemo } from 'react';

/** Simulierter QR-Code, kodiert nichts. */
export function FakeQr({ seed = 1, size = 190 }) {
  const n = 25;
  const cells = useMemo(() => {
    let x = seed * 9301 + 49297;
    const rnd = () => { x = (x * 9301 + 49297) % 233280; return x / 233280; };
    const out = [];
    const inBox = (r, c, r0, c0) => r >= r0 && r < r0 + 7 && c >= c0 && c < c0 + 7;
    for (let r = 0; r < n; r += 1) {
      for (let c = 0; c < n; c += 1) {
        if (inBox(r, c, 0, 0) || inBox(r, c, 0, n - 7) || inBox(r, c, n - 7, 0)) continue;
        if (rnd() > 0.52) out.push([r, c]);
      }
    }
    return out;
  }, [seed]);
  const box = (r0, c0) => (
    <g key={`${r0}-${c0}`}>
      <rect x={c0} y={r0} width="7" height="7" fill="#323232" />
      <rect x={c0 + 1} y={r0 + 1} width="5" height="5" fill="#fff" />
      <rect x={c0 + 2} y={r0 + 2} width="3" height="3" fill="#323232" />
    </g>
  );
  return (
    <svg width={size} height={size} viewBox={`-2 -2 ${n + 4} ${n + 4}`} role="img" aria-label="Simulierter QR-Code, kodiert nichts">
      <rect x="-2" y="-2" width={n + 4} height={n + 4} fill="#fff" />
      {cells.map(([r, c]) => <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#323232" />)}
      {box(0, 0)}
      {box(0, n - 7)}
      {box(n - 7, 0)}
    </svg>
  );
}
