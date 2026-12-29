// The paper-cut look (episodes 20 to 23): a hall made of stacked sheets of coloured paper, lit from behind. Words sit on the dark front sheet at the top.
import { createContext, useContext } from "react";

export const PAPER = { night: "#07242b", deep: "#0c3a43", teal: "#14606a", sea: "#2f9695", glow: "#ffd98c", cream: "#fff3da", coral: "#dc5a3a", blush: "#ef805a", brick: "#a93626", gold: "#f5ac3d", plum: "#34132e", bark: "#7a3b22" };
const { night, deep, teal, sea, glow } = PAPER;

// One sheet with an arched opening. `x` is its left edge, `top` its highest point, `spring` where the curve starts.
const arch = (x: number, top: number, spring: number, cusps = 4) => {
  const at = (i: number) => { const a = (Math.PI * i) / (2 * cusps); return [540 - (540 - x) * Math.cos(a), spring - (spring - top) * Math.sin(a)]; };
  const pts = Array.from({ length: 2 * cusps + 1 }, (_, i) => at(i)), r = (540 - x) * 0.27;
  return `M-60 -60 H1140 V1980 H-60 Z M${x} 1980 V${spring} ${pts.slice(1).map(([a, b]) => `A${r} ${r} 0 0 1 ${a} ${b}`).join(" ")} V1980 Z`;
};
const SHEETS: [string, number, number, number][] = [[sea, 250, 900, 1190], [teal, 160, 800, 1110], [deep, 80, 712, 1040], [night, 16, 636, 990]];

export const Cut: React.FC = () => <filter id="cut" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="9" stdDeviation="8" floodColor="#02110f" floodOpacity=".5" /></filter>;

export const Hall: React.FC<{ frame: number }> = ({ frame }) => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
    <defs><Cut /><radialGradient id="back" gradientUnits="userSpaceOnUse" cx="540" cy="1160" r="620"><stop offset="0" stopColor="#fff2c9" /><stop offset=".5" stopColor={glow} /><stop offset="1" stopColor="#f0913c" /></radialGradient></defs>
    <rect width={1080} height={1920} fill="url(#back)" />
    {SHEETS.map(([fill, x, top, spring], i) => { const z = 1 + (0.0002 + 0.00022 * i) * frame; return <path key={i} d={arch(x, top, spring)} fill={fill} fillRule="evenodd" filter="url(#cut)" transform={`translate(540 1150) scale(${z}) translate(-540 -1150)`} />; })}
  </svg>
);

// Grain of the paper, laid over everything but the words.
export const Fibre: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute", mixBlendMode: "multiply", opacity: 0.5 }}>
    <filter id="fibre" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves={4} seed={8} /><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .3  0 0 0 0 .28  .9 0 0 0 -.32" /></filter>
    <rect width={1080} height={1920} filter="url(#fibre)" />
  </svg>
);

export const Shade = createContext(true);
// A piece of paper: whatever is inside throws one shadow on the sheet below.
export const Sheet: React.FC<{ children: React.ReactNode; transform?: string; o?: number }> = ({ children, transform, o = 1 }) => <g transform={transform} opacity={o}><g filter={useContext(Shade) ? "url(#cut)" : undefined}>{children}</g></g>;
