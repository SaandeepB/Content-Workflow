// Episode 21, in the paper-cut look. Frame numbers follow the narration.
import { PAPER, Sheet } from "../Paper";
import { Banner, Bharata, BigHand, Bow, Chariot, Cloud, Crown, DOWN, ease, Elephant, Figure, Floor, Hill, Horse, Hut, Lakshmana, mix, pop, PRAY, Priest, Rama, ramp, Sandals, Sita, SKIN, Throne, to, Tower, Tree, Vista, Wall, type FigureProps, type XY } from "./paper-parts";
import type { P } from "./parts";

const { cream, coral, blush, brick, gold, sea, teal, deep, night, plum, bark } = PAPER;

// Bharata's mother.
const Mother: React.FC<Partial<FigureProps> & { x: number; y: number }> = (q) => <Figure skin={SKIN.fair} robe={brick} woman {...q} head={{ top: "veil", cloth: coral, lashes: true, mouth: "smile", brow: 0.4, ...q.head }} />;

// The crown, close: about 450 wide, centred on (0, 0). glint runs from 0 to 1 across the gold.
const BigCrown: React.FC<{ glint?: number }> = ({ glint = 0 }) => {
  const tips: [number, number][] = [[-226, -118], [-122, -186], [0, -250], [122, -186], [226, -118]];
  const front = "M-200 78 L-226 -118 L-168 -26 L-122 -186 L-62 -52 L0 -250 L62 -52 L122 -186 L168 -26 L226 -118 L200 78 Q0 146 -200 78 Z";
  return (
    <>
      <Sheet><path d="M-196 -10 L-160 -110 L-84 -20 L-60 -130 L0 -30 L60 -130 L84 -20 L160 -110 L196 -10 V70 H-196 Z" fill="#c9812a" /></Sheet>
      <Sheet><path d={front} fill={gold} />{tips.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === 2 ? 26 : 20} fill={i % 2 ? coral : cream} />)}</Sheet>
      <clipPath id="crown"><path d={front} /></clipPath>
      <g clipPath="url(#crown)"><path d="M-34 -300 H34 L-26 200 H-94 Z" fill="#fff0c0" opacity={0.75} transform={`translate(${mix(-420, 480, glint)} 0)`} /></g>
      <Sheet><path d="M-202 22 Q0 90 202 22 L200 80 Q0 148 -200 80 Z" fill={brick} /><path d="M-196 34 Q0 102 196 34 M-196 72 Q0 140 196 72" fill="none" stroke={cream} strokeWidth={7} strokeDasharray="1 17" strokeLinecap="round" /></Sheet>
      <Sheet><path d="M0 -168 L42 -92 L0 -14 L-42 -92 Z" fill={sea} /><path d="M0 -168 L42 -92 H-42 Z" fill="#5cc0b8" /></Sheet>
      <Sheet><circle cx={0} cy={86} r={26} fill={sea} />{[-1, 1].map((k) => <g key={k}><circle cx={104 * k} cy={74} r={17} fill={gold} /><circle cx={118 * k} cy={-74} r={17} fill={coral} /></g>)}</Sheet>
    </>
  );
};
// Light behind something, fading out before it reaches the words.
const Rays: React.FC<{ x: number; y: number; r: number; turn: number; o: number; c?: string; n?: number }> = ({ x, y, r, turn, o, c = "#fff2c9", n = 14 }) => <g opacity={o}><radialGradient id="light" gradientUnits="userSpaceOnUse" cx={x} cy={y} r={r}><stop offset=".4" stopColor={c} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient>{Array.from({ length: n }, (_, i) => <path key={i} d={`M${x} ${y} l${r} ${-r * 0.115} v${r * 0.23} Z`} fill="url(#light)" transform={`rotate(${(360 / n) * i + turn} ${x} ${y})`} />)}</g>;
const Spark: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => t <= 0 || t >= 1 ? null : <path transform={`translate(${x} ${y}) rotate(${40 * t}) scale(${s * Math.sin(Math.PI * t)})`} d="M0 -60 C6 -14 14 -6 60 0 C14 6 6 14 0 60 C-6 14 -14 6 -60 0 C-14 -6 -6 -14 0 -60 Z" fill={cream} />;

// A round window cut in the paper: a memory, or a fear.
const Medal: React.FC<{ id: string; x: number; y: number; r: number; t: number; c?: string; rim?: string; children: React.ReactNode }> = ({ id, x, y, r, t, c = sea, rim = gold, children }) => t <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${t})`}><Sheet><circle r={r + 18} fill={rim} /><circle r={r} fill={c} /></Sheet><clipPath id={id}><circle r={r} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>;
const King: React.FC<Partial<FigureProps> & { x: number; y: number }> = (q) => <Figure skin={SKIN.brown} robe={gold} coat={brick} sash={cream} {...q} head={{ top: "crown", hair: "#f3e6d0", beard: true, ...q.head }} />;
// A soldier on foot with a spear.
const Soldier: React.FC<{ x: number; y: number; s?: number; walk: number; c: string }> = ({ x, y, s = 0.6, walk, c }) => <Figure x={x} y={y} s={s} walk={walk} skin={SKIN.dark} robe={cream} coat={c} head={{ top: "band", tache: true, look: 0.9 }} hands={[[-90, -250], [92, -330]]} kinds={["fist", "fist"]} hold={[null, <g key="s"><path d="M-5 190 V-330 H5 V190 Z" fill={bark} /><path d="M0 -400 L18 -340 L0 -318 L-18 -340 Z" fill={cream} /></g>]} />;
const Dust: React.FC<{ y: number; f: number; c?: string; n?: number; s?: number }> = ({ y, f, c = "#e9bd77", n = 5, s = 1 }) => <>{Array.from({ length: n }, (_, i) => <Cloud key={i} x={(1300 / n) * i - 60 - ((f * 1.5) % (1300 / n))} y={y + 12 * Math.sin(f / 8 + i * 2)} s={s * (0.8 + 0.15 * (i % 3))} c={c} />)}</>;
const FOREST = <><Tree x={90} y={1420} s={1.15} kind={1} c={teal} c2={deep} /><Tree x={300} y={1400} s={1.05} c={teal} c2={deep} /><Tree x={820} y={1400} s={1.1} c={teal} c2={deep} /><Tree x={1010} y={1420} s={1.2} kind={1} c={teal} c2={deep} /></>;
const HERMIT = { coat: undefined, robe: "#d08a45", sash: cream } as const;

export const bharatasRefusal: ((p: P) => React.ReactNode)[] = [
  // Hook: she holds the crown out to us. "Now take his throne" begins at PUSH.
  (p) => {
    const f = p.frame, PUSH = 49, push = ease(f, PUSH - 2, PUSH + 9), jab = f > PUSH + 8 ? Math.exp(-(f - PUSH - 8) / 6) * Math.sin((f - PUSH - 8) / 1.9) : 0;
    const near = 1 + 0.0012 * f + 0.07 * Math.exp(-f / 5), k = 1.1 + 0.42 * push + 0.03 * jab, y = 1500 + 100 * push - 7 * Math.sin(f / 7), wide = 236 * k, talk = Math.abs(Math.sin(f / 2.7));
    const s = 2.3, at = (x: number): [number, number] => [(x - 540) / s, (y + 6 - 2110) / s];
    return (
      <g transform={`translate(540 1250) scale(${near}) translate(-540 -1250)`}>
        <radialGradient id="rays" gradientUnits="userSpaceOnUse" cx={540} cy={1180} r={600}><stop offset=".45" stopColor={cream} /><stop offset="1" stopColor={cream} stopOpacity="0" /></radialGradient>
        {Array.from({ length: 14 }, (_, i) => <path key={i} d="M540 1180 L1900 1090 V1270 Z" fill="url(#rays)" opacity={0.3 + 0.25 * push} transform={`rotate(${(360 / 14) * i + f * 0.55} 540 1180)`} />)}
        <Mother x={540} y={2110} s={s} tilt={-3 + 5 * push} head={{ look: 0, down: 0.4, brow: 0.35 + 0.35 * push, mouth: f < 88 ? "open" : "smile", talk: 0.25 + 0.6 * talk, eyes: f > 38 && f < 42 ? 0.1 : 1 }} hands={[at(540 - wide), at(540 + wide)]} kinds={["fist", "fist"]} />
        <g transform={`translate(540 ${y}) rotate(${2.5 * Math.sin(f / 9) * (1 - push)}) scale(${k})`}>
          <BigCrown glint={((f + 14) % 46) / 30} />
          {[-1, 1].map((d) => <Sheet key={d} transform={`scale(${d} 1)`}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M250 ${-34 + 31 * i} H${190 - 9 * Math.abs(i - 1.4)}`} stroke={i % 2 ? SKIN.fair : "#d6915b"} strokeWidth={33} strokeLinecap="round" />)}</Sheet>)}
        </g>
        <Spark x={300} y={1130} t={((f + 8) % 34) / 22} /><Spark x={800} y={1210} t={((f + 26) % 34) / 22} s={0.8} /><Spark x={540 + 124 * k} y={y - 186 * k} t={(f - PUSH - 6) / 24} s={1.7} />
      </g>
    );
  },
  // His mother; Rama sent away; the crown lowered on to Bharata's head.
  (p) => {
    const f = p.frame, A = 54, B = 136;
    if (f < A || f >= B) {
      const t = f - B, on = f >= B ? ease(t, 0, 26) : 0, in2 = f >= B, crown: XY = in2 ? [mix(560, 690, on), mix(1010, 1068, on)] : [540, 1290 - 6 * Math.sin(f / 6)];
      return (
        <g transform={`translate(540 1250) scale(${in2 ? 1.2 + 0.0012 * t : 1 + 0.0012 * f}) translate(-${in2 ? 600 : 540} -1250)`}>
          <Floor y={1690} />
          <Mother x={330} y={1800} s={1.4} lean={in2 ? 5 : 2} head={{ look: 1, talk: Math.abs(Math.sin(f / 2.7)), mouth: in2 ? "smile" : "open" }} hands={[[(crown[0] - 46 - 330) / 1.4, (crown[1] - 1800) / 1.4], [(crown[0] + 30 - 330) / 1.4, (crown[1] - 1800) / 1.4]]} kinds={["fist", "fist"]} />
          <Bharata x={748} y={1800} s={1.4} flip lean={in2 ? -4 * on : -1} head={{ look: in2 ? 0.2 : 1, brow: in2 ? -1.1 : -0.4, mouth: in2 ? "sad" : "calm", eyes: in2 && t > 14 && t < 19 ? 0.1 : 1, down: in2 ? 0.8 : 0 }} hands={in2 ? [to([-96, -238], [-120, -330], on), to([96, -238], [120, -330], on)] : [[-96, -238], [60, -300]]} />
          <g transform={`translate(${crown.join(" ")}) rotate(${in2 ? mix(-14, 2, on) : 0})`}><Crown s={1.75} /></g>
        </g>
      );
    }
    const t = f - A, go = ramp(t, 0, B - A), x = mix(520, 780, go);
    return (
      <g transform={`translate(540 1300) scale(${1.02 + 0.0006 * t}) translate(-540 -1300)`}>
        <Vista sky="#f0a24c"><circle cx={760} cy={920} r={170} fill="#ffd98c" /></Vista>
        <Hill d="M-60 1480 C200 1400 700 1400 1140 1460 V1990 H-60 Z" c={sea} />
        <Tree x={760} y={1480} s={1.05} c={teal} c2={deep} /><Tree x={1010} y={1500} s={1.25} kind={1} c={teal} c2={deep} />
        <Tower x={70} y={1560} w={190} h={520} c={plum} roof={coral} lit={2} /><Mother x={250} y={1170} s={0.92} head={{ look: 1, mouth: "calm", brow: 0.9 }} hands={[[-96, -238], [172, -380]]} kinds={["open", "point"]} />
        <Tower x={250} y={1560} w={250} h={360} c={brick} roof={brick} flat lit={1} /><Wall x={-60} y={1600} w={480} h={150} c={coral} />
        <Hill d="M-60 1590 C200 1560 700 1570 1140 1620 V1990 H-60 Z" c={teal} />
        <Lakshmana x={x + 190} y={1710} s={1.02} walk={f / 4.5 + 1} head={{ look: 0.9, brow: 0.8 }} /><Sita x={x - 205} y={1700} s={0.94} walk={f / 4.5 + 2} head={{ look: 0.9 }} /><Rama x={x} y={1735} s={1.12} walk={f / 4.5} head={{ look: 0.9, brow: -0.4 }} hands={[[-96, -250], [70, -300]]} hold={[null, <Bow key="b" s={0.85} turn={12} />]} />
        <Hill d="M-60 1810 C300 1760 800 1790 1140 1850 V1990 H-60 Z" c={deep} /><Tree x={960} y={1900} s={0.95} c={sea} c2={teal} />
      </g>
    );
  },
  // The old king dead; the priests waiting at the throne.
  (p) => {
    const f = p.frame, A = 61;
    if (f < A) { const out = ramp(f, 30, 42); return (
      <g transform={`translate(540 1300) scale(${1.02 + 0.0012 * f}) translate(-540 -1300)`}>
        <rect x={-60} y={560} width={1200} height={1500} fill={night} opacity={0.3 + 0.3 * out} /><Floor y={1640} c={plum} />
        <Sheet><path d="M60 1500 H1020 V1580 H60 Z M90 1580 h66 l-14 110 h-38 Z M924 1580 h66 l-14 110 h-38 Z" fill={gold} /><path d="M90 1500 C90 1440 990 1440 990 1500 Z" fill={cream} /><path d="M80 1540 H1000" stroke={brick} strokeWidth={13} strokeDasharray="1 34" strokeLinecap="round" /></Sheet>
        <g transform="translate(150 1430) rotate(90) scale(1.32)"><King x={0} y={0} s={1} {...PRAY} head={{ eyes: 0, look: 0, mouth: "calm" }} /></g>
        {Array.from({ length: 11 }, (_, i) => { const t = ramp(f, 4 + 4 * i, 30 + 4 * i); return t > 0 ? <Sheet key={i} transform={`translate(${170 + 74 * i} ${mix(640, 1396 - 24 * (i % 3), t)}) rotate(${50 * i + 160 * t})`}><path d="M0 -26 C20 -10 20 10 0 26 C-20 10 -20 -10 0 -26 Z" fill={i % 2 ? coral : blush} /></Sheet> : null; })}
        <Sheet><path d="M930 1640 H1010 L994 1470 H946 Z" fill={gold} /><path d="M900 1470 C920 1510 1020 1510 1040 1470 Z" fill={brick} /></Sheet>
        <g transform="translate(970 1462)"><circle cy={-40} r={120} fill="#ffd98c" opacity={0.28 * (1 - out)} /><path d={`M-20 0 C-26 -34 -4 -50 ${4 * Math.sin(f / 3)} -92 C8 -50 26 -34 20 0 Z`} fill={gold} opacity={1 - out} /><path d={`M0 0 q-22 -50 0 -100 t0 -${100 * out}`} fill="none" stroke={cream} strokeWidth={7} strokeLinecap="round" opacity={0.6 * out} /></g>
      </g>); }
    const t = f - A, raise = ease(t, 34, 50);
    return (
      <g transform={`translate(540 1250) scale(${1.0 + 0.001 * t}) translate(-540 -1250)`}>
        <Floor y={1620} /><Hill d="M250 1700 V1640 H830 V1700 H930 V1780 H150 V1700 Z" c={gold} /><Throne x={540} y={1650} s={1.2} c={teal} />
        {[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 360} ${1700 + 200 * (1 - pop(t, 2 + (k > 0 ? 5 : 0)))}) scale(${-k} 1)`}><Priest x={0} y={0} s={1.02} head={{ look: 1 }} hands={[[-50, -330], to([96, -330], [120, -500], raise)]} hold={[null, <Sheet key="p" transform={`rotate(${-40 * raise})`}><path d="M-34 -4 C-60 -40 -44 -78 -20 -84 H20 C44 -78 60 -40 34 -4 Z" fill={gold} /><path d="M-26 -84 H26 V-100 H-26 Z" fill={brick} /></Sheet>]} /></g>)}
        <Bharata x={540} y={1850} s={1.2} head={{ look: 0.8 * Math.sin(t / 9), brow: -0.9, mouth: "sad", down: 0.4 }} hands={DOWN} />
        <g transform={`translate(540 ${mix(640, 1030, ease(t, 40, 80))})`}><circle r={120} cy={-40} fill="#fff2c9" opacity={0.4} /><Crown s={1.7} /></g>
      </g>
    );
  },
  // He calls out the army; it pours into the forest.
  (p) => {
    const f = p.frame, A = 67, w = f / 3.4;
    if (f < A) { const call = ease(f, 6, 18); return (
      <g transform={`translate(540 1300) scale(${1.06 - 0.0007 * f}) translate(-540 -1300)`}>
        <Vista sky={brick}><circle cx={540} cy={1040} r={270} fill={coral} /><circle cx={540} cy={1040} r={190} fill={blush} /></Vista>
        <Wall x={-60} y={1420} w={1200} h={170} c="#4d2338" /><Hill d="M-60 1430 C250 1390 830 1390 1140 1430 V1990 H-60 Z" c={teal} />
        {[60, 220, 390, 700, 870, 1020].map((x, i) => <Banner key={x} x={x} y={1560} h={(470 + 50 * (i % 2)) * pop(f, 4 + 3 * i)} c={[coral, gold, sea][i % 3]} frame={f} />)}
        <Elephant x={190} y={1640} s={0.95} walk={0.4 * Math.sin(f / 9)} trunk={ease(f, 26, 36)} /><Elephant x={890} y={1640} s={0.95} flip walk={0.4 * Math.sin(f / 9)} trunk={ease(f, 30, 40)} cloth={teal} />
        {[90, 250, 410, 680, 840, 1000].map((x, i) => <Soldier key={x} x={x} y={1800 + 200 * (1 - pop(f, 2 + 2 * i)) + 10 * (i % 2)} s={0.8} walk={0} c={[coral, teal, brick][i % 3]} />)}
        <Bharata x={540} y={1840} s={1.5} head={{ look: 0.4, brow: 0.5, mouth: "open", talk: 0.4 + 0.6 * Math.abs(Math.sin(f / 3)) }} hands={[[-96, -238], to([96, -238], [96, -530], call)]} />
      </g>); }
    const t = f - A, m = 5.4 * t;
    return (
      <g transform={`translate(540 1300) scale(1.03) translate(-540 ${-1300 + 3 * Math.sin(t / 2)})`}>
        <Vista sky="#e98a4a"><circle cx={820} cy={930} r={150} fill="#ffd98c" /></Vista>
        <g transform={`translate(${-0.8 * t} 0)`}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <Tree key={i} x={60 + 190 * i} y={1400} s={1.1 + 0.12 * (i % 2)} kind={(i % 2) as 0 | 1} c={teal} c2={deep} />)}</g>
        <Hill d="M-60 1390 C300 1360 800 1370 1140 1400 V1990 H-60 Z" c={sea} />
        {[0, 1, 2, 3, 4].map((i) => <Banner key={i} x={((i * 260 + m * 0.7) % 1300) - 130} y={1470} h={380} c={[coral, gold, cream][i % 3]} frame={f} />)}
        {[0, 1, 2].map((i) => <Elephant key={i} x={((i * 470 + m * 0.75) % 1400) - 200} y={1520} s={0.72} walk={w + i} cloth={[brick, teal, coral][i]} />)}
        <Dust y={1535} f={f} n={5} s={0.7} />
        <g transform={`translate(${mix(-260, 330, ease(t, 0, 70))} 0)`}><Chariot x={40} y={1760} s={1.02} roll={t / 5}><Bharata x={-10} y={-120} s={0.82} head={{ look: 1, brow: 0.3 }} hands={[[-80, -290], [130, -330]]} kinds={["fist", "point"]} /></Chariot><Horse x={450} y={1750} s={1.12} run={w * 1.3} /></g>
        {[0, 1, 2, 3].map((i) => <Soldier key={i} x={((i * 330 + m) % 1320) - 120} y={1880 + 14 * (i % 2)} s={0.78} walk={w + i} c={[teal, coral, brick, sea][i]} />)}
        <g transform={`translate(${-9 * t} 0)`}>{[120, 620, 1150, 1600].map((x, i) => <Tree key={x} x={x} y={2130 + 20 * (i % 2)} s={0.95} c={deep} c2={night} />)}</g>
      </g>
    );
  },
  // Lakshmana, high in a tree, sees them.
  (p) => {
    const f = p.frame, climb = ease(f, 0, 40), see = ease(f, 72, 82), pan = 330 * (1 - climb);
    return (
      <g transform={`translate(540 1200) scale(${1.02 + 0.05 * see}) translate(-540 -1200)`}>
        <Vista sky="#f0a24c"><circle cx={250} cy={900} r={130} fill="#ffd98c" />
        <Hill d="M-60 1360 C120 1200 260 1230 420 1330 C640 1420 900 1260 1140 1330 V1990 H-60 Z" c="#c9694a" />
        <Hill d="M-60 1460 C300 1390 700 1420 1140 1440 V1990 H-60 Z" c={sea} />
        {Array.from({ length: 10 }, (_, i) => <Tree key={i} x={20 + 116 * i} y={1540 + 22 * (i % 3)} s={0.42} kind={(i % 2) as 0 | 1} c={teal} c2={deep} />)}
        <g transform={`translate(${-110 + 0.9 * f} ${70 * (1 - see)})`} opacity={see}>{[0, 1, 2, 3, 4, 5].map((i) => <Banner key={i} x={30 + 100 * i} y={1610} h={210 + 24 * (i % 2)} c={[coral, gold, cream][i % 3]} frame={f} />)}{[0, 1, 2].map((i) => <Elephant key={i} x={60 + 235 * i} y={1668} s={0.52} walk={f / 4 + i} cloth={[brick, teal, coral][i]} />)}</g>
        <Dust y={1665} f={f} n={6} s={0.52} />
        <Hill d="M-60 1710 C300 1650 760 1680 1140 1700 V1990 H-60 Z" c={teal} />
        <g transform={`translate(0 ${-pan})`}>
          <Sheet><path d="M700 2500 C730 1900 742 1300 756 660 H846 C860 1300 880 1900 930 2500 Z" fill={bark} /><path d="M770 1420 C640 1400 500 1410 396 1372 C500 1366 640 1360 772 1352 Z" fill={bark} /><path d="M838 1180 C930 1160 1010 1120 1080 1060 V1110 C1010 1180 930 1220 842 1240 Z" fill={bark} /></Sheet>
          <Lakshmana x={600} y={1396 + 60 * (1 - climb)} s={1.12} flip head={{ look: 1, brow: mix(0, 1, see), mouth: see > 0.5 ? "open" : "calm", talk: 0.5, eyes: 1, down: 0.7 }} hands={[to([-60, -520], [-150, -470], climb), [mix(120, 52, climb), mix(-540, -500, climb)]]} lean={see * -4} />
          <Sheet><path d="M440 700 C520 560 720 540 800 600 C900 520 1100 560 1160 680 V860 C1060 900 1010 850 960 880 C900 930 820 880 780 850 C720 900 640 880 610 830 C540 860 440 800 440 700 Z" fill={teal} /></Sheet><Sheet><path d="M560 690 C620 610 740 610 800 660 C880 600 1060 620 1140 720 V800 C1040 830 1000 790 950 810 C900 840 830 810 790 790 C740 820 680 810 650 770 C600 790 550 750 560 690 Z" fill={sea} /></Sheet>
          <Hut x={300} y={2140} s={0.9} />
        </g>
        </Vista>
      </g>
    );
  },
  // What he fears: Bharata crowned, and an army come to kill them.
  (p) => {
    const f = p.frame, A = 90, talk = f < 60 || f >= A ? Math.abs(Math.sin(f / 2.5)) : 0.2, war = ease(f, A, A + 10);
    return (
      <g transform={`translate(${540 + 5 * war * Math.sin(f * 1.6)} 1250) scale(${1 + 0.0008 * f + 0.05 * war}) translate(-540 -1250)`}>
        <Vista sky={f < A ? teal : brick}>{Array.from({ length: 18 }, (_, i) => <path key={i} d="M540 1280 L2100 1170 V1390 Z" fill={f < A ? sea : coral} opacity={0.45} transform={`rotate(${20 * i + f * 0.3} 540 1280)`} />)}</Vista>
        <Medal id="fear" x={300} y={960} r={210} t={f < A ? pop(f, 8) : 1 - ramp(f, A, A + 5)} c={coral} rim={plum}>
          <g transform="translate(0 205) scale(.6)"><Throne x={0} y={0} c={brick} back={plum} /><Bharata x={0} y={-20} s={1.02} sit head={{ top: "crown", look: 0.8, brow: 1.1, mouth: "smile" }} hands={[[-96, -190], [96, -190]]} /></g><circle r={210} fill={brick} opacity={0.22} />
        </Medal>
        <Lakshmana x={mix(700, 560, war)} y={mix(2090, 2160, war)} s={mix(1.95, 2.15, war)} flip={f < A} head={{ look: f < A ? 1 : 0, brow: 1.1, mouth: "open", talk: 0.25 + 0.75 * talk }} hands={f < A ? [[-110, -300], [mix(100, 168, ease(f, 8, 16)), mix(-300, -430, ease(f, 8, 16))]] : [[mix(-20, -110, war), -340], [118, -330]]} kinds={[f < A ? "open" : "fist", f < A ? "point" : "fist"]} hold={[null, f >= A ? <Bow key="b" s={1.05} pull={0.85 * war} arrow /> : null]} />
        {war > 0 ? [60, 200, 340, 770, 900, 1030].map((x, i) => <Sheet key={x} transform={`translate(${x} ${mix(2300, 1500 + 50 * (i % 2), pop(f, A + 2 + i))}) rotate(${(x - 540) / 60})`}><path d="M-8 700 V0 H8 V700 Z" fill={night} /><path d="M0 -110 L32 -10 L0 26 L-32 -10 Z" fill={night} /></Sheet>) : null}
      </g>
    );
  },
  // Rama presses the bow down.
  (p) => {
    const f = p.frame, calm = ease(f, 18, 44), shame = ease(f, 56, 72);
    return (
      <g transform={`translate(540 1300) scale(${1.04 + 0.0008 * f}) translate(-540 -1300)`}>
        <Vista sky={teal}><circle cx={540} cy={960} r={200} fill={sea} /></Vista>{FOREST}
        <Hill d="M-60 1420 C300 1380 800 1390 1140 1420 V1990 H-60 Z" c={sea} /><Hut x={560} y={1520} s={0.9} />
        <Hill d="M-60 1590 C300 1550 800 1560 1140 1600 V1990 H-60 Z" c={deep} />
        <Lakshmana x={300} y={1830} s={1.46} head={{ look: mix(0.9, 0.2, shame), down: shame, brow: mix(1, -0.9, calm), mouth: shame > 0.5 ? "sad" : "calm" }} tilt={6 * shame} hands={[to([-40, -376], [-70, -270], calm), to([140, -390], [124, -250], calm)]} kinds={["fist", "fist"]} hold={[null, <Bow key="b" s={1} turn={52 * calm} pull={0.8 * (1 - calm)} arrow={calm < 0.6} />]} />
        <Rama x={mix(860, 770, ease(f, 0, 18))} y={1840} s={1.5} flip walk={f < 18 ? f / 3 : 0} head={{ look: 0.9, brow: -0.2, mouth: f > 40 && f < 104 ? "open" : "calm", talk: 0.15 + 0.4 * Math.abs(Math.sin(f / 2.8)) }} hands={[to([-96, -238], [-60, -330], calm), [mix(96, 168, ease(f, 8, 22)), mix(-238, mix(-410, -300, calm), ease(f, 8, 22))]]} />
      </g>
    );
  },
  // The turn: he throws himself down, then holds the crown up.
  (p) => {
    const f = p.frame, A = 50, B = 121;
    if (f < A) { const run = ramp(f, 0, A), part = ease(f, 0, 22); return (
      <g transform={`translate(540 1300) scale(${1.02 + 0.0022 * f}) translate(-540 -1300)`}>
        <Vista sky="#f0a24c"><circle cx={540} cy={980} r={220} fill="#ffd98c" /></Vista>{FOREST}
        <Hill d="M-60 1420 C300 1380 800 1390 1140 1420 V1990 H-60 Z" c={sea} />
        {[-1, 1].map((k) => <g key={k} transform={`translate(${k * mix(-40, 60, part)} 0)`}>{[0, 1, 2].map((i) => <Banner key={i} x={540 + k * (190 + 130 * i) - 60} y={1560} h={420} c={[coral, cream, gold][i]} frame={f} />)}<Elephant x={540 + k * 400} y={1590} s={0.8} flip={k > 0} walk={0} cloth={k > 0 ? brick : teal} /><Soldier x={540 + k * 250} y={1700} s={0.9} walk={0} c={coral} /><Soldier x={540 + k * 440} y={1800} s={1.05} walk={0} c={teal} /></g>)}
        <Bharata x={540} y={mix(1560, 1890, run)} s={mix(0.7, 1.5, run)} walk={f / 2.6} head={{ look: 0, brow: -1.2, mouth: "open", talk: 0.6 }} hands={[[-120, -420 + 20 * Math.sin(f / 2.6)], [120, -420 - 20 * Math.sin(f / 2.6)]]} />
      </g>); }
    const bg = <><Vista sky={teal}><circle cx={540} cy={960} r={210} fill={sea} /></Vista>{FOREST}<Hill d="M-60 1420 C300 1380 800 1390 1140 1420 V1990 H-60 Z" c={sea} /><Hut x={860} y={1540} s={0.95} /><Hill d="M-60 1640 C300 1600 800 1610 1140 1650 V1990 H-60 Z" c={deep} /></>;
    if (f < B) { const t = f - A, down = ease(t, 0, 13), sob = t > 34 ? 5 * Math.abs(Math.sin(t / 3.4)) : 0; return (
      <g transform={`translate(540 1400) scale(${1.06 + 0.0012 * t}) translate(-540 -1400)`}>
        {bg}
        <Rama x={810} y={1725} s={1.42} flip head={{ look: 0.9, down: 1, brow: -1, mouth: "sad" }} tilt={5} hands={[[-96, -238], to([96, -238], [130, -270], ease(t, 26, 40))]} />
        {t > 40 ? [0, 1, 2].map((i) => { const u = ((t + 11 * i) % 33) / 33; return <path key={i} transform={`translate(${642 - 34 * i} ${mix(1640, 1800, u)}) scale(${Math.sin(Math.PI * u)})`} d="M0 -26 C16 -4 18 8 0 18 C-18 8 -16 -4 0 -26 Z" fill="#a8dfe0" />; }) : null}
        <g transform={`translate(${mix(200, 96, down)} ${mix(1810, 1752, down) - sob}) rotate(${84 * down}) scale(1.24)`}><Bharata x={0} y={0} s={1} hands={[to([-96, -238], [-34, -520], down), to([96, -238], [44, -524], down)]} head={{ look: 0, eyes: t > 8 ? 0 : 1, brow: -1.2, mouth: "sad" }} /></g>
      </g>); }
    const t = f - B, up = ease(t, 0, 16);
    return (
      <g transform={`translate(540 1400) scale(${1.06 + 0.0012 * t}) translate(-540 -1400)`}>
        {bg}
        <circle cx={520} cy={1300} r={150 + 8 * Math.sin(f / 6)} fill="#ffd98c" opacity={0.35 * up} />
        <Rama x={810} y={1790} s={1.42} flip head={{ look: 0.9, down: 0.7, brow: -0.8 }} tilt={4} />
        <Bharata x={270} y={1810} s={1.42} kneel head={{ look: 0.9, down: -1, brow: -1, mouth: t < 58 ? "open" : "calm", talk: Math.abs(Math.sin(f / 2.7)) }} tilt={-7} hands={[to([60, -300], [104, -440], up), to([110, -300], [168, -440], up)]} />
        <g transform={`translate(${mix(420, 494, up)} ${mix(1560, 1322, up)})`}><Crown s={1.8} /></g>
      </g>
    );
  },
  // Rama's no, his promise, and fourteen leaves for fourteen years.
  (p) => {
    const f = p.frame, no = ease(f, 4, 14), memory = pop(f, 40), fade = ease(f, 84, 92), M = memory * (1 - fade);
    return (
      <g transform={`translate(540 1300) scale(${1.02 + 0.0006 * f}) translate(-540 -1300)`}>
        <Vista sky={teal}><circle cx={540} cy={1040} r={260} fill={sea} /></Vista>{FOREST}
        <Hill d="M-60 1420 C300 1380 800 1390 1140 1420 V1990 H-60 Z" c={sea} /><Hill d="M-60 1640 C300 1600 800 1610 1140 1650 V1990 H-60 Z" c={deep} />
        {Array.from({ length: 14 }, (_, i) => { const t = pop(f, 92 + 3 * i), a = Math.PI * (1.02 - (1.04 * i) / 13), x = 540 + 410 * Math.cos(a), y = 1080 - 400 * Math.sin(a); return t > 0 ? <Sheet key={i} transform={`translate(${x} ${y}) rotate(${90 - (a * 180) / Math.PI}) scale(${1.25 * t})`}><path d="M0 -52 C34 -20 34 20 0 52 C-34 20 -34 -20 0 -52 Z" fill={[gold, coral, "#8fc7a0"][i % 3]} /><path d="M0 -36 V60" stroke={bark} strokeWidth={6} strokeLinecap="round" /></Sheet> : null; })}
        <Rama x={mix(700, 540, fade)} y={1830} s={1.55} flip={fade < 0.5} head={{ look: fade < 0.5 ? 0.8 : 0, brow: 0.1, mouth: f < 28 || (f > 42 && f < 82) ? "open" : "calm", talk: 0.15 + 0.4 * Math.abs(Math.sin(f / 2.7)), eyes: f > 100 && f < 104 ? 0.1 : 1 }} hands={fade > 0.5 ? [[-50, -300], [50, -300]] : [[-96, -238], [mix(96, 128, no), mix(-238, -440, no)]]} />
        {fade < 0.5 ? <g transform={`translate(${-420 * ease(f, 34, 44)} 0)`}><Bharata x={240} y={1840} s={1.3} kneel head={{ look: 0.9, down: -1, brow: -1.1, mouth: "sad" }} hands={[[104, -400], [160, -400]]} /><g transform={`translate(412 ${1840 + 150 - 520})`}><Crown s={1.6} /></g></g> : null}
        <Medal id="memory" x={320} y={1210} r={250} t={M} c="#e9bd77"><King x={78} y={330} s={0.92} flip head={{ look: 0.8, brow: -1, mouth: "sad" }} hands={[[-96, -238], [150, -390]]} /><Rama x={-120} y={345} s={0.88} head={{ top: "band", look: 0.8, down: 0.5 }} {...PRAY} tilt={6} /></Medal>
      </g>
    );
  },
  // The sandals: lifted, carried home on his head, set on the throne.
  (p) => {
    const f = p.frame, A = 46, B = 88, C = 137;
    if (f < A) { const lift = ease(f, 14, 36); return (
      <g transform={`translate(540 1300) scale(${1.04 + 0.0012 * f}) translate(-540 -1300)`}>
        <Vista sky={deep}><circle cx={540} cy={1180} r={400} fill={teal} /><circle cx={540} cy={1180} r={290} fill={sea} /><Rays x={540} y={1200} r={760} turn={f * 0.5} o={0.6 * lift} c="#ffd98c" n={12} /></Vista>
        <g transform={`translate(540 ${mix(1420, 1210, lift)})`}><Sandals s={2.1} />{[-1, 1].map((k) => <g key={k} transform={`translate(${k * mix(560, 262, ease(f, 2, 14))} 190) rotate(${k > 0 ? 205 : -25})`}><Sheet><path d="M0 0 H-700" stroke={SKIN.brown} strokeWidth={112} strokeLinecap="round" /><path d="M-190 0 H-130" stroke={gold} strokeWidth={130} /><BigHand w={116} kind="open" skin={SKIN.brown} side={k > 0 ? 1 : -1} /></Sheet></g>)}</g>
      </g>); }
    if (f < B) { const t = f - A, w = f / 4; return (
      <g transform={`translate(540 1300) scale(1.03) translate(-540 -1300)`}>
        <Vista sky="#f0a24c"><circle cx={300} cy={930} r={150} fill="#ffd98c" /></Vista>
        <g transform={`translate(${-2.4 * t} 0)`}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <Tree key={i} x={40 + 200 * i} y={1420} s={1.05} kind={(i % 2) as 0 | 1} c={teal} c2={deep} />)}</g>
        <Hill d="M-60 1410 C300 1370 800 1390 1140 1410 V1990 H-60 Z" c={sea} />
        {[0, 1, 2].map((i) => <Soldier key={i} x={40 + 130 * i - 20 + t} y={1620} s={0.72} walk={w + i} c={[teal, coral, brick][i]} />)}
        <Hill d="M-60 1660 C300 1640 800 1640 1140 1660 V1990 H-60 Z" c={teal} />
        <circle cx={560 + 1.4 * t} cy={990} r={170} fill="#fff2c9" opacity={0.5} /><Bharata x={560 + 1.4 * t} y={1830} s={1.5} walk={w} head={{ look: 0.6, brow: -0.3 }} hands={[[-84, -548], [84, -548]]} />
        <g transform={`translate(${560 + 1.4 * t} ${1000 - 12 * Math.abs(Math.sin(w))})`}><Sandals s={0.98} flat={0.55} /></g>
      </g>); }
    const t = f - B, set = ease(t, 4, 26), rule = ease(f, C, C + 14);
    return (
      <g transform={`translate(540 1250) scale(${1.0 + 0.0008 * t}) translate(-540 -1250)`}>
        <Rays x={540} y={1200} r={640} turn={f * 0.4} o={0.6 * set} />
        <Sheet transform={`translate(540 ${mix(560, 770, ease(t, 14, 34))})`}><path d="M-6 0 V330 H6 V0 Z" fill={bark} /><path d="M-230 20 C-200 -130 200 -130 230 20 Q192 -14 154 20 Q116 -14 77 20 Q38 -14 0 20 Q-38 -14 -77 20 Q-116 -14 -154 20 Q-192 -14 -230 20 Z" fill={cream} /><circle cy={-104} r={16} fill={gold} /></Sheet>
        <Floor y={1620} /><Hill d="M250 1700 V1640 H830 V1700 H930 V1780 H150 V1700 Z" c={gold} /><Throne x={540} y={1650} s={1.3} c={teal} />
        <g transform={`translate(540 ${mix(900, 1362, set)})`}><circle r={150 + 10 * Math.sin(f / 7)} fill="#fff2c9" opacity={0.5} /><Sandals s={1.15} flat={0.8} /></g>
        <Bharata x={mix(-160, 210, ease(t, 10, 34))} y={1850} s={1.25} {...HERMIT} kneel={rule > 0.3} walk={t < 34 ? f / 4 : 0} head={{ top: "bun", look: 0.8, down: rule > 0.3 ? -0.5 : 0, brow: -0.2, mouth: rule > 0.5 ? "smile" : "calm" }} {...(rule > 0.3 ? PRAY : { hands: DOWN })} />
        {[[985, 1700, 0.85], [868, 1845, 1.1]].map(([x, y, k], i) => <Priest key={i} x={x + 260 * (1 - ease(t, 22 + 5 * i, 42 + 5 * i))} y={y} s={k} flip kneel={rule > 0.3} head={{ look: 0.8 }} {...(rule > 0.3 ? PRAY : { hands: DOWN })} />)}
      </g>
    );
  },
  // The question, put to us: our own hands hold the crown.
  (p) => {
    const f = p.frame, take = ease(f, 0, 14), turn = Math.sin(f / 17), offer = ease(f, 52, 72), y = mix(1700, 1330, take) - 50 * offer + 7 * Math.sin(f / 8), k = 1.5 - 0.12 * offer;
    return (
      <g transform={`translate(540 1250) scale(${1 + 0.0008 * f}) translate(-540 -1250)`}>
        <Floor y={1600} /><Throne x={540} y={1610} s={1.05} c={teal} />
        <Rays x={540} y={y} r={680} turn={f * 0.5} o={0.55} />
        <g transform={`translate(540 ${y}) rotate(${4 * turn}) scale(${k})`}><BigCrown glint={((f + 20) % 50) / 34} /></g>
        {[-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * 236} ${y + 200}) rotate(${d > 0 ? 238 : -58}) scale(1 ${d})`}><Sheet><path d="M0 0 H-800" stroke={SKIN.brown} strokeWidth={150} strokeLinecap="round" /><path d="M-270 0 H-800" stroke={coral} strokeWidth={184} /><path d="M-270 0 H-240" stroke={gold} strokeWidth={186} /><BigHand w={150} kind="open" skin={SKIN.brown} side={1} /></Sheet></g>)}
        <Spark x={300} y={930} t={((f + 8) % 34) / 22} /><Spark x={800} y={1010} t={((f + 26) % 34) / 22} s={0.8} />
      </g>
    );
  },
  // Next: Lakshmana on guard; a cry from the forest; Sita sends him away.
  (p) => {
    const f = p.frame, cry = f > 76, order = ease(f, 92, 102), sway = Math.sin(f / 14);
    return (
      <g transform={`translate(540 1300) scale(${1.02 + 0.0004 * f}) translate(-540 -1300)`}>
        <Vista sky="#f0a24c"><circle cx={600} cy={880} r={120} fill="#ffd98c" /></Vista>
        <Tree x={920} y={1480} s={1.35} c={teal} c2={deep} sway={-sway} /><Tree x={1040} y={1500} s={1.4} kind={1} c={teal} c2={deep} sway={sway} /><Tree x={60} y={1460} s={1.2} kind={1} c={teal} c2={deep} sway={sway} />
        {cry ? [0, 1, 2].map((i) => { const u = ((f - 76 + 12 * i) % 36) / 36; return <path key={i} d={`M${1010 - 330 * u} ${1130 - 70 * u} q-${46 + 20 * u} ${90 + 50 * u} 0 ${180 + 100 * u}`} fill="none" stroke={brick} strokeWidth={14} strokeLinecap="round" opacity={Math.sin(Math.PI * u)} />; }) : null}
        <Hill d="M-60 1470 C300 1430 800 1440 1140 1470 V1990 H-60 Z" c={sea} /><Hut x={290} y={1640} s={1.22} />
        <Hill d="M-60 1660 C300 1620 800 1630 1140 1670 V1990 H-60 Z" c={teal} />
        <Sita x={300} y={1800} s={1.36} lean={3 * order} head={{ look: 0.9, brow: cry ? (order > 0.5 ? 0.6 : -1) : -0.3, mouth: order > 0.2 && f < 150 ? "open" : cry ? "sad" : "calm", talk: Math.abs(Math.sin(f / 2.6)) }} hands={[[-40, -300], to([40, -300], [168, -410], order)]} kinds={["open", order > 0.4 ? "point" : "open"]} />
        <Lakshmana x={mix(760, 800, order)} y={1830} s={1.42} flip={order > 0.4 || f < 76} head={{ look: 0.9, brow: order > 0.5 ? -1 : cry ? 0 : 0.5, mouth: order > 0.5 ? "sad" : "calm", eyes: f > 130 && f < 134 ? 0.1 : 1 }} hands={order > 0.4 ? [[-104, -260], [60, -330]] : [[-96, -238], [96, -290]]} hold={[order > 0.4 ? <Bow key="b" s={0.95} turn={8} /> : null, order > 0.4 ? null : <Bow key="b" s={0.95} />]} />
      </g>
    );
  },
];
