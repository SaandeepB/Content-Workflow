// New Year's Day special, as a block print. Frame numbers follow the narration.
import { Sheet } from "../Paper";
import { Big, Blood, Burst, Coronet, Crow, Cuts, Dark, Day, DOTS, Flames, Ground, Hermit, ink, Lady, Leaves, LINES, paper, type Q, red, REDDOTS, REDLINES, Trunk } from "./block-parts";
import { Bow, ease, Figure, mix, pop, PRAY, ramp, type XY } from "./paper-parts";
import type { P } from "./parts";
import { Reach } from "./yayatis-youth";

const talking = (f: number) => Math.abs(Math.sin(f / 2.8)), fist = ["fist", "fist"] as ["fist", "fist"], one = ["open", "fist"] as ["open", "fist"];
const King: React.FC<Q> = (q) => <Figure skin={paper} robe={REDLINES} coat={DOTS} sash={red} {...q} head={{ tache: true, brow: 0.9, ...q.head }} />;
// The holy man he attacks: Vasishtha.
const Sage: React.FC<Q> = (q) => <Figure skin={paper} robe={paper} coat={LINES} sash={red} {...q} head={{ top: "bun", hair: LINES, beard: true, brow: 0.1, ...q.head }} />;
const Rama: React.FC<Q> = (q) => <Figure skin={paper} robe={DOTS} sash={red} {...q} head={{ top: "bun", ...q.head }} />;
const Rod: React.FC = () => <Sheet><path d="M-9 300 V-330 H9 V300 Z" fill={red} /><circle cy={-350} r={27} fill={paper} /></Sheet>;
const Heart: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M0 56 C-70 6 -60 -48 -26 -48 C-8 -48 0 -34 0 -24 C0 -34 8 -48 26 -48 C60 -48 70 6 0 56 Z" fill={red} stroke={paper} strokeWidth={10} />;
// Snow mountains.
const Peaks: React.FC<{ y: number }> = ({ y }) => <g stroke={paper} strokeWidth={9} strokeLinejoin="round">{[[180, 420, 330], [900, 480, 350], [540, 640, 420]].map(([x, h, w], i) => <g key={i}><path d={`M${x - w} ${y} L${x} ${y - h} L${x + w} ${y} Z`} fill={ink} /><path d={`M${x - w * 0.3} ${y - h * 0.7} L${x} ${y - h} L${x + w * 0.3} ${y - h * 0.7} L${x + w * 0.14} ${y - h * 0.62} L${x + w * 0.04} ${y - h * 0.74} L${x - w * 0.1} ${y - h * 0.6} L${x - w * 0.18} ${y - h * 0.72} Z`} fill={paper} /></g>)}</g>;
// Sun and moon wheel over him while the years go by.
const Years: React.FC<{ f: number; speed?: number }> = ({ f, speed = 14 }) => <g transform={`translate(540 1330) rotate(${f * speed})`}><circle cy={-600} r={80} fill={red} stroke={paper} strokeWidth={10} /><path transform="translate(0 600) rotate(180)" d="M20 -80 C-70 -70 -80 60 10 80 C-30 30 -30 -30 20 -80 Z" fill={paper} stroke={ink} strokeWidth={9} /></g>;
const Bowl: React.FC<{ x: number; y: number; s?: number; full?: boolean; f?: number }> = ({ x, y, s = 1, full, f = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={ink} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round">{full ? <><path d="M-84 0 C-70 -70 -30 -86 0 -84 C34 -90 74 -66 84 0 Z" fill={paper} /><path d="M-40 -34 l6 -8 M-8 -54 l8 -6 M30 -40 l6 -8 M4 -24 l6 -6" />{[-36, 4, 42].map((x, i) => <path key={i} d={`M${x} -110 q${14 * Math.sin(f / 6 + i)} -30 0 -56 q-14 -26 4 -50`} fill="none" stroke={paper} strokeWidth={9} />)}</> : null}<path d="M-110 0 H110 C100 74 50 100 0 100 C-50 100 -100 74 -110 0 Z" fill={red} /><path d="M-92 26 C-40 44 40 44 92 26" fill="none" stroke={paper} strokeWidth={8} /></g>;
// The gods, looking down over a cloud.
const Gods: React.FC<{ y: number; f: number; scared?: boolean; talk?: boolean }> = ({ y, f, scared, talk }) => (
  <g transform={`translate(${scared ? 5 * Math.sin(f * 1.7) : 0} 0)`}>{([[210, 40, 0.62, LINES], [870, 40, 0.62, DOTS], [540, 0, 0.8, REDDOTS]] as [number, number, number, string][]).map(([x, dy, s, robe], i) => <Big key={i} x={x} y={y + dy} s={s} crown tache={i !== 2} beard={i === 2} hair={i === 2 ? paper : ink} robe={robe} look={[(540 - x) / 500, 0.9]} open={scared ? 1.35 : 1} brow={scared ? -1 : 0} mouth={scared ? "teeth" : talk && i === 2 ? "open" : "smile"} talk={talking(f)} />)}
    <path d={`M-60 2060 V${y + 330} ${Array.from({ length: 7 }, (_, i) => `q${40 + 8 * (i % 2)} -${80 + 24 * (i % 2)} 172 0`).join(" ")} V2060 H-60 Z`} fill={paper} stroke={ink} strokeWidth={14} strokeLinejoin="round" /><path d={`M60 ${y + 420} q60 -50 120 0 M330 ${y + 470} q70 -56 140 0 M640 ${y + 420} q60 -50 120 0 M850 ${y + 480} q60 -50 120 0`} fill="none" stroke={ink} strokeWidth={9} strokeLinecap="round" /></g>
);
// One stroke cut into an empty wall: day one.
const DayOne: React.FC<{ t: number; x?: number }> = ({ t, x = 190 }) => t <= 0 ? null : <path d={`M${x} 700 l${6 * t} ${230 * t}`} stroke={red} strokeWidth={34} strokeLinecap="round" />;

// Days counted on a wall, in fives. From `gone` 0 to 1 they fall off it.
export const Tally: React.FC<{ gone: number; f: number }> = ({ gone, f }) => (
  <g stroke={paper} strokeWidth={13} strokeLinecap="round">{Array.from({ length: 24 }, (_, i) => {
    const x = 96 + (i % 6) * 178, y = 640 + Math.floor(i / 6) * 176, t = Math.max(0, gone * 1.5 - ((i * 7) % 24) / 48), a = t * t;
    return <g key={i} transform={`translate(${x + 30 * a * Math.sin(i * 5)} ${y + 1500 * a}) rotate(${160 * a * Math.sin(i * 3 + 1)})`}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-42 + k * 28} ${-50 + 5 * Math.sin(i + k)} l${4 * Math.sin(i * 2 + k)} 100`} />)}<path d="M-64 34 L64 -34" stroke={red} strokeWidth={15} /></g>;
  })}</g>
);

export const vishvamitraStartsAgain: ((p: P) => React.ReactNode)[] = [
  // Hook: a holy man deep in his vow. The wall of days falls. Then one eye opens.
  (p) => {
    const f = p.frame, CRACK = 26, PEEK = 58, jolt = f > CRACK ? 14 * Math.exp(-(f - CRACK) / 5) * Math.sin(f * 2.3) : 0, peek = ease(f, PEEK, PEEK + 5), near = 1 + 0.0012 * f + 0.05 * Math.exp(-f / 5);
    const man = (open: number, look: [number, number], brow: number) => <Big x={540} y={1180 + 5 * Math.sin(f / 11)} s={1.12} bun beard robe={LINES} open={open} look={look} brow={brow} mouth={peek > 0.5 ? "smile" : "calm"} />;
    return (
      <g transform={`translate(${540 + jolt} 1200) scale(${near}) translate(-540 -1200)`}>
        <rect y={400} width={1080} height={1700} fill={ink} /><Tally gone={ramp(f, CRACK, CRACK + 46)} f={f} />{peek > 0 ? <><rect y={400} width={1080} height={1700} fill={red} /><Cuts x={540} y={1060} from={460} turn={f * 0.12} /></> : null}
        {man(0, [0, 0], -0.2)}
        {peek > 0 ? <><clipPath id="wink"><rect x={540} y={1010} width={190} height={218} /></clipPath><g clipPath="url(#wink)">{man(1.25 * peek, [1, 0.1], -0.9 * peek)}</g></> : null}
        <Burst x={300} y={760} t={ramp(f, CRACK, CRACK + 18)} s={1.1} />
      </g>
    );
  },
  // He was a king. He attacks a holy man, and the holy man's rod swallows every arrow.
  (p) => {
    const f = p.frame, WAR = 38, VOW = 116, shot = (at: number) => ramp(f, at, at + 11), broke = ease(f, 88, 98), crown = ease(f, 150, 172);
    if (f < WAR) return <><Blood x={540} y={1000} from={330} frame={f} /><Ground y={1600} /><King x={540} y={1730} s={1.66} head={{ look: 0.4, mouth: "smile" }} hands={[[-100, -250], [130, -360]]} kinds={one} hold={[null, <Bow key="b" />]} /></>;
    if (f < VOW) return (
      <><Day x={830} y={860} r={190} frame={f} /><Ground y={1600} />
        <g transform={`translate(${-20 * broke} ${20 * broke}) rotate(${-9 * broke} 290 1700)`}><King x={290} y={1710} s={1.34} kneel={broke > 0.4} head={{ look: 0.9, down: broke > 0.4 ? 0.6 : 0, brow: broke > 0.4 ? -1 : 1, mouth: broke > 0.4 ? "sad" : "calm" }} hands={broke > 0.4 ? [[-110, -200], [120, -200]] : [[-20 - 60 * Math.abs(Math.sin(f / 5)), -392], [160, -392]]} kinds={broke > 0.4 ? ["open", "open"] : fist} hold={[null, broke > 0.4 ? null : <Bow key="b" pull={Math.abs(Math.sin(f / 5))} arrow />]} /></g>
        <Sage x={830} y={1710} s={1.38} flip head={{ look: 0.9, brow: 0.4 }} hands={[[-90, -250], [120, -380]]} kinds={one} hold={[null, <Rod key="r" />]} />
        {[44, 58, 72].map((at) => { const t = shot(at); return t > 0 && t < 1 ? <Sheet key={at} transform={`translate(${mix(430, 640, t)} ${1180 - 30 * Math.sin(Math.PI * t)}) scale(1.7)`}><path d="M-80 -5 H60 V5 H-80 Z" fill={paper} /><path d="M50 -24 L104 0 L50 24 Z" fill={red} /></Sheet> : <Burst key={at} x={668} y={1190} t={ramp(f, at + 11, at + 21)} s={0.6} />; })}
        {broke > 0.4 ? <Sheet transform="translate(500 1760) rotate(78) scale(1.1)"><path d="M0 -150 C60 -110 70 -60 62 -20 L40 -34 M52 24 C66 70 50 120 0 150" fill="none" stroke={red} strokeWidth={17} strokeLinecap="round" /></Sheet> : null}<Burst x={390} y={1240} t={ramp(f, 87, 98)} s={1.1} /></>
    );
    return (
      <><rect y={480} width={1080} height={1500} fill={ink} /><Cuts x={540} y={1100} from={440} turn={f * 0.12} c={red} />
        <Big x={540} y={1120} s={1.14} crown={crown <= 0} bun={crown > 0} tache beard={f > 166} robe={crown > 0.5 ? LINES : DOTS} look={[0, f < 150 ? 0.2 : 0]} brow={0.7} mouth="open" talk={talking(f)} />
        {crown > 0 && crown < 1 ? <Coronet x={540 + 460 * crown} y={860 + 1100 * crown * crown} s={1.25} turn={130 * crown} /> : null}<Burst x={540} y={1330} t={ramp(f, 162, 176)} s={1.5} /></>
    );
  },
  // A thousand years of fasting. Then somebody comes to the lake.
  (p) => {
    const f = p.frame, LOVE = 69, FORGET = 109;
    if (f < LOVE) return <><rect y={480} width={1080} height={1500} fill={ink} /><Tally gone={0} f={f} /><Years f={f} /><Ground y={1620} /><Hermit x={540} y={1680} s={1.6} kneel head={{ eyes: 0.1, look: 0, brow: -0.1 }} {...PRAY} /></>;
    const t = f - LOVE, close = f >= FORGET;
    return (
      <><Day x={540} y={860} r={210} frame={f} /><Trunk x={70} y={1600} w={110} /><Leaves x={90} y={760} s={1.1} c={red} /><Leaves x={1000} y={700} s={1} /><Ground y={1600} />
        <Hermit x={close ? 370 : 300} y={1720} s={1.42} kneel={!close} head={{ look: 0.9, brow: -0.6, mouth: "smile", eyes: 1.25 }} hands={close ? [[-80, -250], [130, -300]] : [[-60, -290], [60, -290]]} /><Lady x={close ? 690 : mix(1200, 760, ease(t, 0, 24))} y={1720} s={1.32} flip walk={close ? 0 : f / 5} robe={REDDOTS} head={{ look: 0.8, mouth: "smile", brow: -0.2 }} hands={close ? [[-80, -250], [120, -300]] : [[-130, -400 + 20 * Math.sin(f / 5)], [110, -300]]} />
        {[0, 1, 2, 3, 4].map((i) => { const k = ((t + i * 11) % 55) / 55; return <Heart key={i} x={530 + 90 * Math.sin(i * 2.4 + k * 3)} y={1180 - 480 * k} s={0.6 + 0.7 * k} o={1 - k ** 3} />; })}
        {close ? [0, 1, 2, 3, 4, 5].map((i) => { const k = ramp(f, FORGET + 6 + i * 6, FORGET + 44 + i * 6); return k > 0 && k < 1 ? <g key={i} transform={`translate(${[90, 990, 200, 900, 60, 1010][i]} ${mix(560, 1900, k * k)}) rotate(${120 * k * (i % 2 ? 1 : -1)})`} strokeLinecap="round">{[-36, -12, 12, 36].map((x) => <path key={x} d={`M${x} -46 V46`} stroke={ink} strokeWidth={13} />)}<path d="M-58 28 L58 -28" stroke={red} strokeWidth={15} /></g> : null; }) : null}</>
    );
  },
  // Day one, again.
  (p) => {
    const f = p.frame, shut = ease(f, 32, 42);
    return <><rect y={480} width={1080} height={1500} fill={ink} /><DayOne t={ease(f, 44, 56)} /><Big x={560} y={1180} s={1.14} bun beard robe={LINES} open={1 - 0.95 * shut} look={[-0.5, 0.9]} brow={-1 + 0.9 * shut} mouth={shut > 0.5 ? "calm" : "sad"} tears={shut > 0.5 ? 0 : ramp(f, 4, 24)} /></>;
  },
  // Another thousand years in the snow. He asks. Brahma shakes his head.
  (p) => {
    const f = p.frame, ASK = 54, NO = 78;
    if (f < ASK) return <><Dark r={0} /><Years f={f} speed={17} /><Peaks y={1560} /><Ground y={1560} /><Hermit x={540} y={1720} s={1.5} head={{ eyes: 0.1, look: 0 }} hands={[[-50, -600], [50, -600]]} />{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={(i * 197 + 30 * Math.sin(f / 9 + i)) % 1080} cy={560 + ((i * 131 + f * (6 + (i % 4))) % 1340)} r={7 + (i % 3) * 3} fill={paper} />)}</>;
    if (f < NO) return <><rect y={480} width={1080} height={1500} fill={ink} /><Cuts x={540} y={500} from={300} n={30} turn={f * 0.1} /><Big x={540} y={1240} s={1.2} bun beard robe={LINES} look={[0, -1]} open={1.3} brow={-0.8} mouth="open" talk={0.4} /></>;
    const no = f > 84 && f < 128 ? 9 * Math.sin((f - 84) / 3.4) : 0;
    return <><Blood x={540} y={960} from={420} frame={f} /><Big x={540} y={1030} s={1.16} tilt={no} crown beard hair={paper} robe={REDDOTS} look={[-no / 12, 0.6]} brow={0.1} mouth="open" talk={talking(f)} /><Reach x={840} y={1790} s={1.02} turn={4 + 1.6 * no} /></>;
  },
  // The gods are afraid. They send a dancer, and she is turned to stone.
  (p) => {
    const f = p.frame, SEND = 46, RAGE = 104, STONE = 142;
    if (f < SEND) return <><rect y={480} width={1080} height={1500} fill={red} /><Cuts x={540} y={820} from={330} turn={f * 0.13} c={ink} /><Gods y={940} f={f} scared /></>;
    if (f < RAGE) { const d = Math.sin(f / 5); return <><Dark x={850} y={740} r={96} c={red} /><Trunk x={90} y={1620} w={130} /><Leaves x={100} y={780} s={1.15} /><Crow x={250} y={880} s={0.8} wing={0.1 + 0.1 * Math.abs(d)} /><Ground y={1600} /><Hermit x={300} y={1720} s={1.4} kneel head={{ eyes: f > 88 ? 1.2 : 0.1, look: 0.9, brow: f > 88 ? 0.6 : -0.1 }} {...PRAY} />
      <Lady x={mix(1180, 740, ease(f, SEND, SEND + 22))} y={1720 - 16 * Math.abs(d)} s={1.4} flip lean={7 * d} robe={REDLINES} head={{ look: 0.8, mouth: f > 88 ? "sad" : "smile", brow: -0.5 }} hands={[[-120, -430 + 40 * d], [130, -430 - 40 * d]]} /></>; }
    if (f < STONE) return <><Blood x={540} y={1040} frame={f} c={ink} from={400} /><g transform={`translate(${6 * Math.sin(f * 2.1)} 0)`}><Big x={540} y={1100} s={1.2 + 0.0016 * (f - RAGE)} bun beard robe={LINES} look={[0.8, 0]} open={1.2} brow={1.4} mouth="open" talk={1.4} /></g></>;
    const t = ramp(f, STONE + 4, STONE + 14), stone = f > STONE + 7;
    return <><Dark r={0} /><Ground y={1600} />{stone ? <><Figure x={540} y={1730} s={1.76} woman skin={LINES} robe={LINES} head={{ top: "veil", cloth: LINES, hair: ink, brow: -1, mouth: "open", talk: 0.8, look: 0 }} hands={[[-130, -430], [130, -400]]} /><path d="M470 1050 l30 70 l-24 60 l36 70 M640 1290 l-30 80 l30 70 l-20 90" fill="none" stroke={ink} strokeWidth={11} /></> : <Lady x={540} y={1730} s={1.76} robe={REDLINES} head={{ brow: -1, mouth: "open", talk: 1, look: 0 }} hands={[[-130, -430], [130, -400]]} />}<Burst x={540} y={1200} t={t} s={2} /></>;
  },
  // Everything he had saved up, gone.
  (p) => {
    const f = p.frame;
    return <><rect y={480} width={1080} height={1500} fill={ink} /><Tally gone={ramp(f, 14, 66)} f={f} /><Flames y={1700} h={mix(60, 360, ease(f, 8, 50))} frame={f} /><Hermit x={540} y={1650} s={1.5} kneel head={{ look: 0, down: 1, brow: -1, mouth: "sad", eyes: f > 40 ? 0.1 : 1 }} hands={f > 26 ? [[-54, -440], [54, -440]] : [[-130, -390], [130, -390]]} /></>;
  },
  // No food, no word. Birds nest on him.
  (p) => {
    const f = p.frame, FOOD = 35, HUSH = 103, vine = ramp(f, FOOD, 140);
    if (f < FOOD) return <><rect y={480} width={1080} height={1500} fill={ink} /><DayOne t={ease(f, 8, 20)} /><Big x={560} y={1180} s={1.14} bun beard robe={LINES} open={1 - 0.95 * ease(f, 12, 24)} look={[-0.6, -0.3]} brow={0.5} /></>;
    if (f < HUSH) return <><Dark r={0} /><Years f={f} speed={19} /><Ground y={1620} /><Hermit x={540} y={1690} s={1.6} kneel head={{ eyes: 0.1, look: 0 }} {...PRAY} /><Bowl x={850} y={1660} s={0.9} /><path d={`M300 1720 C340 ${1720 - 200 * vine} 420 ${1720 - 260 * vine} ${420 + 30 * vine} ${1720 - 420 * vine} M790 1730 C760 ${1730 - 160 * vine} 690 ${1730 - 300 * vine} ${690 - 40 * vine} ${1730 - 500 * vine}`} fill="none" stroke={paper} strokeWidth={13} strokeLinecap="round" />{[0.3, 0.55, 0.8].map((k, i) => vine > k ? <Leaves key={i} x={[350, 740, 430][i]} y={[1560, 1480, 1360][i]} s={0.2} c={red} /> : null)}</>;
    return <><Dark r={0} /><Big x={540} y={1200} s={1.2} bun beard robe={LINES} open={0} brow={0} mouth="calm" /><g transform="translate(540 740)" stroke={ink} strokeWidth={9} strokeLinejoin="round"><path d="M-130 0 C-110 74 110 74 130 0 Z" fill={REDLINES} /><path d="M-140 0 L130 26 M-120 34 L140 -4 M-100 54 L110 50" stroke={paper} strokeWidth={9} strokeLinecap="round" /></g><Crow x={520} y={700 - 10 * Math.abs(Math.sin(f / 4))} s={1.1} wing={0.12 * Math.abs(Math.sin(f / 4))} />{[[250, 1560, 0.34], [840, 1580, 0.34], [330, 1690, 0.28]].map(([x, y, s], i) => <Leaves key={i} x={x} y={y} s={s} c={red} />)}</>;
  },
  // One meal, after a thousand years. A beggar whose shadow wears a crown.
  (p) => {
    const f = p.frame, GOD = 82, ASK = 130, GIVE = 180;
    if (f < GOD) { const t = ease(f, 8, 26); return <><Day x={540} y={860} r={210} frame={f} /><Ground y={1600} /><Hermit x={540} y={1700} s={1.6} kneel head={{ look: 0, down: 1, brow: -0.4, mouth: t > 0.5 ? "smile" : "calm", eyes: 1.2 }} hands={[[-70, -300], [70, -300]]} /><Bowl x={540} y={1640 + 40 * (1 - t)} s={1.5} full f={f} /></>; }
    const come = ease(f, GOD, GOD + 24), give = ease(f, GIVE + 4, GIVE + 26), full = true;
    return (
      <><Dark x={820} y={760} r={150} c={red} /><Ground y={1600} />
        <g opacity={come}><path d="M700 1590 C690 1300 720 1130 800 1100 C770 1040 780 960 830 940 L812 850 L852 890 L880 820 L910 890 L952 850 L934 940 C984 960 990 1040 960 1100 C1040 1130 1060 1300 1050 1590 Z" fill={ink} stroke={paper} strokeWidth={9} strokeLinejoin="round" /></g>
        <Hermit x={300} y={1730} s={1.42} kneel head={{ look: 0.9, down: -0.2, brow: f > GIVE ? 0 : -0.6, mouth: "calm" }} hands={[[mix(-20, 60, give), -300], [mix(60, 150, give), -310]]} />
        <Sage x={mix(1200, 760, come)} y={1740} s={1.3} flip robe={LINES} coat={paper} lean={6} head={{ look: 0.9, brow: -1, mouth: f >= ASK && f < GIVE ? "open" : give > 0.6 ? "smile" : "sad", talk: talking(f) }} hands={[[-90, -260], [mix(110, 150, ramp(f, ASK, ASK + 12)), mix(-260, -330, ramp(f, ASK, ASK + 12))]]} />
        <Bowl x={mix(380, 580, give)} y={mix(1450, 1390, give) - 60 * Math.sin(Math.PI * give)} s={0.95} full={full} f={f} /></>
    );
  },
  // The title. Then the man he attacked, holding out a hand.
  (p) => {
    const f = p.frame, OLD = 61, HUG = 116, t = ease(f, HUG - 6, HUG + 10);
    if (f < OLD) return <><Day x={540} y={940} r={0} frame={f} /><g transform="translate(0 -60) scale(1)"><Gods y={880} f={f} talk /></g><Hermit x={540} y={1890} s={1.3} head={{ look: 0, down: -1, eyes: 1.1, mouth: "smile", brow: -0.4 }} {...PRAY} />{Array.from({ length: 16 }, (_, i) => { const k = ((f + i * 6) % 48) / 48; return <g key={i} transform={`translate(${(i * 211) % 1060} ${mix(1100, 1900, k)}) rotate(${k * 200 + i * 40}) scale(.7)`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} transform={`rotate(${a})`} cy={-24} rx={15} ry={22} fill={red} stroke={ink} strokeWidth={6} />)}</g>; })}</>;
    return (
      <><Day x={540} y={860} r={250} frame={f} /><Ground y={1600} /><Hermit x={mix(250, 400, t)} y={1730} s={1.46} lean={3 * t} head={{ look: 0.9, brow: -0.5, mouth: t > 0.4 ? "smile" : "calm" }} hands={t > 0.2 ? [[-90, -250], [150, -330]] as [XY, XY] : PRAY.hands} kinds={t > 0.2 ? ["open", "open"] : PRAY.kinds} /><Sage x={mix(840, 690, t)} y={1730} s={1.42} flip lean={3 * t} head={{ look: 0.9, brow: -0.3, mouth: f > HUG ? "open" : "smile", talk: talking(f) }} hands={[[-90, -250], [150, -330]]} /><Sheet transform="translate(985 1500) scale(1.05)"><path d="M-9 210 V-330 H9 V210 Z" fill={red} /><circle cy={-350} r={27} fill={paper} /></Sheet><Heart x={545} y={mix(1050, 960, t)} s={1.5 * pop(f, HUG)} /></>
    );
  },
  // Your turn.
  (p) => {
    const f = p.frame, turn = ease(f, 26, 36);
    return <><rect y={480} width={1080} height={1500} fill={red} /><Cuts x={540} y={1060} from={440} turn={f * 0.14} /><Big x={560} y={1180} s={1.16} bun beard robe={LINES} look={[-0.8 * (1 - turn), -0.3 * (1 - turn)]} open={1.1} brow={-0.3 - 0.4 * turn} mouth="smile" /><g transform="translate(60 0)"><path d={`M110 720 l6 ${230 * ease(f, 6, 18)}`} stroke={ink} strokeWidth={36} strokeLinecap="round" /></g></>;
  },
  // Next: a prince behind a tree, and two monkey kings who do not see him.
  (p) => {
    const f = p.frame, pull = ease(f, 40, 70), loose = f > 96, k = ramp(f, 96, 106), sw = Math.sin(f / 4);
    const Ape: React.FC<Q> = (q) => <Figure skin={ink} robe={red} sash={paper} {...q} behind={<path d="M-40 -230 C-150 -200 -190 -300 -150 -380 C-130 -430 -90 -400 -110 -370" fill="none" stroke={paper} strokeWidth={24} strokeLinecap="round" />} head={{ hair: LINES, brow: 1, mouth: "open", talk: 0.8, ...q.head }} />;
    return (
      <><Day x={780} y={820} r={170} frame={f} /><Ground y={1600} /><g transform="translate(790 1400)"><Ape x={-100} y={60} s={0.72} lean={6 * sw} hands={[[-60, -330], [130, -380 + 30 * sw]]} kinds={fist} head={{ look: 0.9 }} /><Ape x={110} y={60} s={0.72} flip lean={-6 * sw} hands={[[-60, -330], [130, -380 - 30 * sw]]} kinds={fist} head={{ look: 0.9 }} /></g>
        <Rama x={400} y={1800} s={1.5} head={{ look: 1, brow: 0.4 }} hands={[[loose ? -20 : -20 - 74 * pull, -392], [160, -392]]} kinds={fist} hold={[null, <Bow key="b" pull={loose ? 0 : 1.15 * pull} arrow={!loose} />]} /><Trunk x={210} y={1860} h={1400} w={230} /><Leaves x={200} y={700} s={1.5} />
        {k > 0 && k < 1 ? <Sheet transform={`translate(${mix(640, 880, k)} ${mix(1210, 1130, k)}) rotate(-14) scale(1.6)`}><path d="M-80 -5 H60 V5 H-80 Z" fill={paper} /><path d="M50 -24 L104 0 L50 24 Z" fill={red} /></Sheet> : null}<Burst x={880} y={1130} t={ramp(f, 106, 122)} s={0.8} /></>
    );
  },
];
