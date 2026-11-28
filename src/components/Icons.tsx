import type { IconName } from '../data/site';

const ring = (cx: number, cy: number, r: number) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;
function cogPath() {
  const R0 = 18, R1 = 25, out: string[] = [];
  const p = (r: number, d: number) => `${(32 + r * Math.cos((d * Math.PI) / 180)).toFixed(2)} ${(32 + r * Math.sin((d * Math.PI) / 180)).toFixed(2)}`;
  for (let k = 0; k < 8; k++) { const a = k * 45; out.push(`${k ? 'L' : 'M'}${p(R0, a - 13)} L${p(R1, a - 8)} L${p(R1, a + 8)} L${p(R0, a + 13)}`); }
  return out.join(' ') + ' Z';
}
function pill(x1: number, y1: number, x2: number, y2: number, r: number) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), nx = (-dy / L) * r, ny = (dx / L) * r, f = (n: number) => n.toFixed(2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`;
}

// Line icons on a 64 grid; each pictures what it labels.
const P: Record<IconName, string[]> = {
  aging: ['M18 8 H46', 'M18 56 H46', 'M20 8 C20 24 32 28 32 32 C32 36 20 40 20 56', 'M44 8 C44 24 32 28 32 32 C32 36 44 40 44 56', 'M26 50 H38'],
  disconnected: ['M4 22 H24 V42 H4 Z', 'M40 22 H60 V42 H40 Z', 'M27 32 H30', 'M34 32 H37', 'M29 26 L35 38'],
  manual: ['M14 12 H50 V58 H14 Z', 'M25 6 H39 V16 H25 Z', 'M21 28 H25', 'M31 28 H43', 'M21 38 H25', 'M31 38 H43', 'M21 48 H25', 'M31 48 H39'],
  risk: ['M32 5 L55 14 V32 C55 45 45 53 32 59 C19 53 9 45 9 32 V14 Z', 'M32 22 V36', 'M32 44 V45'],
  factory: ['M6 56 V32 L20 40 V32 L34 40 V32 L48 40 V10 H58 V56 Z', 'M14 48 H18', 'M28 48 H32', 'M42 48 H46', 'M50 20 H54'],
  truck: ['M4 16 H38 V44 H4 Z', 'M38 26 H50 L60 36 V44 H38', ring(16, 48, 5), ring(48, 48, 5)],
  hardhat: ['M10 40 C10 24 20 16 32 16 C44 16 54 24 54 40 Z', 'M5 40 H59 V47 H5 Z', 'M28 16 V30 H36 V16'],
  code: ['M22 18 L8 32 L22 46', 'M42 18 L56 32 L42 46', 'M36 12 L28 52'],
  orgchart: ['M24 6 H40 V18 H24 Z', 'M4 42 H22 V56 H4 Z', 'M42 42 H60 V56 H42 Z', 'M32 18 V30', 'M13 42 V30 H51 V42'],
  cube: ['M32 5 L57 18 V44 L32 59 L7 44 V18 Z', 'M7 18 L32 32 L57 18', 'M32 32 V59'],
  refresh: ['M52 30 A20 20 0 1 0 48 44', 'M54 10 V30 H34'],
  link: [pill(12, 52, 30, 34, 8), pill(34, 30, 52, 12, 8), 'M26 38 L38 26'],
  cog: [cogPath(), ring(32, 32, 7)],
  chip: ['M18 18 H46 V46 H18 Z', 'M27 27 H37 V37 H27 Z', 'M26 8 V18', 'M38 8 V18', 'M26 46 V56', 'M38 46 V56', 'M8 26 H18', 'M8 38 H18', 'M46 26 H56', 'M46 38 H56'],
  trend: ['M6 54 H58', 'M10 44 L24 30 L34 38 L54 16', 'M42 16 H54 V28'],
  layers: ['M32 8 L56 22 L32 36 L8 22 Z', 'M8 32 L32 46 L56 32', 'M8 42 L32 56 L56 42'],
  kanban: ['M8 10 H56 V54 H8 Z', 'M24 10 V54', 'M40 10 V54', 'M12 18 H20', 'M12 26 H20', 'M28 18 H36', 'M44 18 H52', 'M44 26 H52', 'M44 34 H52'],
  qa: [ring(28, 28, 19), 'M42 42 L58 58', 'M19 28 L26 35 L38 21'],
  chat: ['M6 10 H58 V42 H32 L19 55 V42 H6 Z', 'M20 26 H20.01', 'M32 26 H32.01', 'M44 26 H44.01'],
  compass: [ring(32, 32, 25), 'M44 20 L37 37 L20 44 L27 27 Z'],
  funnel: ['M5 9 H59 L39 31 V55 L25 47 V31 Z'],
  team: [ring(32, 19, 8), 'M16 56 C16 43 23 36 32 36 C41 36 48 43 48 56 Z', ring(12, 27, 5), 'M2 50 C2 42 6 37 12 37', ring(52, 27, 5), 'M62 50 C62 42 58 37 52 37'],
  database: ['M10 14 C10 8 54 8 54 14 V50 C54 56 10 56 10 50 Z', 'M10 14 C10 20 54 20 54 14', 'M10 32 C10 38 54 38 54 32'],
  mail: ['M6 14 H58 V50 H6 Z', 'M6 14 L32 36 L58 14'],
  calendar: ['M8 12 H56 V56 H8 Z', 'M8 24 H56', 'M20 6 V16', 'M44 6 V16', 'M20 34 H24', 'M30 34 H34', 'M40 34 H44', 'M20 44 H24', 'M30 44 H34'],
};

export default function Ico({ name, sw = 2.2 }: { name: IconName; sw?: number }) {
  return (
    <svg className="ico" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth={sw} strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      {P[name].map((d, i) => <path key={i} d={d} />)}
    </svg>
  );
}

export const Arrow = () => (
  <svg className="arrow" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
