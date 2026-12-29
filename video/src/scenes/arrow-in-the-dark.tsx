// Episode 18, as a block print. Frame numbers follow the narration.
import { Sheet } from "../Paper";
import { Big, Blood, Burst, Cuts, Dark, Day, DOTS, Demon, Eyes, Ground, Hermit, ink, Jar, Lady, Lamp, Leaves, LINES, Lying, Medal, paper, type Q, red, REDDOTS, REDLINES, Rings, Stuck, Sword, Trunk, Water } from "./block-parts";
import { Bow, ease, Elephant, Figure, Hut, mix, pop, PRAY, ramp, type XY } from "./paper-parts";
import type { P } from "./parts";

const talking = (f: number) => Math.abs(Math.sin(f / 2.8)), fist = ["fist", "fist"] as ["fist", "fist"], one = ["open", "fist"] as ["open", "fist"];
const Prince: React.FC<Q> = (q) => <Figure skin={paper} robe={REDLINES} coat={DOTS} sash={red} {...q} head={{ tache: true, ...q.head }} />;
const OldKing: React.FC<Q> = (q) => <Figure skin={paper} robe={REDLINES} coat={DOTS} sash={red} {...q} head={{ hair: LINES, beard: true, brow: -0.8, mouth: "sad", ...q.head }} />;
const Boy: React.FC<Q> = (q) => <Figure skin={paper} robe={LINES} sash={red} {...q} head={{ top: "bun", brow: -0.7, ...q.head }} />;
// His blind parents: their eyes never open.
const Father: React.FC<Q> = (q) => <Figure skin={paper} robe={paper} coat={LINES} sash={ink} {...q} head={{ top: "bun", hair: LINES, beard: true, brow: -0.4, ...q.head, eyes: 0.1 }} />;
const Mother: React.FC<Q> = (q) => <Lady robe={LINES} {...q} head={{ cloth: paper, hair: ink, brow: -0.5, ...q.head, eyes: 0.1 }} />;
const Rama: React.FC<Q> = (q) => <Figure skin={paper} robe={DOTS} sash={red} {...q} head={{ top: "bun", ...q.head }} />;
const Bank: React.FC<{ y: number; frame: number }> = ({ y, frame }) => <><Water y={y + 90} frame={frame} /><path d={`M-40 ${y} C200 ${y - 20} 420 ${y + 20} 560 ${y + 70} C640 ${y + 110} 500 ${y + 190} 300 ${y + 220} C120 ${y + 250} -40 ${y + 300} -40 ${y + 330} Z`} fill={LINES} stroke={ink} strokeWidth={13} /></>;
const Woods: React.FC = () => <><Trunk x={70} y={1620} w={140} /><Trunk x={1010} y={1560} w={130} /><Leaves x={70} y={830} s={1.1} /><Leaves x={1000} y={760} s={1.15} /></>;

export const arrowInTheDark: ((p: P) => React.ReactNode)[] = [
  // Hook: only the arrow, rushing through black. "A boy falls" begins at FALL.
  (p) => {
    const f = p.frame, FALL = 54, x = mix(-260, 330, 1 - (1 - ramp(f, 0, 46)) ** 2) + (f > 46 ? (f - 46) * 110 : 0), sh = 5 * Math.sin(f * 1.7);
    if (f < FALL) return (
      <><rect y={400} width={1080} height={1600} fill={ink} />
        {Array.from({ length: 22 }, (_, i) => { const y = 610 + i * 60, len = 160 + ((i * 97) % 260), a = 1500 - ((f * (46 + (i % 5) * 9) + i * 331) % 2100); return <path key={i} d={`M${a} ${y + 14 * Math.sin(i)} h${len}`} stroke={i % 6 === 2 ? red : paper} strokeWidth={5 + (i % 3) * 4} strokeLinecap="round" />; })}
        <Eyes x={890} y={1130} s={1.5} look={-1} open={f > 26 ? 1.3 : 0} />
        <g transform={`translate(${x} ${1140 + sh}) rotate(${0.6 * sh})`}><Sheet transform="scale(2.6)"><path d="M-150 -7 H200 V7 H-150 Z" fill={paper} /><path d="M184 -38 L290 0 L184 38 L206 0 Z" fill={red} /><path d="M-160 -8 L-206 -44 H-120 L-86 -8 Z M-160 8 L-206 44 H-120 L-86 8 Z" fill={REDLINES} /></Sheet></g></>
    );
    const t = ease(f, FALL + 6, FALL + 24), jar = ramp(f, FALL + 4, FALL + 28);
    return (
      <><Blood x={600} y={1010} from={300} frame={f} c={ink} /><Water y={1560} frame={f} />
        <g transform={`translate(${mix(540, 960, t)} ${mix(1660, 1700, t)}) rotate(${-72 * t})`}><Boy x={0} y={0} s={1.62} head={{ look: -0.6, brow: -1, mouth: "open", talk: 1, eyes: 1.15 - 0.2 * t }} hands={[[-130, -400], [140, -420]]} /><Stuck x={-10} y={-520} a={190} s={1.25} /></g>
        <Sheet transform={`translate(${mix(770, 560, jar)} ${mix(1100, 1770, jar * jar)}) rotate(${-300 * jar})`}><Jar s={1.2} /></Sheet>{jar < 1 ? [0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${mix(770, 480 + 90 * i, jar)} ${mix(1080, 1380, jar * jar) - 120 * Math.sin(Math.PI * jar) * (1 + (i % 2) * 0.4)}) scale(1.7)`} d="M0 -14 C9 0 8 11 0 11 C-8 11 -9 0 0 -14 Z" fill={paper} stroke={ink} strokeWidth={4} />) : null}
        <Burst x={530} y={1110} t={ramp(f, FALL - 1, FALL + 13)} s={1.5} /></>
    );
  },
  // The proud young prince: he shoots with his eyes shut.
  (p) => {
    const f = p.frame, ear = f >= 114, rama = pop(f, 60) * (1 - ease(f, 106, 114)), pull = ease(f, 176, 200);
    if (ear) return (
      <><Dark plain r={0} />{f < 176 ? <Rings x={1000} y={1090} frame={f} r={420} n={4} /> : <Rings x={1000} y={1090} frame={f} r={200} />}
        <Big x={430} y={1100} s={1.14} crown tache robe={DOTS} look={[1, 0]} open={1 - ease(f, 124, 136) * 0.95} brow={0.1} mouth="smile" tilt={5} />
        <g transform={`translate(${mix(-700, 0, ease(f, 172, 184))} 0)`}><Sheet transform={`translate(${620 - 110 * pull} 1610) rotate(-8) scale(1.9)`}><path d="M-300 -7 H200 V7 H-300 Z" fill={paper} /><path d="M184 -34 L270 0 L184 34 Z" fill={red} /></Sheet></g></>
    );
    return (
      <><Dark x={540} y={760} r={130} c={red} /><Woods /><Ground y={1580} /><Prince x={mix(560, 400, Math.min(1, rama))} y={1710} s={1.5} head={{ look: 0.6, mouth: "smile", brow: 0.3 }} hands={[[-96, -250], [130, -340]]} kinds={one} hold={[null, <Bow key="b" />]} />
        <Medal id="son" x={790} y={880} r={190} t={rama}><Cuts x={0} y={0} from={170} n={22} c={red} w={8} /><Rama x={0} y={250} s={0.72} head={{ mouth: "smile" }} /></Medal></>
    );
  },
  // He heard an elephant drinking. It was a boy with a jar.
  (p) => {
    const f = p.frame, real = f >= 45, home = pop(f, 134);
    return (
      <>
        <Dark x={250} y={740} r={90} /><Trunk x={1010} y={1560} w={130} /><Leaves x={1000} y={780} s={1.1} /><Bank y={1480} frame={f} />
        {real ? <><g transform={`translate(${home > 0.2 ? 300 : 420} 1640) rotate(-6)`}><Boy x={0} y={0} s={1.46} kneel head={{ look: 0.4, down: -0.4, mouth: "sad", brow: -1 }} hands={[[-20, -330], [140, -270]]} kinds={one} /><Stuck x={-66} y={-350} a={190} s={1.1} /></g><Sheet transform="translate(690 1650) rotate(64)"><Jar s={1.25} /></Sheet><path d="M740 1690 q50 20 110 6" fill="none" stroke={paper} strokeWidth={12} strokeLinecap="round" /></>
          : <g opacity={1 - ease(f, 38, 45)}><Elephant x={430} y={1620} s={1.95} walk={0.4} trunk={-0.2} /></g>}
        <Burst x={520} y={1330} t={ramp(f, 43, 56)} s={1.5} />
        <Medal id="blind" x={730} y={950} r={255} t={home} c={red}><Father x={-88} y={300} s={0.86} sit /><Mother x={100} y={290} s={0.8} /></Medal>
      </>
    );
  },
  // The boy's question. One arrow, three lives.
  (p) => {
    const f = p.frame, three = f >= 148, wait = pop(f, 76) * (three ? 0 : 1), b = Math.min(1, wait);
    if (three) { const t = ease(f, 158, 172); return (
      <><Blood x={540} y={1080} from={300} frame={f} /><Ground y={1600} /><g transform={`rotate(${2 * t * Math.sin(f / 1.6) * Math.exp(-(f - 172 > 0 ? f - 172 : 0) / 8)} 540 1700)`}><Boy x={250} y={1720} s={1.3} head={{ eyes: 0.6 }} /><Father x={550} y={1740} s={1.36} /><Mother x={850} y={1720} s={1.26} /></g>
        <g transform={`translate(${mix(-1300, 0, t)} 0)`}><Sheet><path d="M60 1290 H960 V1312 H60 Z" fill={paper} /><path d="M930 1246 L1040 1301 L930 1356 L956 1301 Z" fill={ink} /><path d="M60 1290 L10 1246 H100 L140 1290 Z M60 1312 L10 1356 H100 L140 1312 Z" fill={ink} /></Sheet></g></>
    ); }
    return (
      <><Dark r={0} /><Big x={mix(540, 350, b)} y={mix(1080, 1330, b)} s={mix(1.2, 0.94, b)} bun robe={LINES} look={[b > 0.5 ? 0.7 : 0, b > 0.5 ? -0.7 : 0]} brow={-1} mouth="open" talk={talking(f)} tears={ramp(f, 4, 40)} />
        <Medal id="waiting" x={690} y={890} r={280} t={wait} c={red}><Hut x={60} y={210} s={0.66} /><Father x={-110} y={300} s={0.84} sit head={{ look: 0.8, mouth: f > 118 ? "open" : "calm", talk: 0.1 }} /><Mother x={110} y={306} s={0.78} head={{ look: 0.8 }} hands={f > 118 ? [[-60, -300], [60, -440]] : [[-70, -250], [70, -250]]} /></Medal></>
    );
  },
  // The boy dies. The prince carries the jar home, and the father hears steps.
  (p) => {
    const f = p.frame, go = f >= 40;
    if (!go) return <><Dark plain r={0} /><Big x={540} y={1080} s={1.2} bun robe={LINES} look={[0, 0.4]} open={1 - ease(f, 10, 28)} brow={-0.6} mouth="calm" /></>;
    const walk = ramp(f, 40, 150), there = f >= 127, hear = ease(f, 132, 144), open = ease(f, 180, 194);
    if (!there) return <><Dark x={840} y={740} r={96} c={red} /><Woods /><Ground y={1580} /><Prince x={mix(300, 700, walk)} y={1710} s={1.5} walk={f / 5} lean={8} head={{ look: 0.4, down: 0.9, brow: -1, mouth: "sad" }} hands={[[20, -270], [78, -262]]} hold={[null, <Jar key="j" s={0.86} />]} /></>;
    return (
      <><Dark x={160} y={730} r={80} c={red} /><Hut x={740} y={1600} s={1.5} /><Ground y={1590} /><Prince x={mix(-60, 140, ramp(f, 127, 170))} y={1700} s={1.2} walk={f < 170 ? f / 5 : 0} head={{ look: 1, brow: -1, mouth: "sad" }} hands={[[20, -270], [78, -262]]} hold={[null, <Jar key="j" s={0.86} />]} />{f < 178 ? <Rings x={210} y={1700} frame={f} r={200} /> : null}
        <Father x={560} y={1760} s={1.38} flip lean={8 * hear} tilt={-10 * hear * (1 - open)} head={{ look: 0.9, mouth: f > 182 ? "open" : hear > 0.5 ? "smile" : "calm", talk: talking(f), brow: -0.6 }} hands={[[mix(-90, -100, open), mix(-240, -340, open)], [mix(90, 160, open), mix(-240, -380, open)]]} /><Mother x={870} y={1740} s={1.24} flip head={{ look: 0.9, mouth: hear > 0.5 ? "smile" : "calm" }} /></>
    );
  },
  // He kneels and tells them.
  (p) => {
    const f = p.frame, know = ease(f, 40, 64), beg = ease(f, 122, 136);
    return (
      <>
        <Dark r={0} /><Hut x={760} y={1580} s={1.4} /><Ground y={1580} />
        <Father x={680} y={1740} s={1.36} flip head={{ look: 0.8, brow: -0.4 - 0.6 * know, mouth: know > 0.4 ? "open" : "smile", talk: 0.8 }} hands={know > 0.4 ? [[-70, -330], [60, -330]] : [[-100, -340], [160, -380]]} /><Mother x={930} y={1720} s={1.22} flip lean={-6 * know} head={{ look: 0.8, brow: -1, mouth: know > 0.4 ? "open" : "smile", talk: 1 }} hands={know > 0.4 ? [[-30, -420], [30, -420]] : [[-80, -250], [80, -250]]} />
        <Prince x={270} y={1790} s={1.36} kneel lean={16 * beg} head={{ look: 0.9, down: beg, brow: -1, mouth: "open", talk: talking(f) }} {...PRAY} /><Sheet transform="translate(470 1770)"><Jar s={1.15} /></Sheet>
      </>
    );
  },
  // The father's judgment, and his curse.
  (p) => {
    const f = p.frame, curse = ease(f, 116, 128);
    return (
      <>
        {curse > 0.5 ? <Blood x={540} y={1020} frame={f} /> : <Dark r={0} />}
        <Big x={540} y={1020 - 20 * curse} s={1.08 + 0.1 * curse} hair={paper} bun beard robe={LINES} open={0} brow={-0.5 + 1.4 * curse} mouth="open" talk={talking(f)} />
        <g transform={`translate(0 ${60 * (1 - pop(f, 2))})`}><Prince x={250} y={1950} s={1.0} kneel head={{ look: 0.6, down: -0.9, brow: -1, mouth: curse > 0.5 ? "open" : "sad", talk: 0.6 }} {...PRAY} /></g>
        {curse > 0 ? <g transform={`translate(${mix(1300, 850, curse)} 1560)`} stroke={ink} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M120 420 C80 300 60 200 40 130 L-70 150 C-70 260 -50 360 -30 420 Z" fill={LINES} /><path d="M-76 150 C-120 60 -110 0 -70 -30 L-250 -90 C-284 -104 -270 -146 -236 -138 L-40 -90 L-20 -96 C30 -96 70 -50 60 20 L46 134 Z" fill={paper} /><path d="M-66 10 h50 M-60 46 h50 M-52 82 h48" fill="none" strokeWidth={9} /></g> : null}
      </>
    );
  },
  // Years later. Rama walks away, and the old king remembers.
  (p) => {
    const f = p.frame, old = f >= 40, go = ramp(f, 44, 150), mem = pop(f, 105);
    return (
      <>
        <Day x={270} y={820} r={150} frame={f} /><path d="M-40 1400 C200 1330 420 1350 620 1420 V1960 H-40 Z" fill={LINES} stroke={ink} strokeWidth={13} />
        {[60, 190, 330].map((x, i) => <g key={x}><Trunk x={x} y={1420 - 20 * i} h={300} w={46} /><Leaves x={x} y={1100 - 20 * i} s={0.72} c={i % 2 ? red : ink} /></g>)}
        <Rama x={mix(560, 200, go)} y={mix(1640, 1470, go)} s={mix(0.98, 0.46, go)} flip walk={f / 4} robe={LINES} head={{ look: 0.6 }} />
        <path d="M620 480 H1080 V1960 H620 Z" fill={REDDOTS} stroke={ink} strokeWidth={14} /><path d="M690 1960 V960 C730 800 970 800 1010 960 V1960 Z" fill={ink} stroke={paper} strokeWidth={12} />
        {old ? <OldKing x={850} y={1800} s={1.3} flip head={{ look: 0.9, down: mem > 0.3 ? -0.6 : 0.2 }} hands={mem > 0.3 ? [[-60, -330], [56, -330]] : [[-90, -240], [150, -400]]} /> : null}<path d="M660 1640 H1044 V1740 H660 Z" fill={paper} stroke={ink} strokeWidth={13} />
        <Medal id="then" x={360} y={900} r={240} t={mem} c={ink}><Eyes x={90} y={0} s={1.2} look={-1} open={1.2} /><Sheet transform={`translate(${mix(-260, -60, ease(f, 112, 150))} 0) scale(1.1)`}><path d="M-120 -5 H100 V5 H-120 Z" fill={paper} /><path d="M90 -24 L150 0 L90 24 Z" fill={red} /></Sheet></Medal>
      </>
    );
  },
  // He tells his queen, and the lamp goes out.
  (p) => {
    const f = p.frame, die = ease(f, 78, 96);
    return (
      <>
        <Dark r={0} /><path d="M640 640 H940 V1010 H640 Z" fill={die > 0.5 ? ink : red} stroke={paper} strokeWidth={14} /><path d="M790 640 V1010 M640 820 H940" stroke={paper} strokeWidth={12} />
        <Ground y={1640} /><Sheet><path d="M60 1500 H900 V1590 H60 Z M90 1590 H150 V1740 H90 Z M810 1590 H870 V1740 H810 Z" fill={REDLINES} /><path d="M90 1500 C70 1400 230 1390 260 1500 Z" fill={paper} /></Sheet>
        <Lying x={820} y={1420} s={1.18} flip><OldKing x={0} y={0} head={{ eyes: 1 - 0.95 * die, look: 0.6, mouth: f < 64 ? "open" : "calm", talk: talking(f) }} hands={[[-96, -238], [mix(150, 96, die), mix(-330, -238, die)]] as [XY, XY]} /></Lying>
        <Lady x={520} y={1880} s={1.36} flip robe={DOTS} tilt={8 * die} head={{ look: 0.8, down: 0.4, brow: -1, eyes: 1 - 0.7 * die }} hands={[[-60, -300], [60, -330]]} />
        {die < 0.6 ? <Lamp x={960} y={1230} s={0.95} frame={f} /> : <g transform="translate(960 1230) scale(.95)" stroke={ink} strokeWidth={10} strokeLinejoin="round"><path d="M-12 40 H12 L20 420 H-20 Z M-70 420 H70 V452 H-70 Z" fill={paper} /><path d="M-96 0 C-80 60 80 60 96 0 Z" fill={paper} /><path d={`M0 -14 q${24 * Math.sin(f / 6)} -60 0 -120 q-26 -60 8 -120`} fill="none" stroke={paper} strokeWidth={8} strokeLinecap="round" /></g>}
      </>
    );
  },
  // His face, and the arrow he cannot take back.
  (p) => {
    const f = p.frame;
    return <><rect y={480} width={1080} height={1500} fill={ink} /><Cuts x={540} y={1050} from={410} turn={f * 0.12} /><Big x={540} y={1050} s={1.14} crown tache robe={DOTS} look={[0, f < 40 ? 0.9 : 0]} brow={-1} mouth="sad" tears={ramp(f, 30, 80)} /><Sheet transform={`translate(560 1720) rotate(${-7 + 2 * Math.sin(f / 9)}) scale(2.3)`}><path d="M-170 -7 H170 V7 H-170 Z" fill={paper} /><path d="M156 -32 L240 0 L156 32 Z" fill={red} /><path d="M-170 -8 L-206 -38 H-130 L-100 -8 Z M-170 8 L-206 38 H-130 L-100 8 Z" fill={REDLINES} /></Sheet></>;
  },
  // Next: the ten-headed king, and a hermit with no way out.
  (p) => {
    const f = p.frame, sword = ease(f, 104, 116);
    return (
      <>
        <Blood x={620} y={1040} frame={f} from={330} /><Ground y={1620} /><Demon x={630} y={1720} s={1.62} flip head={{ look: 0.8, down: 0.6, brow: 1, mouth: "open", talk: talking(f) }} hands={[[-100, -260], [mix(110, 150, sword), mix(-280, -420, sword)]]} kinds={fist} hold={[null, <Sword key="s" turn={mix(140, 30, sword)} s={0.95} />]} />
        <Hermit x={230} y={1840} s={1.2} kneel lean={-8 * sword} head={{ look: 0.8, down: -0.8, brow: -1, mouth: "open", talk: 0.4 }} hands={sword > 0.4 ? [[-130, -420], [130, -420]] : PRAY.hands} kinds={sword > 0.4 ? ["open", "open"] : PRAY.kinds} />
      </>
    );
  },
];
