// New Year's Eve special, as a block print. Frame numbers follow the narration.
import { Sheet } from "../Paper";
import { Big, Blood, Burst, Coronet, Cuts, Dark, Day, DOTS, Eyes, Ground, ink, LINES, Medal, paper, type Q, red, REDLINES, SOIL, Trunk, Leaves } from "./block-parts";
import { ease, Figure, mix, pop, ramp } from "./paper-parts";
import type { P } from "./parts";
import { Tally } from "./vishvamitra-starts-again";

const talking = (f: number) => Math.abs(Math.sin(f / 2.8));
const Man: React.FC<Q> = (q) => <Figure skin={paper} robe={REDLINES} sash={ink} {...q} head={{ top: "bun", brow: -0.8, ...q.head }} />;
const Vidura: React.FC<Q> = (q) => <Figure skin={paper} robe={LINES} coat={paper} sash={red} {...q} head={{ top: "band", tache: true, brow: -0.3, ...q.head }} />;
// The blind king: his eyes never open.
const BlindKing: React.FC<Q> = (q) => <Figure skin={paper} robe={REDLINES} coat={DOTS} sash={red} {...q} head={{ hair: LINES, beard: true, brow: -0.7, ...q.head, eyes: 0.1 }} />;

// One face of the elephant, seen from the front, about 620 across the ears. Black, with cut edges.
const Face: React.FC<{ x: number; y: number; s: number; f: number; ph?: number; glow?: number; lift?: number }> = ({ x, y, s, f, ph = 0, glow = 1, lift = 0 }) => {
  const flap = 7 * Math.sin(f / 9 + ph), sway = 26 * Math.sin(f / 14 + ph), curl = 70 * lift;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={paper} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">
      {[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1) rotate(${flap} 110 -60)`}><path d="M96 -150 C170 -250 330 -230 340 -90 C348 30 270 130 190 120 C130 112 104 40 100 -20 Z" fill={ink} /><path d="M140 -120 C200 -180 286 -160 292 -80 C296 0 250 66 196 70 M160 -80 C200 -116 244 -106 250 -60" fill="none" strokeWidth={7} /></g>)}
      <path d="M0 -270 C-60 -290 -130 -250 -146 -160 C-160 -70 -128 20 -84 70 C-60 100 60 100 84 70 C128 20 160 -70 146 -160 C130 -250 60 -290 0 -270 Z" fill={ink} />
      <path d="M0 -262 V-170 M-56 -236 C-40 -200 -40 -180 -44 -160 M56 -236 C40 -200 40 -180 44 -160" fill="none" strokeWidth={7} />
      <path d="M0 -176 L34 -128 L0 -80 L-34 -128 Z" fill={red} strokeWidth={9} />
      {[-1, 1].map((k) => <g key={k}><path d={`M${k * 62} 44 C${k * 84} 130 ${k * 120} 176 ${k * 172} 190 C${k * 150} 130 ${k * 128} 90 ${k * 112} 24 Z`} fill={paper} stroke={ink} strokeWidth={11} />
        <path d={`M${k * 44} -44 Q${k * 84} -96 ${k * 126} -66 Q${k * 92} -16 ${k * 44} -44 Z`} fill={paper} strokeWidth={5} /><circle cx={k * 84} cy={-54} r={17 * glow} fill={red} stroke={ink} strokeWidth={6} /><path d={`M${k * 32} -58 L${k * 134} -108`} strokeWidth={15} /></g>)}
      <path d={`M-52 10 C-60 130 ${-46 + sway * 0.4} 230 ${-34 + sway} ${330 - curl} C${-20 + sway} ${372 - curl} ${30 + sway} ${372 - curl} ${40 + sway} ${330 - curl} C${50 + sway * 0.4} 230 60 130 52 10`} fill={ink} />
      <g fill="none" strokeWidth={7}>{[60, 110, 160, 210, 260].map((d) => { const w = 40 - d * 0.05, a = sway * Math.min(1, d / 300); return <path key={d} d={`M${-w + a} ${d} Q${a} ${d + 20} ${w + a} ${d}`} />; })}</g>
    </g>
  );
};
// A leg like a pillar. Its sole is at y.
const Leg: React.FC<{ x: number; y: number; w: number; tag?: number }> = ({ x, y, w, tag }) => (
  <g stroke={paper} strokeWidth={9} strokeLinejoin="round"><path d={`M${x - w * 0.42} ${y - 620} L${x - w * 0.44} ${y - 90} C${x - w * 0.5} ${y - 40} ${x - w * 0.54} ${y - 14} ${x - w * 0.5} ${y} H${x + w * 0.5} C${x + w * 0.54} ${y - 14} ${x + w * 0.5} ${y - 40} ${x + w * 0.44} ${y - 90} L${x + w * 0.42} ${y - 620} Z`} fill={ink} />
    {[-0.3, 0, 0.3].map((k) => <path key={k} d={`M${x + k * w - w * 0.12} ${y - 4} a${w * 0.12} ${w * 0.17} 0 0 1 ${w * 0.24} 0 Z`} fill={paper} stroke="none" />)}<path d={`M${x - w * 0.3} ${y - 120} q${w * 0.3} 20 ${w * 0.6} 0 M${x - w * 0.3} ${y - 160} q${w * 0.3} 20 ${w * 0.6} 0`} fill="none" strokeWidth={6} />
    {tag ? <><circle cx={x} cy={y - 76} r={45} fill={red} strokeWidth={8} /><text x={x} y={y - 57} textAnchor="middle" fontSize={54} fontWeight={700} fontFamily="Georgia, serif" fill={paper} stroke="none">{tag}</text></> : null}</g>
);
const FACES: [number, number, number][] = [[540, 730, 0.5], [250, 830, 0.58], [830, 830, 0.58], [200, 1180, 0.68], [880, 1180, 0.68], [540, 1090, 0.84]];
// All of it: twelve feet and six faces. Its soles are at (x, y) and it is 1080 wide at s = 1.
const Beast: React.FC<{ x: number; y: number; s: number; f: number; rush?: number; wake?: (i: number) => number; tags?: number; still?: boolean }> = ({ x, y, s, f, rush = 0, wake = () => 1, tags = 0, still }) => {
  const step = (i: number) => (still ? 0 : Math.max(0, Math.sin(f / 5 + i * 2.1)));
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(-540 -1860)`}>
      {[0, 1, 2, 3, 4, 5].map((i) => <Leg key={i} x={152 + i * 180} y={1764 - 50 * step(i)} w={88} tag={tags > i * 2 + 1 ? i * 2 + 2 : 0} />)}
      <path d="M20 1180 H1060 V1420 H20 Z" fill={ink} />
      {[0, 1, 2, 3, 4, 5].map((i) => <Leg key={i} x={62 + i * 180} y={1860 - 60 * step(i + 3)} w={104} tag={tags > i * 2 ? i * 2 + 1 : 0} />)}
      {FACES.map(([a, b, k], i) => <Face key={i} x={a} y={b + (i === 5 ? 60 * rush : 0)} s={k * (1 + 0.12 * (wake(i) - 1)) + (i === 5 ? 0.42 * rush : 0)} f={f} ph={i * 1.3} glow={wake(i) + (i === 5 ? 0.35 * rush : 0)} lift={i === 5 ? rush : 0} />)}
    </g>
  );
};

// A thick snake along a path, with its head at (x, y).
const Snake: React.FC<{ d: string; x: number; y: number; s?: number; turn?: number; gape?: number; f: number; w?: number; flip?: boolean }> = ({ d, x, y, s = 1, turn = 0, gape = 0.5, f, w = 120, flip }) => (
  <g strokeLinecap="round" strokeLinejoin="round"><path d={d} fill="none" stroke={paper} strokeWidth={w + 26} /><path d={d} fill="none" stroke={ink} strokeWidth={w} /><path d={d} fill="none" stroke={red} strokeWidth={w * 0.52} strokeDasharray={`${w * 0.16} ${w * 0.42}`} strokeLinecap="butt" /><path d={d} fill="none" stroke={paper} strokeWidth={9} strokeDasharray="2 34" />
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${flip ? -s : s} ${s})`} stroke={paper} strokeWidth={13}>
      <path d={`M150 0 q60 ${10 * Math.sin(f / 2)} 110 0 l34 -26 M260 0 l34 26`} fill="none" stroke={red} strokeWidth={13} />
      <g transform={`rotate(${20 * gape})`}><path d="M-120 10 C-60 96 80 92 190 40 C120 20 20 6 -60 0 Z" fill={ink} /><path d="M120 44 l10 -44 l22 34 Z" fill={paper} strokeWidth={4} /></g>
      <g transform={`rotate(${-20 * gape})`}><path d="M-130 20 C-150 -80 -40 -130 60 -104 C140 -84 200 -44 214 0 C140 6 20 10 -60 20 Z" fill={ink} /><path d="M140 0 l14 58 l24 -56 Z M176 -2 l10 40 l16 -38 Z" fill={paper} strokeWidth={4} /><path d="M4 -66 Q50 -100 92 -58 Q46 -34 4 -66 Z" fill={paper} strokeWidth={5} /><circle cx={54} cy={-66} r={14} fill={red} stroke={ink} strokeWidth={5} /><path d="M-10 -92 L104 -62" strokeWidth={13} /><circle cx={176} cy={-34} r={6} fill={paper} stroke="none" /></g>
    </g>
  </g>
);
// A rat facing right, nose at (0, 0).
const Rat: React.FC<{ x: number; y: number; s?: number; flip?: boolean; c: string; f: number; turn?: number }> = ({ x, y, s = 1, flip, c, f, turn = 0 }) => {
  const o = c === ink ? paper : ink, bite = Math.abs(Math.sin(f / 2.2));
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${turn + 4 * bite})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M-330 60 C-420 80 -440 ${-10 + 20 * Math.sin(f / 6)} -520 ${20 + 20 * Math.sin(f / 6)}`} fill="none" stroke={paper} strokeWidth={30} /><path d={`M-330 60 C-420 80 -440 ${-10 + 20 * Math.sin(f / 6)} -520 ${20 + 20 * Math.sin(f / 6)}`} fill="none" stroke={red} strokeWidth={15} />
      <path d="M0 0 C-20 -50 -80 -90 -130 -92 C-200 -150 -330 -110 -350 10 C-356 70 -310 100 -250 104 H-120 C-90 100 -70 70 -54 40 C-30 34 -8 20 0 0 Z" fill={c} stroke={paper} strokeWidth={34} /><path d="M0 0 C-20 -50 -80 -90 -130 -92 C-200 -150 -330 -110 -350 10 C-356 70 -310 100 -250 104 H-120 C-90 100 -70 70 -54 40 C-30 34 -8 20 0 0 Z" fill={c} stroke={ink} strokeWidth={11} />
      <g stroke={o} fill="none" strokeWidth={7}><path d="M-300 -30 q20 -14 30 6 M-250 -60 q20 -14 30 6 M-300 30 q20 -14 30 6 M-240 10 q20 -14 30 6 M-190 -40 q20 -14 30 6 M-180 40 q20 -14 30 6" /><path d="M-250 92 C-270 40 -230 10 -190 30" /></g>
      <circle cx={-120} cy={-92} r={40} fill={c} stroke={o} strokeWidth={9} /><circle cx={-120} cy={-92} r={18} fill={red} /><circle cx={-62} cy={-34} r={12} fill={red} stroke={o} strokeWidth={6} /><circle cx={-4} cy={-2} r={10} fill={red} />
      <path d={`M-14 14 l4 ${22 + 10 * bite} h14 l2 -26 Z`} fill={paper} stroke={ink} strokeWidth={5} /><path d="M-30 6 L30 -30 M-30 10 L40 4" stroke={o} strokeWidth={5} /><path d="M-250 104 l-6 26 h30 M-130 100 l4 28 h28" stroke={c === ink ? paper : ink} strokeWidth={11} fill="none" />
    </g>
  );
};
const HoneyDrop: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M0 -120 C64 -30 84 10 84 44 C84 92 46 124 0 124 C-46 124 -84 92 -84 44 C-84 10 -64 -30 0 -120 Z" fill={red} stroke={paper} strokeWidth={22} /><path d="M0 -120 C64 -30 84 10 84 44 C84 92 46 124 0 124 C-46 124 -84 92 -84 44 C-84 10 -64 -30 0 -120 Z" fill={red} stroke={ink} strokeWidth={9} />{children ?? <path d="M-46 40 C-46 70 -30 88 -8 94" fill="none" stroke={paper} strokeWidth={13} strokeLinecap="round" />}</g>;
// A comb hanging from a branch at (x, y), with its bees.
const Comb: React.FC<{ x: number; y: number; s?: number; f: number }> = ({ x, y, s = 1, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round"><path d="M-120 0 C-170 90 -110 240 0 280 C110 240 170 90 120 0 Z" fill={paper} stroke={ink} strokeWidth={13} />
    {[[-70, 50], [0, 50], [70, 50], [-36, 108], [36, 108], [-70, 166], [0, 166], [70, 166], [0, 224]].map(([a, b], i) => <path key={i} transform={`translate(${a} ${b})`} d="M0 -32 L28 -16 V16 L0 32 L-28 16 V-16 Z" fill={i % 3 === 1 ? red : ink} />)}
    {[0, 1, 2, 3, 4].map((i) => { const a = f / (9 + i) + i * 1.3, bx = 190 * Math.cos(a), by = 130 + 130 * Math.sin(a * 1.3); return <g key={i} transform={`translate(${bx} ${by}) rotate(${20 * Math.sin(a)})`}><path d="M-6 -12 C-30 -50 10 -56 6 -12 M4 -12 C20 -46 44 -30 14 -8" fill={paper} stroke={ink} strokeWidth={5} /><ellipse rx={26} ry={16} fill={red} stroke={paper} strokeWidth={6} /><path d="M-8 -15 V15 M8 -15 V15" stroke={ink} strokeWidth={7} /></g>; })}</g>
);
// The whole trap, cut through the ground: tree and beast above, the man in the creepers, the snake below.
const Pit: React.FC<{ f: number; beast?: number; sway?: number; man?: boolean; tip?: number; snake?: number; drip?: boolean }> = ({ f, beast, sway = 0, man = true, tip = 0, snake = 1, drip }) => (
  <>
    <Blood x={620} y={760} from={170} frame={f} />{beast === undefined ? null : <Beast x={beast} y={912} s={0.29} f={f} />}
    <rect x={-40} y={900} width={1160} height={1100} fill={ink} />
    <g transform={`rotate(${tip} 200 900)`}><path d="M230 720 C340 640 470 650 620 640" fill="none" stroke={paper} strokeWidth={52} strokeLinecap="round" /><path d="M230 720 C340 640 470 650 620 640" fill="none" stroke={ink} strokeWidth={34} strokeLinecap="round" /><Trunk x={200} y={905} h={360} w={120} /><Leaves x={170} y={620} s={0.8} /><Comb x={540} y={652} s={0.56} f={f} /></g>
    <path d="M-40 905 H300 C340 1010 286 1120 322 1260 C350 1400 280 1560 330 1960 H-40 Z" fill={LINES} stroke={ink} strokeWidth={16} /><path d="M1120 905 H760 C726 1010 790 1130 752 1260 C726 1420 800 1580 750 1960 H1120 Z" fill={LINES} stroke={ink} strokeWidth={16} />
    <path d="M-40 905 H300 M760 905 H1120" stroke={ink} strokeWidth={26} />
    <g fill="none" strokeLinecap="round">{[[ink, 34], [paper, 14]].map(([c, w]) => <path key={c} d="M200 910 C210 990 150 1040 170 1130 M230 910 C270 980 250 1060 330 1100 M180 910 C130 960 120 1000 80 1040" stroke={c as string} strokeWidth={w as number} />)}
      <path d={`M300 912 C400 930 470 960 ${520 + sway * 2} 1060 M760 912 C680 930 610 960 ${560 + sway * 2} 1060 M320 1010 C400 1000 460 1030 ${510 + sway * 2} 1076`} stroke={paper} strokeWidth={15} /></g>
    {[[390, 934], [450, 966], [690, 934], [630, 968], [400, 1004]].map(([a, b], i) => <path key={i} transform={`translate(${a} ${b}) rotate(${i * 50})`} d="M0 0 C-22 -16 -22 -40 0 -56 C22 -40 22 -16 0 0 Z" fill={red} stroke={paper} strokeWidth={6} />)}
    <Snake d={`M330 1900 C480 1790 700 1830 700 1900 C700 1970 420 1960 440 1860 C460 1790 600 ${1800 - 70 * snake} 610 ${1770 - 60 * snake}`} x={600} y={1756 - 66 * snake} s={0.62} turn={-128} gape={0.5 + 0.5 * Math.sin(f / 8)} f={f} w={74} />
    {man ? <g transform={`rotate(${sway} 540 1000)`}><g transform="translate(540 1040) rotate(180)"><Man x={0} y={0} s={0.94} head={{ mouth: drip ? "open" : "sad", brow: -1, eyes: 1.15, talk: 0.5 }} hands={[[-116, -500], [116, -520]]} /></g><path d="M500 1046 q40 26 84 0 M496 1076 q44 26 92 0" fill="none" stroke={paper} strokeWidth={15} strokeLinecap="round" /></g> : null}
    {drip ? [0, 1, 2].map((i) => { const t = ((f + i * 14) % 42) / 42; return <HoneyDrop key={i} x={536} y={800 + 720 * t * t} s={0.2} />; }) : null}
  </>
);
const Hanging: React.FC<{ f: number; look: [number, number]; mouth: "open" | "sad" | "smile" | "calm"; open?: number; brow?: number; y?: number; talk?: number }> = ({ f, look, mouth, open = 1.2, brow = -1, y = 1190, talk = 0.6 }) => <g transform={`rotate(${3 * Math.sin(f / 13)} 540 480)`}><g fill="none" stroke={paper} strokeWidth={16} strokeLinecap="round"><path d="M250 480 C300 620 220 760 280 900 M860 480 C800 640 880 760 820 900" /></g><Big x={540} y={y} s={1.16} tilt={180} bun robe={REDLINES} look={look} open={open} brow={brow} mouth={mouth} talk={talk} /></g>;
// One picture for each of the six seasons, small enough for a badge.
const Season: React.FC<{ i: number }> = ({ i }) => (
  <g stroke={ink} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">{[
    <g key={0}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-28} rx={15} ry={24} fill={red} />)}<circle r={13} fill={paper} /></g>,
    <g key={1}><circle r={26} fill={red} />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -38 V-54" />)}</g>,
    <g key={2}><path d="M-44 4 C-60 -30 -16 -50 -4 -32 C14 -56 54 -34 42 4 Z" fill={paper} /><path d="M-26 20 l-8 26 M2 20 l-8 26 M30 20 l-8 26" stroke={red} /></g>,
    <g key={3}><path d="M18 -48 C-40 -50 -52 30 4 46 C-14 16 -14 -22 18 -48 Z" fill={red} /><circle cx={26} cy={-6} r={6} fill={ink} /><circle cx={40} cy={24} r={5} fill={ink} /></g>,
    <g key={4}><path d="M0 48 C-46 20 -44 -24 0 -52 C44 -24 46 20 0 48 Z" fill={red} /><path d="M0 48 V-28 M0 14 L-20 -4 M0 14 L20 -4" fill="none" /></g>,
    <g key={5} fill="none">{[0, 60, 120].map((a) => <path key={a} transform={`rotate(${a})`} d="M0 -48 V48 M-14 -40 L0 -26 L14 -40 M-14 40 L0 26 L14 40" />)}</g>,
  ][i]}</g>
);

export const elephantAtThePit: ((p: P) => React.ReactNode)[] = [
  // Hook: twelve feet, six faces, and all of it walking at the viewer.
  (p) => {
    const f = p.frame, near = 1 + 0.0016 * f + 0.05 * Math.exp(-f / 5), thud = 5 * Math.sin(f * 1.9) * Math.max(0, Math.cos(f / 5)), rush = ease(f, 64, 80);
    return (
      <g transform={`translate(540 ${1880 + thud}) scale(${near + 0.05 * rush}) translate(-540 -1880)`}>
        <Blood x={540} y={960} from={300} frame={f} /><path d="M-40 1700 H1140 V1990 H-40 Z" fill={ink} /><Beast x={540} y={1864} s={1} f={f} rush={rush} wake={(i) => 0.75 + 0.45 * ramp(f, 34 + i * 4, 40 + i * 4)} />
      </g>
    );
  },
  // He runs from the beasts, and the ground gives way.
  (p) => {
    const f = p.frame, FALL = 90, t = ramp(f, FALL, FALL + 40);
    if (f < FALL) return (
      <><Dark x={820} y={730} r={84} />{[0, 1, 2, 3].map((i) => { const x = 1240 - ((f * 11 + i * 390) % 1560); return <g key={i}><Trunk x={x} y={1590} w={120} /><Leaves x={x} y={780 + 40 * (i % 2)} s={1} /></g>; })}
        {[[170, 1010], [900, 960], [760, 1180], [110, 1300], [960, 1370]].map(([x, y], i) => <Eyes key={i} x={x} y={y} s={1.3 + 0.2 * (i % 2)} look={i % 2 ? -1 : 1} open={f > 30 + i * 8 ? 1.2 : 0} />)}
        <Ground y={1590} /><Man x={mix(420, 580, f / FALL)} y={1720} s={1.5} walk={f / 2.4} lean={12} head={{ look: f > 50 && f < 74 ? -1 : 0.9, brow: -1, mouth: "sad", eyes: 1.25 }} hands={[[-120, -340 + 60 * Math.sin(f / 2.4)], [130, -340 - 60 * Math.sin(f / 2.4)]]} /></>
    );
    return (
      <><Pit f={f} man={false} snake={0} /><g transform={`translate(${540 + 20 * Math.sin(f / 3)} ${mix(560, 1330, t * t)}) rotate(${200 * t})`}><Man x={0} y={270} s={0.94} head={{ brow: -1, mouth: "open", talk: 1, eyes: 1.2 }} hands={[[-140, -430], [140, -430]]} /></g>
        {Array.from({ length: 9 }, (_, i) => { const k = ramp(f, FALL + 4, FALL + 50), x = 540 + (i - 4) * 62 + 40 * (i - 4) * k; return <path key={i} transform={`translate(${x} ${910 - 170 * Math.sin(Math.PI * Math.min(1, k * 1.2)) + 700 * k * k}) rotate(${i * 50 + 300 * k})`} d="M0 26 C-24 10 -24 -16 0 -34 C24 -16 24 10 0 26 Z" fill={i % 2 ? red : paper} stroke={ink} strokeWidth={6} />; })}</>
    );
  },
  // Caught by the feet.
  (p) => {
    const f = p.frame, b = f - 6, sway = 9 * Math.exp(-Math.max(0, b) / 26) * Math.sin(b / 4.4);
    if (f < 52) return <g transform={`translate(0 ${-60 * Math.exp(-Math.max(0, b) / 5) * Math.cos(b / 2.4)})`}><Pit f={f + 160} sway={sway} snake={0} /></g>;
    return <><Dark r={0} /><Hanging f={f} look={[f < 84 ? -0.8 : 0.8, 0.3]} mouth="open" talk={0.5 + 0.3 * talking(f / 2)} /></>;
  },
  // The snake below. The beast above.
  (p) => {
    const f = p.frame, UP = 69, CLOSE = 143;
    if (f < UP) { const r = ease(f, 4, 30), g = 0.5 + 0.5 * Math.sin(f / 7); return (
      <><rect y={480} width={1080} height={1500} fill={red} /><Cuts x={540} y={1100} from={430} turn={f * 0.12} c={ink} /><Snake d={`M160 1890 C40 1700 500 1600 860 1720 C1080 1800 980 1960 700 1900 C420 1830 260 1640 ${360 - 20 * r} ${1480 - 180 * r} C${400 - 20 * r} ${1360 - 200 * r} 470 ${1290 - 170 * r} 520 ${1240 - 160 * r}`} x={560} y={1220 - 165 * r} s={1.7} turn={-22 + 6 * Math.sin(f / 9)} gape={0.3 + 0.7 * g} f={f} w={190} /></>
    ); }
    if (f < CLOSE) { const t = ramp(f, UP, CLOSE); return <g transform={`translate(540 760) scale(1.32) translate(${mix(-560, -650, t)} -770)`}><Pit f={f} beast={mix(1180, 850, t)} sway={2 * Math.sin(f / 9)} /></g>; }
    return <g transform={`translate(540 1880) scale(${1 + 0.0012 * (f - CLOSE)}) translate(-540 -1880)`}><Blood x={540} y={900} from={300} frame={f} c={ink} /><path d="M-40 1700 H1140 V1990 H-40 Z" fill={ink} /><Beast x={540} y={1864} s={1} f={f} /></g>;
  },
  // Rats at the roots.
  (p) => {
    const f = p.frame, thin = ramp(f, 20, 118), snap = ease(f, 118, 126), jolt = f > 118 ? 8 * Math.exp(-(f - 118) / 6) * Math.sin(f * 2) : 0;
    return (
      <g transform={`translate(${jolt} 0)`}>
        <Dark plain r={0} /><g transform={`rotate(${-3 * snap} 540 480)`}><path d="M300 480 H780 V760 C740 800 720 840 700 900 H380 C360 840 340 800 300 760 Z" fill={LINES} stroke={paper} strokeWidth={14} /></g>
        {[[400, 250, 150], [680, 830, 930]].map(([a, b, c], i) => <path key={i} d={`M${a} 860 C${mix(a, b, 0.3)} 1050 ${b} 1100 ${b} 1280 C${b} 1500 ${c} 1600 ${c} 1900`} fill="none" stroke={paper} strokeWidth={46} strokeLinecap="round" />)}
        <path d={`M540 880 V${1230 - 40 * snap}`} stroke={paper} strokeWidth={96} strokeLinecap="round" /><path d={`M540 ${1410 + 60 * snap} V1960`} stroke={paper} strokeWidth={96} strokeLinecap="round" />{snap < 1 ? <path d="M540 1210 V1430" stroke={paper} strokeWidth={mix(96, 16, thin) * (1 - snap)} /> : null}
        {Array.from({ length: 10 }, (_, i) => { const t = ((f + i * 7) % 24) / 24; return <path key={i} transform={`translate(${540 + (i % 2 ? 1 : -1) * (40 + 150 * t)} ${1320 - 90 * Math.sin(Math.PI * t) + 190 * t * t}) rotate(${t * 300 + i * 40})`} d="M-14 -7 H14 L8 9 H-10 Z" fill={i % 3 ? paper : red} />; })}
        <Rat x={505 + 10 * thin} y={1310} s={1.12} c={paper} f={f} /><Rat x={575 - 10 * thin} y={1340} s={1.12} flip c={ink} f={f + 3} /><Burst x={540} y={1320} t={ramp(f, 117, 132)} s={1} />
      </g>
    );
  },
  // Honey. He forgets the rest.
  (p) => {
    const f = p.frame, DRINK = 60;
    if (f < DRINK) { const t = ((f * 1.6) % 48) / 48; return <><Day x={540} y={900} r={300} frame={f} /><path d="M-40 640 C260 560 700 700 1140 600" fill="none" stroke={ink} strokeWidth={70} /><path d="M-40 632 C260 552 700 692 1140 592" fill="none" stroke={paper} strokeWidth={7} strokeDasharray="60 40" /><Leaves x={140} y={640} s={1} c={red} /><Leaves x={960} y={620} s={0.9} /><Comb x={540} y={650} s={2.3} f={f} /><HoneyDrop x={540} y={1290 + 620 * t * t} s={0.35 + 0.5 * Math.min(1, t * 4)} /></>; }
    const more = f > 104, gulp = Math.abs(Math.sin(f / 5));
    return (
      <><rect y={480} width={1080} height={1500} fill={red} /><Cuts x={540} y={1150} from={440} turn={f * 0.2} /><Hanging f={f} y={1260} look={[0, 1]} open={more ? 1.25 : 0.1} brow={more ? -0.4 : -0.2} mouth="open" talk={0.3 + 0.9 * gulp} />
        {[0, 1, 2].map((i) => { const t = ((f * (more ? 1.7 : 1) + i * 12) % 36) / 36; return <HoneyDrop key={i} x={540 + 6 * Math.sin(i * 9)} y={500 + 560 * t * t} s={0.5} />; })}</>
    );
  },
  // Vidura and the blind king.
  (p) => {
    const f = p.frame, b = pop(f, 4);
    return (
      <><Dark r={0} /><Medal id="pit" x={540} y={850} r={270} t={b * 0.98} c={red}><g transform="scale(.42) translate(-540 -1190)"><Pit f={f} sway={3 * Math.sin(f / 9)} beast={930} /></g></Medal><Ground y={1620} />
        <Vidura x={300} y={1740} s={1.32} head={{ look: 0.8, mouth: "open", talk: talking(f) }} hands={[[-90, -250], [130, mix(-320, -430, ease(f, 8, 20))]]} /><BlindKing x={800} y={1790} s={1.32} flip sit tilt={-6 * ease(f, 50, 66)} head={{ look: 0.6, mouth: f > 60 ? "sad" : "calm" }} /></>
    );
  },
  // What the pit is, and what the snake is.
  (p) => {
    const f = p.frame, TIME = 60;
    if (f < TIME) { const t = pop(f, 2); return (
      <><Day x={540} y={1100} r={0} frame={f} /><g transform={`translate(540 1230) scale(${0.94 + 0.06 * t})`} strokeLinejoin="round"><path d="M0 -600 C90 -600 130 -520 118 -430 C112 -380 90 -340 70 -318 C76 -290 250 -270 300 -200 C340 -130 350 200 350 560 H-350 C-350 200 -340 -130 -300 -200 C-250 -270 -76 -290 -70 -318 C-90 -340 -112 -380 -118 -430 C-130 -520 -90 -600 0 -600 Z" fill={ink} stroke={red} strokeWidth={26} /></g>
        <g fill="none" stroke={paper} strokeWidth={13} strokeLinecap="round"><path d="M470 960 C500 1010 510 1060 520 1100 M610 960 C580 1010 570 1060 560 1100" /></g><g transform={`rotate(${4 * Math.sin(f / 8)} 540 1000)`}><g transform="translate(540 1080) rotate(180)"><Man x={0} y={0} s={0.76} head={{ eyes: 1.1, mouth: "sad" }} hands={[[-116, -500], [116, -520]]} /></g></g>
        <Snake d="M330 1760 C460 1700 700 1700 720 1780 C730 1840 480 1860 470 1780 C470 1720 560 1700 580 1680" x={580} y={1664} s={0.5} turn={-130} gape={0.6} f={f} w={62} /></>
    ); }
    const s = ramp(f, TIME, 115);
    return (
      <><rect y={480} width={1080} height={1500} fill={red} /><Cuts x={540} y={1180} from={430} turn={f * 0.14} c={ink} />
        <g transform="translate(430 1150)" stroke={ink} strokeWidth={14} strokeLinejoin="round"><path d="M-200 -430 H200 V-370 H-200 Z M-200 370 H200 V430 H-200 Z" fill={LINES} /><path d="M-160 -370 H160 C160 -190 40 -80 26 0 C40 80 160 190 160 370 H-160 C-160 190 -40 80 -26 0 C-40 -80 -160 -190 -160 -370 Z" fill={paper} /><path d={`M${-150 + 90 * s} ${-300 + 210 * s} H${150 - 90 * s} C110 -130 34 -70 20 -10 H-20 C-34 -70 -110 -130 ${-150 + 90 * s} ${-300 + 210 * s} Z`} fill={red} strokeWidth={6} /><path d={`M-146 364 C-100 ${330 - 160 * s} 100 ${330 - 160 * s} 146 364 Z`} fill={red} strokeWidth={6} /><path d="M0 -10 V340" stroke={red} strokeWidth={11} strokeDasharray="16 12" strokeDashoffset={-f * 4} /></g>
        <Snake d="M120 1880 C60 1760 240 1660 520 1680 C860 1710 960 1560 860 1400 C780 1270 960 1140 900 960 C890 920 880 880 860 850" x={830} y={800} s={1.25} turn={14} flip gape={0.4 + 0.6 * Math.abs(Math.sin(f / 8))} f={f} w={104} /></>
    );
  },
  // Day and night, gnawing. Then what the honey is.
  (p) => {
    const f = p.frame, HONEY = 117, thin = ramp(f, 10, HONEY);
    if (f < HONEY) return (
      <><rect y={480} width={540} height={1500} fill={paper} /><Cuts x={250} y={850} from={170} c={ink} n={26} w={8} turn={f * 0.1} /><rect x={540} y={480} width={540} height={1500} fill={ink} /><circle cx={270} cy={850} r={120} fill={red} stroke={ink} strokeWidth={13} /><path d="M850 730 C760 750 730 900 820 960 C780 880 790 790 850 730 Z" fill={paper} stroke={paper} strokeWidth={26} strokeLinejoin="round" />{[[700, 700], [940, 820], [680, 980], [960, 1040], [900, 660]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={7 + 3 * Math.sin(f / 6 + i)} fill={paper} />)}
        <path d="M-40 1520 H540 V1980 H-40 Z" fill={LINES} stroke={ink} strokeWidth={13} /><path d="M540 1520 H1120" stroke={paper} strokeWidth={13} />
        <path d="M540 480 V1960" stroke={ink} strokeWidth={104} /><path d="M540 480 V1960" stroke={red} strokeWidth={74} /><path d="M540 1290 V1420" stroke={ink} strokeWidth={104} /><path d="M540 1270 V1440" stroke={red} strokeWidth={mix(74, 10, thin)} />
        <Rat x={516 + 12 * thin} y={1356} s={1.16} c={paper} f={f} /><Rat x={564 - 12 * thin} y={1356} s={1.16} flip c={ink} f={f + 3} />{Array.from({ length: 8 }, (_, i) => { const t = ((f + i * 6) % 24) / 24; return <path key={i} transform={`translate(${540 + (i % 2 ? 1 : -1) * (40 + 130 * t)} ${1360 - 80 * Math.sin(Math.PI * t) + 220 * t * t}) rotate(${t * 300})`} d="M-14 -7 H14 L8 9 H-10 Z" fill={red} />; })}</>
    );
    const g = f - HONEY;
    return (
      <><Blood x={540} y={760} from={180} frame={f} c={ink} />{[[270, 1010, 1.75, 0], [560, 1480, 2.3, 5], [830, 960, 1.6, 10]].map(([x, y, s, at], i) => <g key={i} transform={`translate(0 ${-900 * (1 - Math.min(1, pop(g, at)))})`}><HoneyDrop x={x} y={y} s={s}>{[<path key="h" d="M0 84 C-60 40 -52 -6 -22 -6 C-8 -6 0 6 0 14 C0 6 8 -6 22 -6 C52 -6 60 40 0 84 Z" fill={paper} stroke={ink} strokeWidth={7} />, <Coronet key="c" x={0} y={74} s={0.32} />, <g key="g" stroke={ink} strokeWidth={7} fill={paper}><path d="M-40 -2 H40 C40 44 20 56 6 58 V80 H26 V92 H-26 V80 H-6 V58 C-20 56 -40 44 -40 -2 Z" /></g>][i]}</HoneyDrop></g>)}</>
    );
  },
  // The answer to the riddle: the year, its seasons and its months.
  (p) => {
    const f = p.frame, SEASONS = 66, MONTHS = 127, i6 = (i: number) => SEASONS + 4 + i * 9, B: [number, number][] = [[540, 680], [210, 790], [870, 790], [130, 1110], [950, 1110], [540, 1560]], out = 1 - ease(f, MONTHS - 6, MONTHS);
    return (
      <><Day x={540} y={960} r={ease(f, 2, 16) * 300} frame={f} /><path d="M-40 1720 H1140 V1990 H-40 Z" fill={ink} />
        <Beast x={540} y={1850} s={mix(0.82, 0.88, ease(f, MONTHS - 6, MONTHS + 4))} f={f} still={f >= SEASONS} wake={(i) => (f < SEASONS ? 1 : f < MONTHS ? 0.8 + 0.5 * Math.min(1, pop(f, i6(i))) : 1)} tags={f < MONTHS ? 0 : Math.floor((f - MONTHS) / 4.4) + 1} />
        {out > 0 ? B.map(([x, y], i) => { const t = pop(f, i6(i)) * out; return t > 0 ? <g key={i} transform={`translate(${x} ${y}) scale(${1.15 * t})`}><circle r={76} fill={paper} stroke={ink} strokeWidth={11} /><circle r={64} fill="none" stroke={red} strokeWidth={5} /><Season i={i} /></g> : null; }) : null}</>
    );
  },
  // Midnight. The next one is already walking.
  (p) => {
    const f = p.frame, t = ramp(f, 0, 146), up = (at: number, x: number, y: number, r: number, c: string) => { const k = ramp(f, at, at + 34); return k > 0 && k < 1 ? <g key={at} transform={`translate(${x} ${y})`} opacity={1 - k ** 3}>{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${(360 / 14) * i})`} d={`M0 ${-r * k} V${-r * k - r * 0.36 * (1 - k)}`} stroke={c} strokeWidth={15} strokeLinecap="round" />)}</g> : null; };
    return (
      <><Dark x={540} y={1130} r={mix(200, 240, t)} c={red} />{up(4, 260, 780, 240, paper)}{up(22, 830, 740, 260, red)}{up(44, 450, 700, 210, paper)}{up(64, 220, 900, 240, red)}{up(82, 850, 850, 250, paper)}{up(104, 330, 720, 250, red)}{up(122, 760, 720, 210, paper)}
        <path d="M-40 1400 C260 1340 780 1340 1140 1400 V1960 H-40 Z" fill={SOIL} stroke={paper} strokeWidth={11} /><path d="M470 1362 C440 1500 300 1700 200 1960 H880 C780 1700 640 1500 610 1362 Z" fill={paper} stroke={ink} strokeWidth={13} />{[0, 1, 2, 3].map((i) => { const k = (i / 4 + f / 200) % 1; return <path key={i} d={`M${540 - 8 - 26 * k} ${1390 + 480 * k * k} h${16 + 52 * k}`} stroke={ink} strokeWidth={6 + 16 * k} />; })}
        <Beast x={540} y={mix(1400, 1690, t * t)} s={mix(0.16, 0.42, t * t)} f={f} /></>
    );
  },
  // Next: the king whose vow keeps falling off the wall.
  (p) => {
    const f = p.frame, FAIL = 92, AGAIN = 134, saint = f >= 50;
    return (
      <><rect y={480} width={1080} height={1500} fill={ink} />{f < AGAIN ? <Tally gone={ramp(f, FAIL, FAIL + 40)} f={f} /> : <path d={`M250 690 V${690 + 200 * ease(f, AGAIN + 4, AGAIN + 14)}`} stroke={red} strokeWidth={30} strokeLinecap="round" />}
        <Big x={540} y={1200} s={1.06} crown={!saint} bun={saint} beard={saint} tache={!saint} robe={saint ? LINES : DOTS} open={f < 50 ? 1 : f < FAIL ? 0 : f < AGAIN + 14 ? 1.2 : 0} look={[f < 50 ? 0 : -0.7, -0.4]} brow={f < 50 ? 0.5 : f < FAIL ? 0 : f < AGAIN ? -1 : 0.3} mouth={f < 50 ? "calm" : f >= FAIL && f < AGAIN ? "open" : "calm"} talk={0.6} />
        <Burst x={540} y={860} t={ramp(f, 46, 60)} s={1.5} /><Burst x={260} y={760} t={ramp(f, FAIL, FAIL + 14)} s={1} /></>
    );
  },
];
