// Episode 14, as a block print. Frame numbers follow the narration.
import { Back, Big, Cuts, DOTS, ink, Lamp, LINES, NIGHT, paper, red, REDDOTS, REDLINES, SOIL } from "./block-parts";
import { Sheet } from "./../Paper";
import { Arrow, Bow, ease, Figure, type FigureProps, mix, pop, PRAY, ramp, type XY } from "./paper-parts";
import type { P } from "./parts";

type Q = Partial<FigureProps> & { x: number; y: number };
const Bhishma: React.FC<Q> = (q) => <Figure skin={paper} robe={paper} coat={LINES} sash={red} {...q} head={{ top: "bun", hair: LINES, beard: true, ...q.head }} />;
const ROBES = [paper, DOTS, REDDOTS, LINES, REDLINES];
const Pandava: React.FC<Q & { i: number }> = ({ i, ...q }) => <Figure skin={paper} robe={ROBES[i]} coat={i === 1 ? red : undefined} sash={i % 2 ? paper : red} {...q} head={{ tache: i < 2, ...q.head }} />;
const Duryodhana: React.FC<Q> = (q) => <Figure skin={paper} robe={ink} coat={DOTS} sash={red} {...q} head={{ tache: true, brow: 0.8, ...q.head }} />;
const Ground: React.FC<{ y: number }> = ({ y }) => <path d={`M-40 ${y + 14} C160 ${y - 16} 340 ${y + 18} 560 ${y} C760 ${y - 18} 940 ${y + 16} 1140 ${y - 6} V1960 H-40 Z`} fill={SOIL} stroke={ink} strokeWidth={14} />;
const Fly: React.FC<{ from: XY; to: XY; t: number; s?: number }> = ({ from, to, t, s = 1 }) => t <= 0 || t >= 1 ? null : <Sheet transform={`translate(${mix(from[0], to[0], t)} ${mix(from[1], to[1], t) - 130 * Math.sin(Math.PI * t)}) rotate(${(Math.atan2(to[1] - from[1] - 130 * Math.PI * Math.cos(Math.PI * t), to[0] - from[0]) * 180) / Math.PI}) scale(${s})`}><Arrow /></Sheet>;

export const bhishmasSecret: ((p: P) => React.ReactNode)[] = [
  // Hook: five kings lean in to ask, and the old man raises his eyes to them.
  (p) => {
    const f = p.frame, up = ease(f, 26, 38), smile = f > 48, near = 1 + 0.0011 * f + 0.05 * Math.exp(-f / 5), lean = ease(f, 0, 30), breath = 4 * Math.sin(f / 11);
    return (
      <g transform={`translate(540 1180) scale(${near}) translate(-540 -1180)`}>
        <rect x={-80} y={400} width={1240} height={1700} fill={ink} /><Cuts x={540} y={1020} from={430} turn={f * 0.12} /><circle cx={540} cy={1000} r={410} fill={red} stroke={paper} strokeWidth={12} />
        <Lamp x={112} y={1080} s={0.86} frame={f} /><Lamp x={968} y={1080} s={0.86} frame={f + 40} />
        <Big x={540} y={1000 + breath} s={1.06} hair={paper} beard robe={paper} look={[0, 1.1 - 1.2 * up]} open={0.5 + 0.36 * up - (f > 54 && f < 58 ? 0.9 : 0)} brow={-0.15 - 0.2 * ramp(f, 40, 50)} mouth={smile ? "smile" : "calm"} />
        {[[90, 1650, 0.92, 5], [990, 1650, 0.92, -5], [310, 1690, 1.02, 3], [770, 1690, 1.02, -3], [540, 1730, 1.14, 0]].map(([x, y, s, t], i) => <Back key={i} x={x} y={y - 46 * lean + 5 * Math.sin(f / 8 + i * 1.7)} s={s} tilt={t * lean} c={i % 2 ? red : ink} />)}
      </g>
    );
  },
  // The old man on one side, the five he raised on the other. His arrows push them all back.
  (p) => {
    const f = p.frame, SHOT = 160, away = ease(f, SHOT + 8, SHOT + 22), pull = f < SHOT ? ease(f, 20, 56) : 0;
    return (
      <>
        <rect x={0} y={500} width={1080} height={1500} fill={paper} /><Cuts x={330} y={880} from={250} c={ink} n={36} w={9} turn={f * 0.1} /><circle cx={330} cy={880} r={205} fill={red} stroke={ink} strokeWidth={13} />
        <Ground y={1540} />
        <Duryodhana x={118} y={1520} s={0.86} head={{ look: 1, mouth: "smile" }} />
        {[4, 3, 2, 1, 0].map((i) => { const t = pop(f, 62 + 7 * i); return t <= 0 ? null : <g key={i} transform={`translate(${70 * away} 0)`}><Pandava i={i} flip x={[690, 800, 905, 985, 740][i]} y={[1580, 1520, 1590, 1510, 1470][i] + 640 * (1 - t)} s={0.8} lean={-15 * away * (1 - i * 0.12)} head={{ look: 0.9, brow: away > 0.3 ? -1 : 0.5, mouth: away > 0.3 ? "open" : "calm" }} hands={away > 0.3 ? [[-120, -400], [130, -420]] : [[-96, -238], [100, -330]]} /></g>; })}
        <Bhishma x={330} y={1610} s={1.18} head={{ look: 1, brow: 0.55 }} hands={[[-20 - 74 * pull, -392], [160, -392]]} kinds={["fist", "fist"]} hold={[null, <Bow key="b" s={0.98} pull={1.15 * pull} arrow={f < SHOT} />]} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <Fly key={i} from={[560, 1130]} to={[700 + 58 * i, 1330 + 40 * (i % 3)]} t={ramp(f, SHOT + 2 * i, SHOT + 16 + 2 * i)} s={0.8} />)}
      </>
    );
  },
  // Night: their armour on the ground, and the five bowing in his tent.
  (p) => {
    const f = p.frame, bow = ease(f, 66, 90), open = ease(f, 106, 118), talk = Math.abs(Math.sin(f / 2.8));
    return (
      <>
        <rect x={0} y={500} width={1080} height={1500} fill={NIGHT} /><circle cx={150} cy={720} r={74} fill={paper} />
        <path d="M250 1560 L330 880 L700 610 L1070 880 L1150 1560 Z" fill={REDLINES} stroke={paper} strokeWidth={24} strokeLinejoin="round" /><path d="M250 1560 L330 880 L700 610 L1070 880 L1150 1560" fill="none" stroke={ink} strokeWidth={13} strokeLinejoin="round" />
        <path d="M400 1560 C440 1200 520 960 700 860 C880 960 960 1200 1000 1560 Z" fill={ink} stroke={paper} strokeWidth={10} /><path d="M270 884 q43 60 86 0 q43 60 86 0 q43 60 86 0 q43 60 86 0 q43 60 86 0 q43 60 86 0 q43 60 86 0 q43 60 86 0 q43 60 86 0" fill={paper} stroke={ink} strokeWidth={10} /><Ground y={1540} />
        <Lamp x={930} y={1120} s={0.8} frame={f} />
        <Bhishma x={735} y={1580} s={1.12} flip sit head={{ look: 0.9, down: 0.6, brow: -0.3, mouth: open > 0.5 && f < 160 ? "open" : "calm", talk }} hands={open > 0 ? [[mix(-60, -136, open), mix(-252, -300, open)], [mix(60, 140, open), mix(-252, -310, open)]] : [[-60, -252], [60, -252]]} />
        <Sheet transform="translate(96 1600)"><circle r={84} fill={DOTS} /><circle r={30} fill={red} /></Sheet><Sheet transform="translate(196 1640) rotate(-24)"><path d="M-70 40 C-80 -60 80 -60 70 40 Z" fill={paper} /><path d="M0 -40 V-84" stroke={red} strokeWidth={20} strokeLinecap="round" /></Sheet>
        {[0, 1, 2].map((i) => { const come = ease(f, 14 + 9 * i, 62 + 6 * i); return <Pandava key={i} i={i} x={mix(-180, [395, 250, 120][i], come)} y={[1650, 1600, 1560][i]} s={0.84} walk={come < 1 ? f / 3.6 : 0} lean={24 * bow} {...(bow > 0.1 ? PRAY : {})} head={{ look: 0.9, down: bow }} />; })}
      </>
    );
  },
];
