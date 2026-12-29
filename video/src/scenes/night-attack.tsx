// Episode 17, as a block print. Frame numbers follow the narration.
import { Sheet } from "../Paper";
import { Bhishma, Big, Blood, Coronet, Crow, Cuts, Dark, Day, DOTS, Duryodhana, Eyes, Ground, ink, Lady, Leaves, LINES, Lying, Medal, Owl, Pandava, paper, type Q, red, REDDOTS, REDLINES, Rings, Spear, Sword, Tent, Trunk } from "./block-parts";
import { Bow, ease, Figure, Hill, mix, pop, PRAY, ramp } from "./paper-parts";
import type { P } from "./parts";

const talking = (f: number) => Math.abs(Math.sin(f / 2.8));
const Ashwatthama: React.FC<Q> = (q) => <Figure skin={paper} robe={ink} coat={ink} sash={red} {...q} head={{ top: "bun", brow: 0.8, ...q.head }} />;
const Kripa: React.FC<Q> = (q) => <Figure skin={paper} robe={paper} coat={REDLINES} sash={ink} {...q} head={{ top: "bun", hair: LINES, beard: true, brow: -0.4, ...q.head }} />;
const Friend: React.FC<Q> = (q) => <Figure skin={paper} robe={REDDOTS} coat={DOTS} sash={paper} {...q} head={{ top: "band", tache: true, brow: 0.2, ...q.head }} />;
const Zed: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => <>{[0, 1].map((i) => { const t = ((f + i * 25) % 50) / 50, k = 26 + 26 * t; return <path key={i} d={`M${x + 50 * t} ${y - 130 * t} h${k} l${-k} ${k} h${k}`} fill="none" stroke={paper} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" opacity={1 - t} />; })}</>;
const FACES: [number, number, number, number][] = [[210, 1640, 0.62, -7], [560, 1700, 0.7, 4], [890, 1640, 0.62, 8]];

export const nightAttack: ((p: P) => React.ReactNode)[] = [
  // Hook: the winners asleep below, and he rises out of the dark above them. "One man creeps in" begins at IN.
  (p) => {
    const f = p.frame, IN = 53, up = ease(f, IN - 6, IN + 14), near = 1 + 0.0009 * f + 0.05 * Math.exp(-f / 5), br = Math.sin(f / 9);
    return (
      <g transform={`translate(540 1250) scale(${near}) translate(-540 -1250)`}>
        <rect y={400} width={1080} height={1700} fill={ink} /><circle cx={540} cy={890} r={300} fill={red} stroke={paper} strokeWidth={12} />
        <Tent x={150} y={1330} s={0.86} lit={0} c={LINES} /><Tent x={930} y={1330} s={0.86} lit={0} c={REDLINES} />
        <g transform={`translate(0 ${430 * (1 - up)})`}><Big x={540} y={1010} s={0.98} bun hair={ink} robe={ink} look={[Math.sin(f / 7) * 0.8 * up, 0.8]} brow={1} open={1.05} mouth="calm" /><Sheet transform={`translate(${880} 1500) rotate(${-14 + 3 * Math.sin(f / 9)}) scale(1.9)`}><Sword /></Sheet></g>
        {up < 0.5 ? <Eyes x={540} y={1395} s={1.7 * (1 - up)} look={0} open={(f % 40) < 4 ? 0.1 : 1} /> : null}
        <path d="M-40 1560 C200 1500 420 1580 560 1540 C760 1500 940 1580 1140 1520 V2100 H-40 Z" fill={DOTS} stroke={paper} strokeWidth={12} />
        {FACES.map(([x, y, s, a], i) => <Big key={i} x={x} y={y + 7 * Math.sin(f / 9 + i)} s={s} tilt={a} crown={i === 1} tache={i !== 1} robe={[LINES, paper, REDLINES][i]} open={0} brow={-0.2} mouth={br > 0 && i === 1 ? "open" : "calm"} talk={0.1} />)}
        <Zed x={690} y={1440} f={f} /><Zed x={330} y={1410} f={f + 13} />
      </g>
    );
  },
  // Who he is; the lost war; the three who are left.
  (p) => {
    const f = p.frame;
    if (f < 56) return <><Blood x={540} y={1050} frame={f} c={ink} /><Big x={540} y={1070} s={1.2} bun robe={ink} look={[0, 0]} brow={0.7} mouth="sad" /></>;
    const three = f >= 104;
    return (
      <><Dark x={820} y={750} r={100} c={red} /><Ground y={1570} />
        {[[110, -20], [260, 14], [860, 22], [980, -16], [420, -30], [700, 32]].map(([x, a], i) => <Sheet key={i} transform={`translate(${x} ${1620 + 34 * (i % 3)}) rotate(${a})`}><path d="M-6 0 V-330 H6 V0 Z" fill={paper} /><path d="M6 -330 L150 -300 L112 -256 L140 -206 L6 -226 Z" fill={i % 2 ? red : LINES} /></Sheet>)}
        {three ? <>{pop(f, 112) > 0 ? <Kripa x={270} y={1700 + 600 * (1 - pop(f, 112))} s={1.24} head={{ look: 0.7 }} /> : null}{pop(f, 120) > 0 ? <Friend x={820} y={1700 + 600 * (1 - pop(f, 120))} s={1.24} flip head={{ look: 0.7 }} /> : null}</> : null}
        <Ashwatthama x={540} y={three ? 1780 : 1720} s={three ? 1.5 : 1.36} head={{ look: 0, down: three ? 0 : 0.8, mouth: "sad", brow: three ? 0.7 : -0.5 }} hands={[[-90, -240], [110, -260]]} kinds={["fist", "fist"]} hold={[null, <Sword key="s" turn={150} s={0.8} />]} /></>
    );
  },
  // What was done to them: his father, then his king.
  (p) => {
    const f = p.frame, a = pop(f, 2), b = pop(f, 105), big = 1 - ease(f, 92, 106), sw = ease(f, 66, 82);
    return (
      <>
        <Dark r={0} />
        <Medal id="father" x={400 + 140 * big} y={920 + 300 * big} r={300} t={Math.min(1.04, a) * (1 + 0.42 * big)} c={red}><Cuts x={0} y={0} from={250} n={26} /><Bhishma x={-20} y={300} s={0.98} kneel head={{ eyes: 0.1, brow: -0.3 }} {...PRAY} /><Sheet transform={`translate(${mix(60, 190, ease(f, 58, 70))} ${mix(60, 250, ease(f, 58, 70))}) rotate(${mix(10, 80, ease(f, 58, 70))}) scale(.8)`}><Bow /></Sheet><Sheet transform={`translate(230 -120) rotate(${mix(20, -64, sw)}) scale(.95)`}><Sword /></Sheet></Medal>
        <Medal id="king" x={690} y={1520} r={300} t={Math.min(1.04, b)}><Cuts x={0} y={0} from={250} n={26} c={ink} w={9} /><g transform={`rotate(${-24 * ease(f, 122, 140)} 60 280)`}><Duryodhana x={40} y={300} s={0.96} head={{ brow: -1, mouth: "open", talk: 0.6 }} hands={[[-130, -400], [130, -420]]} /></g><path d={`M-280 110 L${mix(-280, 20, ease(f, 118, 128))} 150`} stroke={ink} strokeWidth={26} strokeLinecap="round" /><circle cx={mix(-280, 20, ease(f, 118, 128))} cy={152} r={58} fill={LINES} stroke={ink} strokeWidth={10} /></Medal>
      </>
    );
  },
  // Awake under a tree. An owl comes down on the sleeping crows.
  (p) => {
    const f = p.frame, dive = ramp(f, 52, 92), see = f > 132, hits = [92, 102, 112], crows: [number, number, boolean][] = [[250, 900, false], [470, 850, false], [690, 900, true]];
    const ox = f < 92 ? mix(1250, 330, dive) : mix(330, 760, ramp(f, 92, 116)), oy = f < 92 ? mix(520, 820, dive * dive) : 800 - 70 * Math.sin(((f - 92) / 24) * Math.PI);
    if (see) { const k = ease(f, 134, 146); return <><Dark plain r={0} /><Cuts x={540} y={1060} from={430} turn={f * 0.15} /><Big x={540} y={1130} s={1.18} bun robe={ink} look={[0, -1 + k]} brow={0.4 + 0.5 * k} open={0.9 + 0.3 * k} mouth={k > 0.6 ? "smile" : "calm"} /><Owl x={540} y={690} s={0.62} flap={0.2 * Math.sin(f / 5)} /></>; }
    return (
      <><Dark x={890} y={720} r={86} /><Trunk x={960} y={1700} w={190} h={1300} /><path d="M930 1040 C740 960 480 960 130 990" fill="none" stroke={paper} strokeWidth={56} strokeLinecap="round" /><path d="M930 1040 C740 960 480 960 130 990" fill="none" stroke={ink} strokeWidth={38} strokeLinecap="round" /><Leaves x={120} y={1000} s={0.9} /><Leaves x={870} y={860} s={1} /><Ground y={1580} />
        {crows.map(([x, y, fl], i) => { const t = ramp(f, hits[i], hits[i] + 30); return <g key={i}><Crow x={x - 40 * t} y={y + 44 + 740 * t * t} s={1.05} flip={fl} turn={160 * t} wing={t > 0 ? 0.6 : 0} />{t > 0 && t < 1 ? [0, 1, 2, 3].map((j) => <path key={j} transform={`translate(${x + (j - 1.5) * 70 * (0.5 + t)} ${y + 260 * t + 24 * j}) rotate(${60 * j + 200 * t})`} d="M0 -32 C16 -10 14 18 0 32 C-14 18 -16 -10 0 -32 Z" fill={ink} stroke={paper} strokeWidth={6} />) : null}</g>; })}
        {f > 46 ? <Owl x={ox} y={oy} s={0.92} flap={Math.sin(f / 2.4)} turn={f < 92 ? -12 : 8} /> : null}
        <Lying x={210} y={1660} s={1.2}><Ashwatthama x={0} y={0} head={{ eyes: 1, look: -0.2, down: -0.5, brow: 0.2 }} /></Lying></>
    );
  },
  // Kripa begs him to wait for the morning.
  (p) => {
    const f = p.frame, sleep = pop(f, 84) * (1 - ease(f, 146, 154)), day = ease(f, 154, 178);
    return (
      <>
        <Dark r={0} />{day > 0 ? <><Cuts x={540} y={1560} from={330} turn={f * 0.15} /><circle cx={540} cy={mix(1900, 1240, day)} r={250} fill={red} stroke={paper} strokeWidth={12} /></> : null}<Ground y={1570} />
        <Ashwatthama x={810} y={1690} s={1.38} flip lean={-4} head={{ look: f < 90 ? -0.5 : 0.8, mouth: "calm", brow: 0.9 }} hands={[[-90, -240], [116, -270]]} kinds={["fist", "fist"]} hold={[null, <Sword key="s" turn={24} s={0.82} />]} />
        <Kripa x={300} y={1710} s={1.4} lean={5} head={{ look: 0.9, mouth: "open", talk: talking(f), brow: -0.9 }} hands={day > 0.3 ? [[-96, -238], [150, -430]] : [[40, -330], [150, -330]]} />
        <Medal id="asleep" x={600} y={775} r={200} t={0.92 * sleep} c={red}>{[[-90, 40, 0.4, -6], [100, 60, 0.4, 7]].map(([x, y, s, a], i) => <Big key={i} x={x} y={y} s={s} tilt={a} crown={i === 0} tache={i === 1} robe={i ? LINES : DOTS} open={0} />)}<Zed x={-20} y={-80} f={f} /></Medal>
      </>
    );
  },
  // One red stain on a white sheet.
  (p) => {
    const f = p.frame, stain = ease(f, 104, 134), wave = (i: number) => 10 * Math.sin(f / 9 + i);
    if (f < 66) return <><Dark r={0} /><Big x={540} y={1070} s={1.18} hair={paper} bun beard robe={REDLINES} look={[0.6, 0]} brow={-0.8} mouth="open" talk={talking(f)} /></>;
    return (
      <><Dark r={0} /><path d="M-40 700 H1140" stroke={paper} strokeWidth={20} /><path d="M-40 700 H1140" stroke={red} strokeWidth={8} />
        <path d={`M110 690 H970 C${985 + wave(0)} 1000 ${950 + wave(1)} 1300 ${980 + wave(2)} 1700 C820 ${1740 + wave(1)} 700 ${1670 + wave(3)} 540 ${1710 + wave(2)} C380 ${1750 + wave(0)} 260 ${1670 + wave(1)} 100 ${1706 + wave(4)} C${130 + wave(2)} 1300 ${90 + wave(3)} 1000 110 690 Z`} fill={paper} stroke={ink} strokeWidth={14} />
        <g fill="none" stroke={ink} strokeWidth={7} strokeLinecap="round">{[230, 400, 690, 860].map((x, i) => <path key={x} d={`M${x} 730 C${x + 18 + wave(i)} 1000 ${x - 22 + wave(i + 1)} 1250 ${x + 8} ${1520 + 40 * (i % 2)}`} />)}</g>{[180, 540, 900].map((x) => <Sheet key={x} transform={`translate(${x} 690)`}><path d="M-13 -40 H13 V40 H-13 Z" fill={red} /></Sheet>)}
        {stain > 0 ? <g transform={`translate(540 1180) scale(${stain})`} fill={red}><path d="M-20 -230 C90 -260 130 -170 210 -130 C290 -80 240 20 250 110 C240 210 130 200 60 250 C-30 290 -110 230 -190 190 C-280 130 -230 30 -250 -50 C-240 -160 -130 -200 -20 -230 Z" /><circle cx={300} cy={-160} r={30} /><circle cx={-290} cy={150} r={24} /><circle cx={200} cy={290} r={34} /><path d="M40 230 V390 q14 34 28 0 V220 Z M-90 210 V310 q12 28 24 0 V210 Z" /></g> : null}</>
    );
  },
  // His answer.
  (p) => {
    const f = p.frame, close = ease(f, 104, 116);
    return <><Blood x={540} y={1070} frame={f} from={360 - 60 * close} /><Big x={540} y={1080} s={1.16 + 0.22 * close} bun robe={ink} look={[0.7 * (1 - close), 0]} brow={1} open={1.05 + 0.1 * close} mouth={f < 150 ? (f > 68 && f < 104 ? "teeth" : "open") : "sad"} talk={talking(f)} tilt={-3 + 3 * close} /></>;
  },
  // The camp: he goes in, and the lamps go out one by one. Kripa holds the gate.
  (p) => {
    const f = p.frame, OUT = [62, 96, 106, 116, 126, 136], T: [number, number, number, string][] = [[540, 1220, 0.72, REDLINES], [220, 1200, 0.6, LINES], [870, 1200, 0.6, DOTS], [180, 1540, 0.86, REDDOTS], [560, 1580, 0.94, LINES], [930, 1550, 0.86, REDLINES]];
    if (f >= 157) { const bar = ease(f, 206, 216), try1 = Math.sin(f / 4); return (
      <><rect y={480} width={1080} height={1500} fill={red} /><Cuts x={540} y={1100} from={300} c={ink} turn={f * 0.12} /><Sheet><path d="M36 1700 V820 H300 V1700 Z M1044 1700 V820 H780 V1700 Z M0 820 H330 V750 H0 Z M750 820 H1080 V750 H750 Z" fill={LINES} /></Sheet>
        <path d="M300 1700 V980 C360 820 720 820 780 980 V1700 Z" fill={ink} stroke={paper} strokeWidth={12} />{bar > 0 ? [[430, 1060], [640, 1010], [560, 1190]].map(([x, y], i) => <Eyes key={i} x={x} y={y} s={1.3} look={try1 * 0.6} open={1.1} />) : null}
        <Ground y={1680} /><Kripa x={540} y={1790} s={1.52} head={{ look: 0, brow: 0.6, mouth: "sad" }} hands={[[mix(-90, -130, bar), mix(-260, -330, bar)], [mix(90, 130, bar), mix(-260, -330, bar)]]} kinds={["fist", "fist"]} />
        <Sheet transform={`translate(${mix(330, 540, bar)} ${mix(1390, 1290, bar)}) rotate(${mix(-3, 90, bar)}) scale(${1.45})`}><Spear /></Sheet></>
    ); }
    const step = f < 62 ? ramp(f, 4, 50) : 1, k = f < 62 ? [mix(80, 420, step), 1760, 1.2] : f < 96 ? [430, 1330, 0.7] : [mix(140, 940, ramp(f, 96, 146)), 1730, 1.05];
    return (
      <><Dark x={860} y={700} r={80} c={red} /><Ground y={1180} />{T.map(([x, y, s, c], i) => <g key={i}><Tent x={x} y={y} s={s} c={c} lit={f < OUT[i] ? 1 : 0} />{f >= OUT[i] && f < OUT[i] + 9 ? <path d={`M${x - 130 * s} ${y - 40} L${x + 130 * s} ${y - 300 * s}`} stroke={red} strokeWidth={26} strokeLinecap="round" /> : null}</g>)}
        <Ashwatthama x={k[0]} y={k[1]} s={k[2]} walk={f / 3.4} lean={12} head={{ look: 1, brow: 1 }} hands={[[-96, -260], [146, -360]]} kinds={["fist", "fist"]} hold={[null, <Sword key="s" turn={40 + 24 * Math.sin(f / 4)} s={0.95} />]} /></>
    );
  },
  // The five were away. Five small lamps go out.
  (p) => {
    const f = p.frame, lamps = f >= 75, out = [122, 128, 134, 140, 146], bow = ease(f, 128, 150);
    if (!lamps) return <><Day x={540} y={840} r={210} frame={f} /><Hill d="M-40 1500 C260 1250 760 1240 1140 1480 V1960 H-40 Z" c={ink} />{[0, 1, 2, 3, 4].map((i) => { const t = pop(f, 34 + 3 * i); return t > 0 ? <Pandava key={i} i={i} x={[540, 370, 720, 220, 870][i]} y={[1430, 1420, 1420, 1450, 1450][i] + 300 * (1 - t)} s={0.86} flip={i % 2 === 1} head={{ look: 0.8, brow: -0.2 }} /> : null; })}<Ground y={1620} /></>;
    return (
      <><Dark plain r={0} />{[0, 1, 2, 3, 4].map((i) => { const x = 160 + 190 * i, lit = f < out[i]; return <g key={i}>{lit ? <circle cx={x} cy={930} r={105} fill={red} opacity={0.75} /> : <path d={`M${x} 960 q${16 * Math.sin(f / 5 + i)} -40 0 -80 q-22 -40 6 -80`} fill="none" stroke={paper} strokeWidth={7} strokeLinecap="round" opacity={0.7} />}<g transform={`translate(${x} 1020) scale(.62)`} stroke={ink} strokeWidth={11}><path d="M-120 0 C-100 84 100 84 120 0 Z" fill={paper} />{lit ? <><path d={`M0 -6 C-46 -36 -30 -84 ${6 * Math.sin(f / 2.4 + i)} -150 C34 -84 46 -36 0 -6 Z`} fill={paper} /></> : null}</g><Coronet x={x} y={1190} s={0.4} /></g>; })}
        <Lady x={540} y={1920} s={1.5} lean={0} tilt={10 * bow} head={{ look: 0, down: 0.8, eyes: 1 - 0.85 * bow, brow: -1, mouth: f > 118 ? "open" : "sad", talk: 0.7 }} hands={[[mix(-70, -34, bow), mix(-300, -440, bow)], [mix(70, 34, bow), mix(-300, -440, bow)]]} /></>
    );
  },
  // Two halves of the same face.
  (p) => {
    const f = p.frame, side = Math.sin(f / 12);
    return <><rect y={480} width={540} height={1500} fill={paper} /><Cuts x={540} y={1060} from={410} c={ink} w={9} turn={f * 0.1} /><rect x={540} y={480} width={540} height={1500} fill={red} /><Big x={540} y={1070} s={1.18} bun robe={ink} look={[0.9 * side, 0]} brow={0.7} /><Sheet transform="translate(540 1960) scale(1.8)"><Sword /></Sheet></>;
  },
  // Next: an arrow sent towards a sound.
  (p) => {
    const f = p.frame, SHOT = 104, pull = f < SHOT ? ease(f, 20, 60) : 0, fly = ramp(f, SHOT, SHOT + 22);
    return (
      <>
        <Dark x={220} y={730} r={84} c={red} /><Trunk x={90} y={1640} w={150} /><Trunk x={1000} y={1640} w={150} /><Leaves x={90} y={890} /><Leaves x={990} y={800} s={1.1} /><Ground y={1590} />
        {f < SHOT + 22 ? <Rings x={860} y={1300} frame={f} /> : null}
        <Figure x={350} y={1700} s={1.44} skin={paper} robe={REDLINES} coat={DOTS} sash={red} head={{ top: "crown", eyes: 0.1, look: 1, brow: 0.3 }} hands={[[-20 - 74 * pull, -392], [160, -392]]} kinds={["fist", "fist"]} hold={[null, <Bow key="b" pull={1.15 * pull} arrow={f < SHOT} />]} />
        {fly > 0 && fly < 1 ? <Sheet transform={`translate(${mix(560, 900, fly)} ${mix(1150, 1290, fly)}) rotate(18)`}><path d="M-120 0 H90" stroke={paper} strokeWidth={9} /><path d="M70 -20 L124 0 L70 20 Z" fill={red} /></Sheet> : null}
        {f > SHOT + 22 ? <Eyes x={860} y={1300} s={1.6} open={1.2 - ramp(f, SHOT + 50, SHOT + 74) * 1.2} look={-0.8} /> : null}
      </>
    );
  },
];
