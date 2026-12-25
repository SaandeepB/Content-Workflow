// The shadow-puppet theatre: a lit cloth behind the figures, a curtain that carries the words, and a stage with lamps.
import { random, useCurrentFrame } from "remotion";

const GILT = "#f3c86a", CREAM = "#fff0c4", MAROON = "#4a0f14";

export const Cloth: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
      <defs>
        <radialGradient id="lit" gradientUnits="userSpaceOnUse" cx="540" cy="1040" r="980"><stop offset="0" stopColor="#ffe6ae" /><stop offset=".38" stopColor="#f8b95f" /><stop offset=".72" stopColor="#d2691f" /><stop offset="1" stopColor="#7a2611" /></radialGradient>
        <radialGradient id="lamp"><stop offset="0" stopColor="#fff6d8" stopOpacity=".7" /><stop offset="1" stopColor="#fff6d8" stopOpacity="0" /></radialGradient>
        <pattern id="weave" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 0 H9 M0 0 V9" stroke="#7a2a10" strokeWidth="1.4" opacity=".16" /></pattern>
      </defs>
      <rect width={1080} height={1920} fill="url(#lit)" />
      <circle cx={540} cy={1040} r={620} fill="url(#lamp)" opacity={0.55 + 0.1 * Math.sin(f / 4.3) + 0.07 * Math.sin(f / 2.1)} />
      <rect width={1080} height={1920} fill="url(#weave)" />
    </svg>
  );
};

export const Stage: React.FC = () => {
  const f = useCurrentFrame(), n = 9, w = 1080 / n;
  return (
    <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
      <defs>
        <linearGradient id="velvet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2c070c" /><stop offset=".75" stopColor="#5e1319" /><stop offset="1" stopColor="#7a1c20" /></linearGradient>
        <linearGradient id="fold" x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity=".34" /><stop offset=".5" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".34" /></linearGradient>
        <radialGradient id="flame"><stop offset="0" stopColor="#ffd98a" stopOpacity=".75" /><stop offset="1" stopColor="#ffd98a" stopOpacity="0" /></radialGradient>
        <clipPath id="valance"><path d={`M0 0 H1080 V525 ${Array.from({ length: n }, () => `q${-w / 2} 84 ${-w} 0`).join(" ")} Z`} /></clipPath>
      </defs>
      {[0, 1048].map((x) => <g key={x}><rect x={x} y={480} width={32} height={1100} fill={MAROON} /><path d={`M${x + 16} 560 V1550`} stroke={GILT} strokeWidth={9} strokeDasharray="0.1 26" strokeLinecap="round" /></g>)}
      <g clipPath="url(#valance)"><rect width={1080} height={620} fill="url(#velvet)" />{Array.from({ length: n }, (_, i) => <rect key={i} x={i * w} width={w} height={620} fill="url(#fold)" />)}</g>
      <path d={`M1080 525 ${Array.from({ length: n }, () => `q${-w / 2} 84 ${-w} 0`).join(" ")}`} fill="none" stroke={GILT} strokeWidth={9} />
      <path d={`M1080 503 ${Array.from({ length: n }, () => `q${-w / 2} 84 ${-w} 0`).join(" ")}`} fill="none" stroke={CREAM} strokeWidth={7} strokeDasharray="0.1 17" strokeLinecap="round" />
      {Array.from({ length: n - 1 }, (_, i) => <g key={i} transform={`translate(${(i + 1) * w} 525) rotate(${3 * Math.sin(f / 16 + i)})`} stroke={GILT} strokeWidth={3}><path d="M0 0 V26" /><circle cy={30} r={9} fill={GILT} /><path d="M-9 38 L-12 74 M-3 39 L-4 78 M3 39 L4 78 M9 38 L12 74" strokeWidth={4} stroke="#c8372f" /></g>)}
      <rect y={1545} width={1080} height={375} fill="#32090d" /><rect y={1545} width={1080} height={10} fill={GILT} />
      <path d={Array.from({ length: 27 }, (_, i) => `M${i * 40} 1562 h40 l-20 34 Z`).join(" ")} fill="#8c2320" stroke={GILT} strokeWidth={2} /><path d="M20 1616 H1080" stroke={CREAM} strokeWidth={8} strokeDasharray="0.1 40" strokeLinecap="round" />
      {[150, 345, 540, 735, 930].map((x, i) => { const k = 1 + 0.1 * Math.sin(f / 2.7 + i * 2) + 0.05 * random(`${i}-${Math.floor(f / 3)}`); return <g key={x} transform={`translate(${x} 1735)`}><circle cy={-30} r={120} fill="url(#flame)" /><path d="M-48 0 C-34 44 34 44 48 0 C22 11 -22 11 -48 0 Z" fill="#b57a34" stroke={GILT} strokeWidth={3} /><path d={`M0 4 C-20 -12 ${3 * Math.sin(f / 4 + i)} ${-46 * k} 0 ${-72 * k} C8 ${-44 * k} 20 -12 0 4 Z`} fill="#ff9d2e" /><path d={`M0 2 C-8 -8 0 ${-24 * k} 0 ${-38 * k} C4 ${-24 * k} 9 -8 0 2 Z`} fill="#fff6d8" /></g>; })}
    </svg>
  );
};
