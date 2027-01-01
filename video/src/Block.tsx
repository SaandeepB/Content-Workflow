// The block-print look (episodes 14 to 19): a carved wooden block printed in black and blood red on cream paper. Words are set in wood type above the print.
export const BLOCK = { ink: "#17110e", paper: "#f0e2c4", red: "#a51d17" };
const { ink, paper, red } = BLOCK;

// The paper-cut figures are reused here: their colours are swapped for the two inks and bare paper.
const SWAP: [string, string[]][] = [
  [ink, ["#07242b", "#0c3a43", "#14606a", "#34132e", "#7a3b22", "#5d7b84"]], // night, deep, teal, plum, bark, an elephant's shade
  [red, ["#dc5a3a", "#a93626", "#2f9695", "#4f9468"]], // coral, brick, sea, leaves
  [paper, ["#fff3da", "#ffd98c", "#ef805a", "#f5ac3d", "#c4824c", "#a4602f", "#8a4a2a", "#e3a06a", "#a8683a", "#c9b08c", "#7d9aa0", "#79b884"]], // cream, glow, blush, gold, every skin and hide
];
const css = SWAP.flatMap(([to, from]) => from.map((c) => `.block [fill="${c}"]{fill:${to}} .block [stroke="${c}"]{stroke:${c === "#f5ac3d" ? red : to}}`)).join(" ");

// Every piece gets a black cut line, and a bare edge outside it so that black still shows on black.
export const Inks: React.FC = () => (
  <>
    <style>{css}</style>
    <defs>
      <filter id="cut" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="8.5" result="a" /><feFlood floodColor={paper} /><feComposite in2="a" operator="in" result="bare" /><feMorphology in="SourceAlpha" operator="dilate" radius="4.5" result="b" /><feFlood floodColor={ink} /><feComposite in2="b" operator="in" result="line" /><feMerge><feMergeNode in="bare" /><feMergeNode in="line" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      <filter id="carve" x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves={3} seed={11} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale={9} xChannelSelector="R" yChannelSelector="G" /></filter>
      <pattern id="dots" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="34" height="34" fill={ink} /><circle cx="9" cy="9" r="4.6" fill={paper} /><circle cx="26" cy="26" r="4.6" fill={paper} /></pattern>
      <pattern id="reddots" width="34" height="34" patternUnits="userSpaceOnUse"><rect width="34" height="34" fill={red} /><circle cx="9" cy="9" r="4.6" fill={paper} /><circle cx="26" cy="26" r="4.6" fill={paper} /></pattern>
      <pattern id="lines" width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(8)"><rect width="20" height="20" fill={paper} /><rect width="7" height="20" fill={ink} /></pattern>
      <pattern id="redlines" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(-6)"><rect width="24" height="24" fill={paper} /><rect width="10" height="24" fill={red} /></pattern>
      <pattern id="night" width="150" height="58" patternUnits="userSpaceOnUse"><rect width="150" height="58" fill={ink} /><path d="M8 14 q26 -7 58 0 M92 20 q20 -5 40 1 M36 42 q22 -6 48 0 M112 47 q14 -4 30 0" fill="none" stroke={paper} strokeWidth={4} strokeLinecap="round" opacity={0.85} /></pattern>
      <pattern id="soil" width="120" height="46" patternUnits="userSpaceOnUse"><rect width="120" height="46" fill={ink} /><path d="M6 12 l34 5 M62 8 l40 4 M28 34 l44 4 M90 32 l24 5" stroke={paper} strokeWidth={5} strokeLinecap="round" /></pattern>
      <clipPath id="plate"><rect x={36} y={566} width={1008} height={1322} /></clipPath>
    </defs>
  </>
);

export const Page: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
    <rect width={1080} height={1920} fill={paper} />
    <filter id="pulp" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".02 .16" numOctaves={3} seed={5} /><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .4  0 0 0 0 .22  .5 0 0 0 -.2" /></filter><rect width={1080} height={1920} filter="url(#pulp)" opacity={0.55} />
  </svg>
);

// Where the ink did not take: bare flecks and the grain of the wood.
export const Worn: React.FC = () => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}>
    <filter id="flecks" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".5 .42" numOctaves={2} seed={21} /><feColorMatrix values="0 0 0 0 .94  0 0 0 0 .886  0 0 0 0 .77  9 0 0 0 -5.9" /></filter>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".006 .17" numOctaves={2} seed={9} /><feColorMatrix values="0 0 0 0 .94  0 0 0 0 .886  0 0 0 0 .77  7 0 0 0 -4.35" /></filter>
    <rect y={560} width={1080} height={1360} filter="url(#flecks)" opacity={0.8} /><rect y={560} width={1080} height={1360} filter="url(#grain)" opacity={0.3} />
  </svg>
);

// The ink roller that brings in the next print. `t` runs from 0 to 1.
export const Roller: React.FC<{ t: number }> = ({ t }) => t <= 0 || t >= 1 ? null : (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ position: "absolute" }}><g transform={`translate(${-60 + 1200 * t} 0)`}><rect x={-62} y={548} width={124} height={1360} rx={16} fill={ink} /><rect x={-40} y={560} width={22} height={1336} fill={red} /><rect x={16} y={560} width={8} height={1336} fill={paper} opacity={0.5} /></g></svg>
);
