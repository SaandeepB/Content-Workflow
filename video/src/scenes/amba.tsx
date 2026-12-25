import { interpolate } from "remotion";
import { Arrow, Chariot, City, Cry, held, INK, type P, Person, Puppets, ramp, Umbrella, Vision, type Who } from "./parts";

// Shadow puppets: figures come up from behind the stage and drop out of sight again.
const FEET = 1122;
const smooth = (t: number) => t * t * (3 - 2 * t);
// How far below the stage a puppet is: it comes up at `from` and, if given, goes down at `to`.
const pop = (f: number, from: number, to = 1e6) => 900 * (1 - smooth(ramp(f, from, from + 13)) + smooth(ramp(f, to, to + 13)));

const BLOOMS = ["#fff0c4", "#e0532f", "#f3c86a"];
const Tan: React.FC<{ children: React.ReactNode }> = ({ children }) => <Puppets.Provider value="plain">{children}</Puppets.Provider>;
const Closer: React.FC<{ s?: number; children: React.ReactNode }> = ({ s = 1.12, children }) => <g transform={`translate(540 ${FEET}) scale(${s}) translate(-540 ${-FEET})`}>{children}</g>;

// Cut-leather scenery: a palace arch, and trees.
const Arch: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <g opacity={o} strokeLinejoin="round"><path d="M32 120 H1048 V1150 H958 V470 C958 400 900 392 862 350 C820 300 760 322 722 278 C690 240 640 262 600 226 C576 206 556 214 540 190 C524 214 504 206 480 226 C440 262 390 240 358 278 C320 322 260 300 218 350 C180 392 122 400 122 470 V1150 H32 Z" fill="#a8431c" stroke="#fff0c4" strokeWidth={4} />
    <g fill="none" stroke="#fff0c4" strokeWidth={9} strokeLinecap="round" strokeDasharray="0.1 24"><path d="M100 1130 V470 C104 384 178 376 206 332 C250 280 318 300 344 258 C380 220 430 240 468 206 C500 186 520 190 540 166 C560 190 580 186 612 206 C650 240 700 220 736 258 C762 300 830 280 874 332 C902 376 976 384 980 470 V1130" /></g>
    <g fill="#f3c86a" stroke={INK} strokeWidth={3}>{[540, 700, 1000].flatMap((y) => [66, 1014].map((x) => <path key={`${x}-${y}`} d={`M${x} ${y - 40} l22 40 l-22 40 l-22 -40 Z`} />))}</g></g>
);
const LeafTree: React.FC<{ x: number; h: number; o?: number }> = ({ x, h, o = 1 }) => (
  <g transform={`translate(${x} ${FEET + 30}) scale(${h / 100})`} opacity={o} stroke="#fff0c4" strokeWidth={0.6} strokeLinejoin="round"><path d="M-4 0 C-2 -20 -3 -34 -10 -48 L-6 -50 L0 -40 L7 -52 L11 -49 C4 -34 3 -18 5 0 Z" fill="#6b3416" />
    {[[-15, -58, 14], [15, -60, 14], [0, -56, 13], [-9, -76, 14], [10, -77, 14], [0, -90, 11]].map(([cx, cy, r], i) => <g key={i}><circle cx={cx} cy={cy} r={r} fill={i % 2 ? "#5f7a2c" : "#4c6a28"} /><circle cx={cx} cy={cy} r={r * 0.62} fill="none" stroke="#f3c86a" strokeWidth={1.3} strokeDasharray="0.1 2.9" strokeLinecap="round" /><circle cx={cx} cy={cy} r={r * 0.2} fill="#f3c86a" stroke="none" /></g>)}</g>
);

const Garland: React.FC<{ x: number; y: number; s: number; turn?: number; o?: number }> = ({ x, y, s, turn = 0, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={1.5}>
    {Array.from({ length: 19 }, (_, i) => { const a = -0.85 * Math.PI + (i * 1.7 * Math.PI) / 18; return <circle key={i} cx={-Math.sin(a) * 34 * (1 - 0.18 * Math.cos(a))} cy={Math.cos(a) * 58 + 40} r={i === 8 || i === 9 || i === 10 ? 11 : 8.5} fill={BLOOMS[i % 3]} />; })}
  </g>
);

const Wrath: React.FC<{ x: number; y: number; r: number; o: number; frame: number }> = ({ x, y, r, o, frame }) => <circle cx={x} cy={y} r={r * (1 + 0.04 * Math.sin(frame / 3))} fill="url(#wrath)" opacity={o} />;

const Trident: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
  <g transform={`translate(${x} ${y}) scale(${h / 100})`} fill="none" stroke={INK} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"><path d="M0 0 V-100 M-7.5 -100 C-8.5 -87 8.5 -87 7.5 -100" /><path d="M0 -112 L-2.8 -100 H2.8 Z M-7.5 -107.5 L-9.8 -98.5 H-5.4 Z M7.5 -107.5 L5.4 -98.5 H9.8 Z" fill="#f3c86a" strokeWidth={0.8} /><path d="M-2.6 -80 H2.6" stroke="#c8372f" strokeWidth={2.6} /></g>
);

// Shiva: ash-pale, matted hair with the crescent moon in it, trident beside him.
const Shiva: React.FC<{ x: number; y: number; h: number; frame: number; bless?: boolean; flip?: boolean }> = ({ x, y, h, frame, bless, flip }) => (
  <g><circle cx={x} cy={y - h * 0.62} r={h * 0.72} fill="url(#halo)" />
    <g transform={`rotate(${frame * 0.12} ${x} ${y - h * 0.66})`} stroke="#fff6d8" strokeWidth={7} strokeLinecap="round" opacity={0.85}>{Array.from({ length: 28 }, (_, i) => { const a = (i * Math.PI) / 14, r = h * (i % 2 ? 0.53 : 0.58); return <line key={i} x1={x + Math.cos(a) * h * 0.47} y1={y - h * 0.66 + Math.sin(a) * h * 0.47} x2={x + Math.cos(a) * r} y2={y - h * 0.66 + Math.sin(a) * r} />; })}</g>
    <Trident x={x + (flip ? 1 : -1) * h * 0.25} y={y} h={h * 0.98} /><Person x={x} y={y} h={h} who="shiva" bare flip={flip} pose={bless ? "refuse" : "stand"} />
    <path transform={`translate(${x + (flip ? 1 : -1) * h * 0.052} ${y - h * 1.015}) scale(${((flip ? -1 : 1) * h) / 100} ${h / 100}) rotate(-28)`} d="M-3.6 0 A4.2 4.2 0 1 0 3.6 0 A4.6 4.6 0 0 1 -3.6 0 Z" fill="#fffbe6" stroke={INK} strokeWidth={0.4} /></g>
);

const Axe: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => <g transform={`translate(${x} ${y}) scale(${h / 100})`} stroke={INK} strokeWidth={1} strokeLinejoin="round"><path d="M-1.4 0 V-100 H1.4 V0 Z" fill="#6b431f" /><path d="M1 -95 C7 -96 11 -101 13 -104 C18 -95 18 -82 13 -74 C11 -78 7 -82 1 -83 Z" fill="#d9c7a0" /></g>;

const Tears: React.FC<{ x: number; y: number; frame: number; o: number }> = ({ x, y, frame, o }) => <g opacity={o}>{[0, 1, 2, 3].map((i) => { const t = ((frame + i * 11) % 44) / 44; return <path key={i} transform={`translate(${x + (i % 2) * 20} ${y + t * 330}) scale(${1.5 * (1 - 0.3 * t)})`} d="M0 -12 C7 -2 7 7 0 8 C-7 7 -7 -2 0 -12 Z" fill="#3b8fb0" stroke="#fff0c4" strokeWidth={1.5} opacity={1 - t} />; })}</g>;

const Table: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={3} strokeLinejoin="round">
    {[[-150, "#e0532f"], [-105, "#f3c86a"], [-128, "#7f9c3c"]].map(([cx, c], i) => <circle key={i} cx={cx as number} cy={i === 2 ? -206 : -172} r={25} fill={c as string} />)}
    <path d="M-30 -150 C-62 -184 -50 -226 -18 -236 V-256 H18 V-236 C50 -226 62 -184 30 -150 Z" fill="#b57a34" /><path d="M-45 -196 H45" stroke="#fff0c4" strokeDasharray="0.1 10" strokeWidth={5} strokeLinecap="round" />
    <path d="M78 -150 C78 -200 178 -200 178 -150 Z" fill="#fff6e0" /><path d="M66 -150 H190 L176 -132 H80 Z" fill="#b57a34" />
    <path d="M-215 -150 H215 V-122 H-215 Z" fill="#8c2a20" /><path d="M-190 -122 H-160 L-168 0 H-182 Z M160 -122 H190 L182 0 H168 Z" fill="#5a2412" /><path d={Array.from({ length: 10 }, (_, i) => `M${-210 + i * 42} -122 h42 l-21 34 Z`).join(" ")} fill="#f3c86a" />
  </g>
);

const Banner: React.FC<{ x: number; y: number; h: number; fill: string; frame: number }> = ({ x, y, h, fill, frame }) => { const w = Math.sin(frame / 7 + x) * 9; return <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d={`M0 0 V${-h}`} strokeWidth={8} /><path d={`M0 ${-h} C40 ${-h - 14 + w} 80 ${-h + 24 - w} 135 ${-h + 30 + w} L0 ${-h + 92} Z`} fill={fill} /></g>; };

const Water: React.FC<{ y: number; frame: number; o?: number }> = ({ y, frame, o = 1 }) => <g opacity={o}><path d={`M0 ${y} C260 ${y - 22} 520 ${y + 22} 780 ${y - 8} C900 ${y - 20} 1000 ${y - 8} 1080 ${y - 14} V1400 H0 Z`} fill="#256a80" stroke="#fff0c4" strokeWidth={4} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${((i * 173 + frame * 1.3) % 1300) - 150} ${y + 30 + (i % 4) * 24} q30 -13 60 0 t60 0`} fill="none" stroke="#fff0c4" strokeOpacity={0.6} strokeWidth={4} />)}</g>;

const KINGS: [Who, number][] = [["dhrishtadyumna", 745], ["dussasana", 900]];

// Frame numbers follow the narration.
export const amba: ((p: P) => React.ReactNode)[] = [
  // Hook: seized, turned away, sworn to revenge
  (p) => {
    const f = p.frame, pull = 70 * Math.sin(Math.PI * ramp(f, 0, 52)), end = f > 126;
    return <Closer><Wrath x={540} y={680} r={560} o={ramp(f, 134, 156)} frame={f} />
      {end ? null : <Person x={345 - pull} y={FEET + pop(f, -20, 50)} h={650} who="devavrata" bare pose="ask" bend={-7} />}
      <Person x={interpolate(f, [0, 26, 52, 66, 124, 138], [690, 690 - pull, 640, 320, 320, 540], held)} y={FEET} h={interpolate(f, [124, 142], [560, 720], held)} who="amba" flip={f < 58} pose={f < 118 ? "ask" : f < 136 ? "stand" : "refuse"} bend={interpolate(f, [0, 20, 52, 62, 96, 112, 126, 136], [-8, -14, -14, 4, 4, 12, 12, 0], held)} />
      <Person x={780} y={FEET + pop(f, 54, 122)} h={630} who="salwa" flip pose={f > 70 ? "refuse" : "stand"} />
      <g opacity={0.9}><Person x={185} y={FEET + pop(f, 142)} h={500} who="devavrata" bare flip /><Person x={895} y={FEET + pop(f, 150)} h={500} who="salwa" /></g></Closer>;
  },
  // Choosing a husband; carried off with her sisters; the brother they are meant for
  (p) => {
    const f = p.frame, tree = ramp(f, 78, 92), x = interpolate(f, [74, 136], [-560, 300], { ...held, easing: (t) => 1 - (1 - t) ** 2 }), gone = f > 104;
    return <><Arch o={1 - tree} /><LeafTree x={90} h={800} o={tree * 0.95} /><LeafTree x={560} h={660} o={tree * 0.95} />
      {gone ? null : <><Person x={250} y={FEET + pop(f, -20, 86)} h={590} who="amba" pose="ask" bend={3} /><Garland x={428} y={735 + pop(f, -20, 86)} s={1.25} turn={4 * Math.sin(f / 9)} /></>}
      <Person x={590} y={FEET + pop(f, -20, 82)} h={600} who="salwa" flip />
      {KINGS.map(([who, kx], i) => <Person key={who} x={kx} y={FEET + pop(f, -20, 85 + i * 3)} h={560 - i * 20} who={who} flip />)}
      <g transform="translate(0 290) scale(.74)"><Chariot x={x / 0.74} y={1112} frame={f} moving={f < 136} flag="#aeb9d4"><Tan><Person x={-140} y={-108} h={430} who="ambalika" /><Person x={-70} y={-108} h={445} who="ambika" /><Person x={0} y={-108} h={465} who="amba" bend={-8} pose="ask" flip /><Person x={92} y={-108} h={540} who="devavrata" bare pose="slung" /></Tan></Chariot></g>
      <g transform={`translate(0 ${pop(f, 166)})`}><Umbrella x={885} y={FEET} h={700} /><Person x={860} y={FEET} h={520} who="brother" flip pose="ask" /></g></>;
  },
  // "I have already chosen": and he lets her go
  (p) => {
    const f = p.frame, seen = ramp(f, 40, 54), go = smooth(ramp(f, 112, 158)), step = go > 0 && go < 1 ? Math.abs(Math.sin(f / 4)) * 12 : 0;
    return <><LeafTree x={80} h={860} /><Vision id="chosen" x={790} y={400} r={205} o={seen}><Tan><Person x={790} y={625} h={390} who="salwa" flip pose="ask" /></Tan></Vision>
      <Person x={270} y={FEET} h={660} who="devavrata" bare pose={f > 104 ? "ask" : "stand"} bend={f > 104 ? 4 : 0} />
      <Person x={600 + 270 * go} y={FEET - step} h={560 - 60 * go} who="amba" flip={f < 40} pose={f < 40 ? "refuse" : f < 108 ? "ask" : "stand"} /></>;
  },
  // He laughs, then shows her the man who took her
  (p) => {
    const f = p.frame, laugh = 1 - ramp(f, 38, 46), loom = smooth(ramp(f, 98, 122));
    return <><Arch /><Closer s={1.06}><g opacity={0.5 * loom}><Person x={330} y={1240 + 700 * (1 - loom)} h={1010} who="devavrata" bare /></g><Wrath x={330} y={620} r={430} o={0.6 * loom} frame={f} />
      <Person x={300} y={FEET} h={550} who="amba" pose={f < 50 ? "ask" : "stand"} bend={interpolate(f, [44, 66, 100, 124], [0, 7, 7, 14], held)} />
      <Person x={790} y={FEET - 10 * laugh * Math.abs(Math.sin(f / 2.6))} h={670} who="salwa" flip pose={f < 44 ? "stand" : f < 100 ? "refuse" : "ask"} bend={-9 * laugh + 3 * laugh * Math.sin(f / 2.6)} /><g style={{ "--light": "#a3201a" } as React.CSSProperties}><Cry x={700} y={510} frame={f} o={laugh * ramp(f, 6, 12)} s={1.1} /></g></Closer></>;
  },
  // Tears, the garland, and a closed door
  (p) => {
    const f = p.frame, drop = ramp(f, 146, 168), leave = smooth(ramp(f, 186, 212));
    return <><Arch /><Closer s={1.06}><Person x={330} y={FEET} h={590} who="amba" pose={f > 74 ? "ask" : "stand"} bend={interpolate(f, [4, 20, 74, 86, 150, 176], [12, 12, 12, 2, 2, 13], held)} />
      <Tears x={388} y={625} frame={f} o={ramp(f, 4, 14) * (1 - ramp(f, 74, 84)) + ramp(f, 172, 186)} />
      <Garland x={508 + 40 * drop} y={interpolate(drop * drop, [0, 1], [730, 1015])} s={1.35} turn={4 * Math.sin(f / 9) * (1 - drop) + 74 * drop} o={ramp(f, 74, 86)} />
      <Person x={810 + 420 * leave} y={FEET - (leave > 0 && leave < 1 ? Math.abs(Math.sin(f / 4)) * 12 : 0)} h={650} who="salwa" flip={f < 184} pose={f > 142 && f < 184 ? "refuse" : "stand"} /></Closer></>;
  },
  // Too ashamed to go home; one by one the guilty rise, and one stands over them all
  (p) => {
    const f = p.frame, away = ramp(f, 54, 66), big = f > 172;
    return <><g opacity={0.8 * (1 - away)} transform="translate(0 220) scale(.8)"><g transform="translate(-130 0)"><City y={1010} lit={0.8} /></g></g><LeafTree x={960} h={900} o={1 - ramp(f, 92, 106)} />
      <Wrath x={720} y={560} r={600} o={ramp(f, 180, 204)} frame={f} />
      <Person x={150} y={FEET + pop(f, 94, 172)} h={520} who="kasi" pose="ask" />
      <Person x={335} y={FEET + pop(f, 118, 174)} h={550} who="salwa" />
      <g opacity={0.92}><Person x={900} y={FEET + pop(f, 142, 170)} h={510} who="amba" flip /></g>
      <Person x={735} y={FEET + 70 + 1.3 * pop(f, 178)} h={930} who="devavrata" bare flip />
      <Person x={interpolate(f, [4, 50, 172, 188], [760, 600, 600, 270], held)} y={FEET} h={interpolate(f, [172, 188], [590, 540], held)} who="amba" flip={f < 36} pose={big ? "refuse" : "stand"} bend={interpolate(f, [20, 44, 62, 78, 176, 188], [0, 13, 13, 2, 2, 0], held)} /></>;
  },
  // The old teacher commands, Bhishma refuses, and neither arrow gets through
  (p) => {
    const f = p.frame, fight = f > 194, heart = ramp(f, 134, 148) * (1 - ramp(f, 188, 196)), fly = (f - 200) % 13, lost = ramp(f, 230, 246), sparks = fight ? Math.max(0, 1 - Math.abs(fly - 9) / 4) * (1 - lost) : 0;
    return <><g opacity={0.95}><LeafTree x={60} h={760} /><LeafTree x={1020} h={760} /></g><Vision id="heart" x={540} y={365} r={175} o={heart}><Tan><Person x={540} y={562} h={340} who="salwa" flip pose="ask" /></Tan></Vision>
      <Person x={540} y={FEET + pop(f, -20, 188)} h={490} who="amba" flip={f < 100} bend={f > 104 ? 9 : 0} />
      {fight ? null : <g transform="translate(262 0) scale(-1 1)"><Axe x={125} y={FEET} h={520} /></g>}
      <Person x={fight ? 200 : 262} y={FEET} h={630} who="teacher" pose={fight ? (lost > 0.4 ? "slung" : "draw") : f > 44 && f < 100 ? "ask" : "stand"} draw={fly < 5 ? fly / 5 : 0.1} bend={12 * lost} />
      <Person x={fight ? 880 : 845} y={FEET} h={630} who="devavrata" bare flip pose={fight ? (lost > 0.4 ? "slung" : "draw") : f > 100 ? "refuse" : "stand"} draw={fly < 5 ? fly / 5 : 0.1} bend={f < 100 ? 5 : 0} />
      {fight && lost < 0.4 && fly > 4 && fly < 11 ? <><Arrow x={interpolate(fly, [4, 10], [395, 528])} y={680} len={120} angle={0} trail={0.25} /><Arrow x={interpolate(fly, [4, 10], [685, 552])} y={680} len={120} angle={180} trail={0.25} /></> : null}
      <g opacity={sparks} stroke="#c2210f" strokeWidth={9} strokeLinecap="round">{Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5; return <line key={i} x1={540 + Math.cos(a) * 30} y1={680 + Math.sin(a) * 30} x2={540 + Math.cos(a) * 92} y2={680 + Math.sin(a) * 92} />; })}</g></>;
  },
  // Her own vow, then twelve years in the river
  (p) => {
    const f = p.frame, years = ramp(f, 80, 92), day = ((f - 84) % 26) / 26, count = interpolate(f, [92, 166], [0, 12], held), night = Math.floor((f - 84) / 26) % 2 === 1, a = Math.PI * (1 - day);
    return <><Wrath x={540} y={640} r={600} o={1 - years} frame={f} />
      <Vision id="target" x={835} y={390} r={170} o={ramp(f, 10, 24) * (1 - ramp(f, 72, 82))}><Tan><Person x={835} y={585} h={330} who="devavrata" bare flip /></Tan><circle cx={835} cy={390} r={170} fill="none" stroke="#c2210f" strokeWidth={26} opacity={0.8} /></Vision>
      <g opacity={years}><rect x={0} y={100} width={1080} height={1100} fill="#1d1746" opacity={night ? 0.6 : 0} />
        <g transform={`translate(${540 + Math.cos(a) * 430} ${760 - Math.sin(a) * 340})`}>{night ? <path d="M-30 -52 A60 60 0 1 0 52 30 A50 50 0 0 1 -30 -52 Z" fill="#fffbe6" stroke={INK} strokeWidth={3} /> : <><circle r={120} fill="url(#halo)" /><circle r={56} fill="#e0532f" stroke="#fff0c4" strokeWidth={6} strokeDasharray="0.1 14" strokeLinecap="round" /></>}</g></g>
      <Person x={interpolate(f, [70, 88], [400, 540], held)} y={FEET} h={interpolate(f, [70, 88], [680, 600], held)} who="amba" pose={f > 78 ? "pray" : "refuse"} bend={0} />
      <g transform={`translate(0 ${380 * (1 - years)})`}><Water y={985} frame={f} /></g>
      <g opacity={years}>{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={155 + i * 70} cy={1105} r={19} fill={i < count ? "#fff0c4" : INK} stroke="#f3c86a" strokeWidth={5} />)}</g></>;
  },
  // Shiva's promise: born again, a warrior, and the arrow is for Bhishma
  (p) => {
    const f = p.frame, again = ramp(f, 112, 132), orb = ramp(f, 122, 138) * (1 - ramp(f, 150, 162)), war = f > 146;
    return <><g transform={`translate(0 ${pop(f, 2, 196)})`}><Shiva x={735} y={FEET} h={690} frame={f} bless={f > 74} flip /></g>
      {war ? null : <Person x={270} y={FEET - 60 * again} h={600} who="amba" kneel pose="pray" o={1 - again} />}
      <g opacity={orb}><circle cx={270} cy={820} r={230} fill="url(#halo)" /><circle cx={270} cy={820} r={46 + 6 * Math.sin(f / 4)} fill="#fffbe6" filter="url(#glow)" /></g>
      <Wrath x={270} y={680} r={430} o={ramp(f, 198, 216)} frame={f} />
      <Person x={270} y={FEET + pop(f, 150)} h={670} who="warrior" pose={f > 192 ? "draw" : "slung"} draw={ramp(f, 206, 236)} />
      <Person x={850} y={FEET + pop(f, 206)} h={650} who="bhishma" flip pose="slung" /></>;
  },
  // The question: everyone who failed her has turned his back
  (p) => {
    const f = p.frame;
    return <><Arch /><circle cx={540} cy={720} r={430} fill="url(#halo)" />
      <Person x={125} y={FEET} h={520} who="kasi" flip /><Person x={300} y={FEET} h={560} who="salwa" flip /><Person x={785} y={FEET} h={600} who="devavrata" bare /><Person x={955} y={FEET} h={550} who="teacher" />
      <Person x={540} y={FEET} h={650} who="amba" flip={f % 90 > 45} pose="ask" /></>;
  },
  // Teaser: a feast, a king, and the man behind the curtain
  (p) => {
    const f = p.frame, army = smooth(ramp(f, 96, 122)), peek = smooth(ramp(f, 44, 62));
    return <><Arch />{[[150, "#5d2c78"], [310, "#5d2c78"], [470, "#8c2a20"], [630, "#5d2c78"]].map(([x, c], i) => <Banner key={i} x={x as number} y={FEET + 900 * (1 - smooth(ramp(f, 92 + i * 6, 112 + i * 6)))} h={i % 2 ? 860 : 780} fill={c as string} frame={f} />)}
      <Person x={245} y={FEET} h={640} who="shalya" pose="ask" bend={3 * Math.sin(f / 9)} /><Table x={500} y={FEET} />
      <Person x={920 - 90 * peek} y={FEET} h={620} who="duryodhana" flip pose={army > 0.5 ? "ask" : "stand"} bend={7 * peek} />
      <g stroke={INK} strokeWidth={4} fill="#7a1c20"><path d={`M${865 + 70 * peek} 130 C${845 + 70 * peek} 500 ${880 + 70 * peek} 800 ${850 + 70 * peek} 1200 H1100 V130 Z`} /><path d={`M${930 + 50 * peek} 130 C${915 + 50 * peek} 500 ${945 + 50 * peek} 800 ${925 + 50 * peek} 1200 M${1000 + 30 * peek} 130 C${990 + 30 * peek} 500 ${1015 + 30 * peek} 800 ${1000 + 30 * peek} 1200`} fill="none" stroke="#f3c86a" strokeDasharray="0.1 16" strokeWidth={6} strokeLinecap="round" /></g>
    </>;
  },
];
