import { interpolate, random } from "remotion";
import { Chariot, City, Crown, GOLD, Ground, Hall, held, INK, LIGHT, type P, Person, ramp, River, Sky, Throne, Umbrella, Vision } from "./parts";

const bob = (f: number, k = 0) => Math.sin(f / 13 + k) * 6;

const Boat: React.FC<{ x: number; y: number; s?: number; tilt?: number; children?: React.ReactNode }> = ({ x, y, s = 1, tilt = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`} stroke={GOLD} strokeWidth={4} strokeLinejoin="round">
    {children}
    <path d="M-215 -78 C-150 -40 150 -40 215 -78 C195 0 120 30 0 30 C-120 30 -195 0 -215 -78 Z" fill="#6b4a2a" /><path d="M-190 -34 C-110 -2 110 -2 190 -34" fill="none" strokeWidth={2.5} />
  </g>
);

const Hut: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={GOLD} strokeWidth={3} strokeLinejoin="round">
    <path d="M-120 0 V-170 H120 V0 Z" fill="#3a2a1c" /><path d="M-36 0 V-110 C-36 -140 36 -140 36 -110 V0 Z" fill="#e3bd6d" fillOpacity={0.75} /><path d="M-175 -150 L0 -320 L175 -150 C110 -170 -110 -170 -175 -150 Z" fill="#7c693f" />
    <path d="M-90 -205 L-110 -165 M-45 -245 L-56 -168 M0 -285 V-168 M45 -245 L56 -168 M90 -205 L110 -165" fill="none" strokeWidth={2} opacity={0.6} />
  </g>
);

const Lamp: React.FC<{ x: number; y: number; s: number; flame: number; frame: number }> = ({ x, y, s, flame, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-50 0 C-36 52 36 52 50 0 C24 12 -24 12 -50 0 Z M-14 38 L-26 66 H26 L14 38 Z" fill="#8a6840" stroke={INK} strokeWidth={4} />
    <g transform={`translate(0 6) scale(${0.35 + 0.65 * flame} ${flame * (1 + 0.1 * Math.sin(frame / 2.5))})`} opacity={flame > 0.03 ? 1 : 0}><path d={`M0 0 C-26 -18 ${Math.sin(frame / 4) * 8} -60 0 -104 C10 -62 28 -18 0 0 Z`} fill="#d9571f" stroke="#a8301c" strokeWidth={2} /><path d="M0 -4 C-11 -16 -4 -38 0 -58 C6 -38 12 -16 0 -4 Z" fill="#fff0b0" /></g></g>
);

const PETALS = ["#f3a6bd", "#f6e2a8", "#e8893a", "#fbf7ea"];
const Petals: React.FC<{ frame: number; from: number; o?: number }> = ({ frame, from, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: 42 }, (_, i) => {
    const y = -220 + (frame - from) * (6 + 4 * random(`pv${i}`)) - random(`py${i}`) * 900, wrap = y > 1090 ? ((y - 1090) % 1310) - 220 : y;
    return <path key={i} transform={`translate(${random(`px${i}`) * 1080 + Math.sin(frame / 14 + i) * 26} ${wrap}) rotate(${frame * (2 + random(`pr${i}`) * 3) + i * 40}) scale(${1 + 0.7 * random(`ps${i}`)})`} d="M0 -15 C12 -8 12 8 0 15 C-12 8 -12 -8 0 -15 Z" fill={PETALS[i % 4]} stroke={GOLD} strokeWidth={1} />;
  })}</g>
);

const God: React.FC<{ x: number; y: number; flip?: boolean; o: number; frame: number }> = ({ x, y, flip, o, frame }) => (
  <g opacity={o} transform={`translate(0 ${bob(frame, x)})`}><circle cx={x} cy={y - 110} r={190} fill="url(#halo)" /><Person x={x} y={y} h={250} who="indra" flip={flip} pose="ask" /><g fill="#dfe4f2" stroke={GOLD} strokeWidth={2.5}><ellipse cx={x - 62} cy={y + 6} rx={62} ry={24} /><ellipse cx={x + 62} cy={y + 6} rx={62} ry={24} /><ellipse cx={x} cy={y - 4} rx={74} ry={32} /></g></g>
);

const Loose: React.FC<{ x: number; y: number; s: number; turn?: number; o?: number }> = ({ x, y, s, turn = 0, o = 1 }) => <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`} opacity={o} filter="url(#glow)"><Crown fill="#f0b83a" /></g>;

// Children who will never be born: pale, and gone one after another.
const Unborn: React.FC<{ at: [number, number][]; h: number; o: number; gone: (i: number) => number; frame: number }> = ({ at, h, o, gone, frame }) => <g>{at.map(([x, y], i) => { const g = gone(i); return <g key={i} opacity={o * (1 - g)}><circle cx={x} cy={y - h / 2} r={h * 0.8} fill="url(#halo)" /><Person x={x} y={y - 90 * g + bob(frame, i) / 2} h={h * (i % 2 ? 0.86 : 1)} who="child" pose="ask" flip o={0.75} /></g>; })}</g>;

// Frame numbers follow the narration.
export const bhishmasVow: ((p: P) => React.ReactNode)[] = [
  // Hook: the crown goes, the children go, and the father has his bride
  (p) => {
    const f = p.frame, off = ramp(f, 16, 54), wed = ramp(f, 104, 122);
    return <><Sky {...p} moon={[540, 345, 205]} /><Ground y={1080} />
      <Person x={478} y={535} h={290} who="shantanu" pose="ask" o={wed} /><Person x={612} y={535} h={262} who="satyavati" flip o={wed} />
      <Unborn at={[[215, 1105], [345, 1112], [765, 1112], [890, 1105]]} h={270} o={ramp(f, 40, 56)} gone={(i) => ramp(f, 70 + i * 7, 92 + i * 7)} frame={f} />
      <Person x={540} y={1110} h={560} who="devavrata" bare pose={f > 58 && f < 104 ? "pray" : "stand"} bend={interpolate(f, [60, 76, 104, 118], [0, 7, 7, 3], held)} />
      <Loose x={interpolate(off, [0, 1], [540, 800])} y={592 - 210 * Math.sin(Math.PI * off * 0.6)} s={5.6} turn={30 * off} o={1 - ramp(f, 44, 60)} /></>;
  },
  // The king on the bank, the fisherman's daughter in her boat
  (p) => {
    const f = p.frame, near = ramp(f, 0, 80), k = near * (2 - near);
    return <><Sky {...p} moon={[660, 400, 205]} /><River frame={f} />
      <path d="M0 1020 C120 1010 300 1030 400 1095 C430 1130 330 1165 0 1170 Z" fill={INK} stroke={GOLD} strokeOpacity={0.55} strokeWidth={3} />
      <circle cx={interpolate(k, [0, 1], [960, 745])} cy={830} r={300} fill="url(#halo)" opacity={ramp(f, 54, 72)} />
      <Boat x={interpolate(k, [0, 1], [960, 745])} y={1085 + bob(f)} tilt={Math.sin(f / 15) * 1.6}><Person x={-20} y={-30} h={440} who="satyavati" flip pose="ask" bend={3 * Math.sin(f / 12)} /><path d={`M${-132 + 12 * Math.sin(f / 12)} -330 L${-222 + 22 * Math.sin(f / 12)} -20`} stroke="#a08a5a" strokeWidth={11} strokeLinecap="round" /><ellipse cx={-227 + 23 * Math.sin(f / 12)} cy={-2} rx={15} ry={34} transform="rotate(18 -227 -2)" fill="#a08a5a" /></Boat>
      <Person x={215} y={1108} h={600} who="shantanu" pose={f > 18 ? "ask" : "stand"} bend={interpolate(f, [14, 34], [0, 5], held)} /></>;
  },
  // One condition; the heir who stands in its way
  (p) => {
    const f = p.frame, son = ramp(f, 60, 74) * (1 - ramp(f, 116, 126)), heir = ramp(f, 120, 134) * (1 - ramp(f, 226, 240)), go = ramp(f, 214, 270), step = go > 0 && go < 1 ? Math.abs(Math.sin(f / 5)) * 9 : 0;
    return <><Sky {...p} moon={[540, 395, 170]} /><Hut x={945} y={1050} s={1.35} /><Ground y={1070} />
      <Vision id="throne" x={540} y={395} r={215} o={Math.max(son, heir)}><Throne x={540} y={606} s={1.05} /><Person x={540} y={575} h={205} who="child" o={son} /><g opacity={son}><Loose x={540} y={394} s={2.3} /></g><Person x={540} y={608} h={335} who="devavrata" o={heir} /></Vision>
      <Person x={990} y={1098} h={430} who="satyavati" flip />
      <Person x={775} y={1112} h={540} who="fisherman" flip pose={f < 62 ? "refuse" : f < 118 ? "ask" : "stand"} />
      <Person x={interpolate(go, [0, 1], [290, 95])} y={1112 - step} h={580} who="shantanu" flip={f > 212} pose={f > 118 && f < 212 ? "ask" : "stand"} bend={interpolate(f, [180, 206, 214, 226], [0, 5, 5, 14], held)} /></>;
  },
  // He says he wants no wife; the picture in his mind says otherwise
  (p) => {
    const f = p.frame, her = ramp(f, 84, 98) * (1 - ramp(f, 164, 174)), line = ramp(f, 168, 182), flame = interpolate(f, [186, 246], [1, 0.12], held);
    return <><Hall frame={f} lit={interpolate(f, [166, 190], [0.7, 0.2], held)} /><Ground y={1060} />
      <Vision id="her" x={560} y={390} r={200} o={her}><path d="M340 545 H780 V640 H340 Z" fill="#2b57a8" /><Boat x={565} y={566 + bob(f) / 2} s={0.62}><Person x={0} y={-30} h={400} who="satyavati" flip pose="ask" /></Boat></Vision>
      <Vision id="line" x={560} y={390} r={200} o={line}><circle cx={560} cy={390} r={200} fill={INK} opacity={0.72 * (1 - flame)} /><Lamp x={560} y={430} s={1.75} flame={flame} frame={f} /></Vision>
      <Throne x={815} y={1075} s={1.75} /><Person x={800} y={1105} h={555} who="shantanu" flip pose={f > 84 && f < 166 ? "refuse" : f >= 168 ? "ask" : "stand"} bend={interpolate(f, [0, 80, 92, 164, 178], [13, 13, 3, 3, 9], held)} />
      <Person x={270} y={1108} h={580} who="devavrata" pose={f < 84 ? "ask" : "stand"} bend={interpolate(f, [170, 200], [0, 4], held)} /></>;
  },
  // The minister's whisper, then the road to the river
  (p) => {
    const f = p.frame, ride = ramp(f, 60, 74), x = interpolate(f, [60, 128], [-160, 285], held);
    return <><Sky {...p} moon={[560, 400, 200]} /><g opacity={ride}><River frame={f} /></g>
      <g opacity={1 - ride}><Ground y={1060} /><Hall frame={f} lit={0.55} /><Person x={510} y={590} h={300} who="satyavati" o={ramp(f, 26, 42)} /><Person x={360} y={1108} h={590} who="devavrata" bend={interpolate(f, [8, 24], [0, 5], held)} /><Person x={655} y={1108} h={540} who="minister" flip pose="ask" bend={9} /></g>
      <g opacity={ride}><path d="M0 1062 C300 1040 760 1050 1080 1030 V1920 H0 Z" fill={INK} stroke={GOLD} strokeOpacity={0.55} strokeWidth={3} /><Hut x={960} y={1050} s={1.15} />
        <g transform="translate(0 220) scale(.8)"><Chariot x={x} y={1100} frame={f} moving={f < 128} flag="#aeb9d4"><Person x={-20} y={-108} h={420} who="devavrata" pose={f > 124 ? "ask" : "stand"} /></Chariot></g>
        <Person x={915} y={1108} h={490} who="fisherman" flip pose={f > 112 ? "ask" : "stand"} /></g></>;
  },
  // The fear, and the crown that answers it
  (p) => {
    const f = p.frame, seen = ramp(f, 6, 22), t = ramp(f, 108, 140), k = t * t * (3 - 2 * t), threat = seen * (1 - ramp(f, 104, 124));
    return <><Sky {...p} moon={[560, 395, 170]} /><Hut x={960} y={1050} s={1.25} /><Ground y={1070} />
      <Vision id="rival" x={560} y={395} r={215} o={seen}><circle cx={560} cy={395} r={215} fill="#8c2413" opacity={0.35 * threat} /><Person x={485} y={612} h={375} who="devavrata" pose="draw" draw={ramp(f, 26, 62)} o={threat} /><Person x={interpolate(f, [106, 130], [672, 560], held)} y={600} h={215} who="child" flip={f < 110} pose={f < 110 ? "pray" : "stand"} bend={f < 110 ? 9 : 0} /></Vision>
      <Person x={815} y={1112} h={550} who="fisherman" flip pose={f < 104 ? "refuse" : "stand"} />
      <Person x={270} y={1112} h={610} who="devavrata" bare={f >= 108} pose={f > 100 ? "ask" : "stand"} />
      {f >= 108 ? <Loose x={interpolate(k, [0, 1], [270, 560])} y={interpolate(k, [0, 1], [548, 402]) - 110 * Math.sin(Math.PI * k)} s={interpolate(k, [0, 1], [6.1, 2.7])} turn={360 * k} /> : null}</>;
  },
  // The second vow: the children fade out, one by one
  (p) => {
    const f = p.frame, oath = ramp(f, 50, 66), alone = ramp(f, 116, 170);
    return <><Sky {...p} moon={[360, 430, 215]} /><Ground y={1075} />
      <circle cx={360} cy={760} r={interpolate(alone, [0, 1], [300, 520])} fill="url(#halo)" opacity={oath} />
      <Unborn at={[[585, 1100], [690, 1112], [795, 1100]]} h={285} o={ramp(f, 4, 20)} gone={(i) => ramp(f, 116 + i * 14, 142 + i * 14)} frame={f} />
      <Person x={960} y={1108} h={510} who="fisherman" flip pose={f < 50 ? "ask" : "stand"} bend={interpolate(f, [150, 180], [0, 10], held)} />
      <Person x={340} y={1112} h={640} who="devavrata" bare pose={f > 50 ? "refuse" : "stand"} /></>;
  },
  // Flowers, a new name, a mother, and the ride home
  (p) => {
    const f = p.frame, home = ramp(f, 208, 222), name = ramp(f, 66, 84) * (1 - ramp(f, 150, 166)), awe = ramp(f, 130, 142), mother = ramp(f, 152, 168);
    return <><Sky {...p} moon={[540, 430, 200]} />
      <g opacity={1 - home}><Ground y={1075} /><circle cx={interpolate(mother, [0, 1], [540, 330])} cy={780} r={420 + 40 * awe * Math.sin(f / 5)} fill="url(#halo)" opacity={0.4 + 0.6 * awe} />
        <g opacity={awe * (1 - ramp(f, 152, 164))} stroke={LIGHT} strokeWidth={6} strokeLinecap="round">{Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12 + f * 0.004, far = (i % 2 ? 430 : 500) * (0.75 + 0.25 * awe); return Math.sin(a) > 0.6 ? null : <line key={i} x1={540 + Math.cos(a) * 365} y1={770 + Math.sin(a) * 365} x2={540 + Math.cos(a) * far} y2={770 + Math.sin(a) * far} opacity={0.8} />; })}</g>
        <God x={165} y={560} o={name} frame={f} /><God x={915} y={560} flip o={name} frame={f} />
        <Person x={interpolate(mother, [0, 1], [540, 330])} y={1112} h={620} who="devavrata" bare pose={f > 156 ? "pray" : "stand"} bend={interpolate(f, [156, 176], [0, 15], held)} />
        <Person x={interpolate(mother, [0, 1], [900, 740])} y={1112} h={540} who="satyavati" flip pose={f > 178 ? "ask" : "stand"} o={mother} /></g>
      <g opacity={home}><City y={1010} lit={1} /><Ground y={1060} /><g transform="translate(0 110) scale(.9)"><Chariot x={interpolate(f, [206, 264], [130, 420], held)} y={1105} frame={f} flag="#aeb9d4"><Person x={-95} y={-108} h={370} who="satyavati" /><Person x={50} y={-108} h={415} who="devavrata" bare /></Chariot></g></g>
      <Petals frame={f} from={-105} /></>;
  },
  // The gift: death must wait for his word
  (p) => {
    const f = p.frame, give = ramp(f, 38, 66), k = give * give * (3 - 2 * give), death = ramp(f, 70, 88), come = ramp(f, 72, 112), stop = f > 112;
    return <><Hall frame={f} lit={interpolate(f, [70, 92, 118, 140], [1, 0.25, 0.25, 0.8], held)} /><Ground y={1060} />
      <circle cx={540} cy={800} r={400} fill="url(#halo)" opacity={k} />
      <Person x={215} y={1108} h={560} who="shantanu" pose={f < 72 ? "ask" : "stand"} bend={interpolate(f, [4, 20], [0, 4], held)} />
      <g opacity={death * (1 - 0.35 * ramp(f, 130, 165))}><defs><radialGradient id="dread"><stop offset="0" stopColor="#02040c" stopOpacity={0.95} /><stop offset="1" stopColor="#02040c" stopOpacity={0} /></radialGradient></defs><circle cx={interpolate(come, [0, 1], [1080, 915])} cy={760} r={480} fill="url(#dread)" /><g transform={`translate(${interpolate(come, [0, 1], [1100, 915])} 1112) rotate(${stop ? -interpolate(f, [120, 140], [0, 9], held) : 0})`} stroke={GOLD} strokeWidth={3} strokeLinejoin="round"><path d="M-125 0 C-120 -260 -100 -430 -62 -540 C-50 -640 50 -640 62 -540 C100 -430 120 -260 125 0 Z" fill={INK} /><path d="M-40 -540 C-36 -606 36 -606 40 -540 C34 -490 -34 -490 -40 -540 Z" fill="#02040c" /><circle cx={-15} cy={-548} r={5} fill="#d9571f" stroke="none" /><circle cx={13} cy={-548} r={5} fill="#d9571f" stroke="none" /><path d="M-30 -470 C-44 -300 -40 -140 -56 -8 M30 -470 C44 -300 40 -140 56 -8" fill="none" strokeWidth={2} opacity={0.6} /></g></g>
      <Person x={560} y={1112} h={620} who="devavrata" bare flip={f < 98} pose={f < 74 ? "pray" : f > 110 ? "refuse" : "stand"} bend={f < 74 ? 9 : 0} />
      {f < 74 ? <circle cx={interpolate(k, [0, 1], [355, 480])} cy={interpolate(k, [0, 1], [752, 730]) - 60 * Math.sin(Math.PI * k)} r={26 + 4 * Math.sin(f / 4)} fill={LIGHT} filter="url(#glow)" opacity={ramp(f, 34, 42) * (1 - ramp(f, 66, 74))} /> : null}</>;
  },
  // The question: a happy father, and what it cost
  (p) => {
    const f = p.frame;
    return <><Sky {...p} moon={[330, 430, 215]} /><Ground y={1080} /><Umbrella x={250} y={1080} h={640} />
      <Person x={180} y={1100} h={440} who="shantanu" pose="ask" /><Person x={335} y={1100} h={400} who="satyavati" flip />
      <Unborn at={[[930, 1085], [1010, 1095]]} h={235} o={0.45} gone={() => 0} frame={f} />
      <Person x={735} y={1112} h={640} who="devavrata" bare flip={f % 120 > 70} bend={3} /><Loose x={585} y={1108} s={6} turn={-16} o={0.9} /></>;
  },
  // Teaser: three princesses on one chariot, and the king one of them loves
  (p) => {
    const f = p.frame, love = ramp(f, 104, 120);
    return <><Sky {...p} moon={[790, 350, 150]} /><City y={965} lit={0.6} /><Ground y={1005} />
      <Vision id="salwa" x={790} y={350} r={190} o={love}><Person x={790} y={560} h={350} who="salwa" flip pose="ask" /></Vision>
      <g transform="translate(0 -5) scale(.95)"><Chariot x={interpolate(f, [0, 90], [210, 400], held)} y={1105} frame={f} flag="#aeb9d4"><circle cx={-125} cy={-300} r={210} fill="url(#halo)" opacity={love} stroke="none" /><Person x={-60} y={-108} h={335} who="ambalika" o={1 - 0.35 * love} /><Person x={5} y={-108} h={345} who="ambika" o={1 - 0.35 * love} /><Person x={-128} y={-108} h={365} who="amba" pose={f > 108 ? "ask" : "stand"} bend={f > 108 ? -5 : 0} /><Person x={88} y={-108} h={430} who="devavrata" bare pose="slung" /></Chariot></g></>;
  },
];
