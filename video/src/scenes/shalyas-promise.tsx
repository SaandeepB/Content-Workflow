import { interpolate } from "remotion";
import { Arrow, Chariot, Cry, Elephant, held, type P, Person, ramp, Throne, Umbrella, Vision, type Who } from "./parts";

const INKED = "#2b1a12", RED = "#a8321f", BLUE = "#28456b", GOLDEN = "#dba033", LEAF = "#6f7d3a", PLUM = "#5d2c78", PALE = "#fff3d2";
const FEET = 1122;
const smooth = (t: number) => t * t * (3 - 2 * t);
const walk = (f: number, on: boolean) => (on ? Math.abs(Math.sin(f / 4)) * 9 : 0);

// A tree of big single leaves, as on painted cloth.
const Tree: React.FC<{ x: number; y?: number; s: number; hue?: string }> = ({ x, y = FEET + 14, s, hue = LEAF }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKED} strokeWidth={3 / s} strokeLinejoin="round"><path d="M-9 0 C-4 -60 -12 -110 -4 -170 L6 -170 C10 -110 6 -60 12 0 Z" fill="#8c5a34" /><path d="M0 -90 C-22 -110 -40 -118 -62 -122 M2 -110 C24 -128 42 -134 64 -136" fill="none" stroke="#8c5a34" strokeWidth={8} />
    {[-165, -125, -85, -45, -15, 195, 155].map((a, i) => <g key={a} transform={`translate(0 -165) rotate(${a + 90})`}><path d="M0 0 C-26 -30 -24 -74 0 -104 C24 -74 26 -30 0 0 Z" fill={i % 2 ? hue : "#8b9a4a"} /><path d="M0 -8 V-90 M0 -34 L-12 -48 M0 -34 L12 -48 M0 -56 L-10 -69 M0 -56 L10 -69" fill="none" strokeWidth={1.8 / s} /></g>)}
    {[[-66, -128], [68, -142]].map(([cx, cy], i) => <g key={i}>{[-60, 0, 60].map((a) => <path key={a} transform={`translate(${cx} ${cy}) rotate(${a + (i ? 50 : -50)})`} d="M0 0 C-14 -16 -13 -40 0 -56 C13 -40 14 -16 0 0 Z" fill={i ? "#8b9a4a" : hue} />)}</g>)}
    {[[-30, -210], [36, -226], [2, -262]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={9} fill={i % 2 ? GOLDEN : RED} />)}</g>
);

// The landscape going by: trees and hills that wrap round. `gone` is how far the travellers have come.
const Road: React.FC<{ gone: number; o?: number }> = ({ gone, o = 1 }) => (
  <g opacity={o}>{[0, 1, 2].map((i) => { const x = ((((i * 620 + 200 - gone * 0.35) % 1860) + 1860) % 1860) - 380; return <path key={i} d={`M${x - 330} ${FEET - 20} C${x - 200} ${FEET - 260} ${x - 80} ${FEET - 330} ${x} ${FEET - 300} C${x + 110} ${FEET - 350} ${x + 230} ${FEET - 200} ${x + 330} ${FEET - 20} Z`} fill={["#d9b77c", "#c9a06a", "#dcc08d"][i]} stroke={INKED} strokeWidth={3} />; })}
    {[0, 1, 2, 3].map((i) => { const x = ((((i * 430 + 60 - gone) % 1720) + 1720) % 1720) - 300; return <Tree key={i} x={x} s={i % 2 ? 1.75 : 2.15} hue={i % 2 ? "#4f7a5a" : LEAF} />; })}</g>
);

const Pennant: React.FC<{ x: number; y: number; h: number; fill: string; frame: number }> = ({ x, y, h, fill, frame }) => <g stroke={INKED} strokeWidth={3.5} strokeLinejoin="round"><path d={`M${x} ${y} V${y - h}`} strokeWidth={6} /><path d={`M${x} ${y - h} C${x + 28} ${y - h - 10 + 5 * Math.sin(frame / 6 + x)} ${x + 55} ${y - h + 22} ${x + 92} ${y - h + 18 + 7 * Math.sin(frame / 6 + x)} L${x} ${y - h + 56} Z`} fill={fill} /></g>;

// A rest house: striped awning, painted columns, garlands. Foot of the middle is the origin.
const RestHouse: React.FC<{ x: number; y?: number; s?: number; flag?: string; frame: number; o?: number }> = ({ x, y = FEET + 12, s = 1, flag = PALE, frame, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={INKED} strokeWidth={4} strokeLinejoin="round">
    <Pennant x={0} y={-620} h={100} fill={flag} frame={frame} />
    <path d="M-250 -30 V-470 H250 V-30 Z" fill="#f7e6bd" /><path d="M-190 -30 V-330 C-190 -430 -60 -430 0 -470 C60 -430 190 -430 190 -330 V-30 Z" fill="#e9b65c" />
    <path d="M-300 -455 C-190 -500 -90 -560 0 -650 C90 -560 190 -500 300 -455 Z" fill={RED} /><path d="M-196 -500 C-120 -480 120 -480 196 -500 M-104 -560 C-60 -548 60 -548 104 -560" fill="none" stroke={GOLDEN} strokeWidth={9} />
    <path d={Array.from({ length: 10 }, (_, i) => `M${-300 + i * 60} -455 q30 62 60 0 Z`).join(" ")} fill={BLUE} /><path d={Array.from({ length: 5 }, (_, i) => `M${-240 + i * 120} -455 q30 62 60 0 Z`).join(" ")} fill={GOLDEN} />
    {[-228, 228].map((cx) => <g key={cx}><path d={`M${cx - 20} -30 V-430 H${cx + 20} V-30 Z`} fill={BLUE} /><path d={`M${cx - 20} -350 h40 M${cx - 20} -250 h40 M${cx - 20} -150 h40`} stroke={GOLDEN} strokeWidth={12} /><path d={`M${cx - 32} -430 h64 l-12 26 h-40 Z M${cx - 32} -30 h64 l-10 -26 h-44 Z`} fill={RED} /></g>)}
    <path d="M-190 -385 C-130 -300 -60 -300 0 -385 C60 -300 130 -300 190 -385" fill="none" stroke={RED} strokeWidth={13} strokeDasharray="0.1 17" strokeLinecap="round" /><path d="M-280 -30 H280 V0 H-280 Z" fill="#c9865a" />
  </g>
);

const Feast: React.FC<{ x: number; y?: number; s?: number }> = ({ x, y = FEET, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INKED} strokeWidth={3} strokeLinejoin="round"><path d="M-150 -70 H150 L132 -50 H-132 Z" fill={RED} /><path d="M-118 -50 L-128 0 M118 -50 L128 0" strokeWidth={13} stroke="#8c5a34" />
    <path d="M-128 -70 C-128 -112 -50 -112 -50 -70 Z" fill={PALE} /><circle cx={-22} cy={-86} r={16} fill={RED} /><circle cx={10} cy={-86} r={16} fill={GOLDEN} /><circle cx={-6} cy={-112} r={16} fill={LEAF} /><path d="M52 -70 C34 -96 42 -122 62 -128 V-142 H88 V-128 C108 -122 116 -96 98 -70 Z" fill={BLUE} /><path d="M46 -100 H104" stroke={GOLDEN} strokeWidth={5} /></g>
);

// A foot soldier about 100 units tall, feet at the origin, facing right.
const Soldier: React.FC<{ x: number; y: number; h: number; coat: string; step: number }> = ({ x, y, h, coat, step }) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(step)) * 5}) scale(${h / 100})`} stroke={INKED} strokeWidth={2} strokeLinejoin="round"><path d="M22 4 V-128" strokeWidth={2.6} /><path d="M22 -146 L16 -126 H28 Z" fill={PALE} />
    <path d={`M-4 -30 L${-8 - 7 * Math.sin(step)} 0 M5 -30 L${8 + 7 * Math.sin(step)} 0`} strokeWidth={6} stroke="#cd8f4f" /><path d="M-15 -24 L-10 -72 H11 L16 -24 Z" fill={coat} /><circle cy={-83} r={11} cx={1} fill="#cd8f4f" /><path d="M-12 -84 C-12 -100 14 -100 13 -86 Z" fill={RED} /><path d="M12 -84 L17 -80 L11 -78" fill="#cd8f4f" /><circle cx={6} cy={-84} r={1.6} fill={INKED} stroke="none" />
    <circle cx={9} cy={-50} r={15} fill={GOLDEN} /><circle cx={9} cy={-50} r={5} fill={RED} /></g>
);

// One marching row of an army, with an elephant among the men.
const Row: React.FC<{ y: number; h: number; frame: number; coat: string; flag: string; speed?: number; from?: number; n?: number; gap?: number; o?: number }> = ({ y, h, frame, coat, flag, speed = 1.6, from = 0, n = 9, gap = 150, o = 1 }) => (
  <g opacity={o}>{Array.from({ length: n }, (_, i) => { const x = (((from + i * gap + frame * speed) % (n * gap)) + n * gap) % (n * gap) - gap; return i % 5 === 2 ? <g key={i} className="grey"><Elephant x={x} y={y} s={h / 62} /></g> : <g key={i}>{i % 5 === 0 ? <Pennant x={x - h * 0.3} y={y} h={h * 1.75} fill={flag} frame={frame} /> : null}<Soldier x={x} y={y} h={h} coat={coat} step={frame / 4 + i * 1.3} /></g>; })}</g>
);

const Hut: React.FC<{ x: number; s: number; fill: string }> = ({ x, s, fill }) => <g transform={`translate(${x} ${FEET + 10}) scale(${s})`} stroke={INKED} strokeWidth={4 / s} strokeLinejoin="round"><path d="M-190 0 L-150 -190 C-90 -230 -40 -270 0 -340 C40 -270 90 -230 150 -190 L190 0 Z" fill={fill} /><path d="M0 -340 C-24 -200 -40 -90 -62 0 H62 C40 -90 24 -200 0 -340 Z" fill="#f7e6bd" /><path d="M-150 -190 C-90 -230 -40 -270 0 -340 C40 -270 90 -230 150 -190" fill="none" stroke={GOLDEN} strokeWidth={7} strokeDasharray="0.1 13" strokeLinecap="round" /></g>;

const Rope: React.FC<{ from: [number, number]; to: [number, number]; sag: number }> = ({ from: [a, b], to: [c, d], sag }) => <g fill="none" strokeLinecap="round"><path d={`M${a} ${b} Q${(a + c) / 2} ${(b + d) / 2 + sag} ${c} ${d}`} stroke={INKED} strokeWidth={17} /><path d={`M${a} ${b} Q${(a + c) / 2} ${(b + d) / 2 + sag} ${c} ${d}`} stroke={RED} strokeWidth={11} /><path d={`M${a} ${b} Q${(a + c) / 2} ${(b + d) / 2 + sag} ${c} ${d}`} stroke={GOLDEN} strokeWidth={5} strokeDasharray="10 13" /></g>;

const Necklace: React.FC<{ x: number; y: number; s: number; o?: number }> = ({ x, y, s, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={INKED} strokeWidth={2}><path d="M-34 -30 C-34 24 34 24 34 -30" fill="none" strokeWidth={13} /><path d="M-34 -30 C-34 24 34 24 34 -30" fill="none" stroke={GOLDEN} strokeWidth={9} strokeDasharray="0.1 11" strokeLinecap="round" /><path d="M0 8 L15 26 L0 46 L-15 26 Z" fill={RED} /></g>;

const Petals: React.FC<{ frame: number; o: number }> = ({ frame, o }) => <g opacity={o} stroke={INKED} strokeWidth={1.5}>{Array.from({ length: 22 }, (_, i) => { const y = ((frame * (3 + (i % 4)) + i * 137) % 900) + 220; return <path key={i} transform={`translate(${(i * 191) % 1040 + 20 + 18 * Math.sin(frame / 12 + i)} ${y}) rotate(${frame * 3 + i * 50})`} d="M0 -13 C10 -6 10 6 0 13 C-10 6 -10 -6 0 -13 Z" fill={[RED, GOLDEN, PALE][i % 3]} />; })}</g>;

const Shalya: React.FC<{ x: number; y?: number; h: number; pose?: "stand" | "ask" | "refuse" | "pray"; flip?: boolean; bend?: number; kneel?: boolean }> = ({ y = FEET, ...p }) => <Person who="shalya" y={y} {...p} />;

const Car: React.FC<{ x: number; frame: number; moving: boolean; s?: number; flag?: string; children: React.ReactNode }> = ({ x, frame, moving, s = 0.86, flag = "#3f6f3a", children }) => <g transform={`translate(${x} ${FEET + 6}) scale(${s})`}><Chariot x={0} y={0} frame={frame} moving={moving} flag={flag}>{children}</Chariot></g>;

// Frame numbers follow the narration.
export const shalyasPromise: ((p: P) => React.ReactNode)[] = [
  // Hook: on the road to his nephews, then a feast, then the wrong army
  (p) => {
    const f = p.frame, off = smooth(ramp(f, 58, 84)), eat = ramp(f, 74, 88) * (1 - ramp(f, 112, 122)), lead = ramp(f, 116, 130);
    return <><Road gone={f * 6} o={1 - ramp(f, 66, 82)} />
      {off < 1 ? <Car x={330 + f * 0.8 + 1100 * off} frame={f} moving><Shalya x={-10} y={-108} h={520} pose={f > 30 ? "ask" : "stand"} /></Car> : null}
      <g opacity={eat}><RestHouse x={540} s={1.24} frame={f} /><Shalya x={420} h={560} kneel pose="ask" bend={4 * Math.sin(f / 5)} /><Feast x={700} s={1.25} /></g>
      <g opacity={lead}><Row y={560} h={130} frame={f} coat={PLUM} flag={PLUM} /><Row y={790} h={150} frame={f + 40} coat={PLUM} flag={RED} from={80} gap={170} /><circle cx={540} cy={740} r={380} fill="url(#halo)" /><Umbrella x={505} y={FEET} h={790} /><Shalya x={540} h={650} pose="refuse" /><Person x={880} y={FEET} h={500} who="duryodhana" flip pose="ask" /></g></>;
  },
  // The army in three rows, and the two nephews
  (p) => {
    const f = p.frame, kin = ramp(f, 124, 140);
    return <><g opacity={1 - 0.94 * kin}><Row y={470} h={140} frame={f} coat="#3f6f3a" flag="#3f6f3a" o={ramp(f, 54, 70)} /><Row y={740} h={160} frame={f + 25} coat="#3f6f3a" flag={GOLDEN} from={60} gap={175} o={ramp(f, 34, 50)} /></g>
      <Vision id="nephews" x={690} y={415} r={195} o={kin}><Person x={612} y={620} h={325} who="nakula" /><Person x={768} y={620} h={325} who="twin" flip /></Vision>
      <Car x={interpolate(f, [0, 90], [330, 420], held)} frame={f} moving s={0.84}><Shalya x={-10} y={-108} h={500} pose={f > 128 ? "ask" : "stand"} bend={f > 128 ? -6 : 0} /></Car></>;
  },
  // Rest house after rest house, and he is waited on like a god
  (p) => {
    const f = p.frame, stop = smooth(ramp(f, 0, 78)), god = ramp(f, 124, 142), x = 3150 - 2610 * stop, ride = 1 - ramp(f, 66, 82);
    return <><RestHouse x={x - 1740} s={0.95} frame={f} flag={PALE} /><RestHouse x={x - 870} s={1.05} frame={f} flag={PALE} /><Tree x={x - 470} s={1.7} /><RestHouse x={x} s={1.26} frame={f} flag={PALE} />
      {ride > 0 ? <g opacity={ride}><Car x={340} frame={f} moving s={0.74}><Shalya x={-10} y={-108} h={500} /></Car></g> : null}
      <g opacity={1 - ride}><circle cx={540} cy={650} r={330} fill="url(#halo)" opacity={0.3 + 0.7 * god} />{god > 0 ? <g opacity={god} transform={`rotate(${f * 0.4} 540 640)`} stroke={GOLDEN} strokeWidth={9} strokeLinecap="round">{Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12; return <line key={i} x1={540 + Math.cos(a) * 185} y1={640 + Math.sin(a) * 185} x2={540 + Math.cos(a) * (i % 2 ? 225 : 250)} y2={640 + Math.sin(a) * (i % 2 ? 225 : 250)} />; })}</g> : null}
        <Throne x={540} y={FEET - 10} s={1.45} /><Shalya x={540} y={FEET - 60} h={600} kneel pose={god > 0.5 ? "refuse" : "stand"} />
        {[[165, false], [915, true]].map(([sx, flip]) => <g key={sx as number}><Person x={sx as number} y={FEET} h={450} who="minister" flip={flip as boolean} pose="ask" bend={god * 10} /><g transform={`translate(${(sx as number) + (flip ? -112 : 112)} ${FEET - 290}) rotate(${(flip ? -1 : 1) * (14 + 16 * Math.sin(f / 6))})`} stroke={INKED} strokeWidth={3}><path d="M0 0 V-70" strokeWidth={9} /><path d="M0 -60 C-44 -80 -44 -160 0 -190 C44 -160 44 -80 0 -60 Z" fill={flip ? RED : BLUE} /><path d="M0 -70 V-180 M-20 -100 L0 -80 L20 -100" fill="none" stroke={GOLDEN} strokeWidth={4} /></g></g>)}</g>
      <Petals frame={f} o={god} /></>;
  },
  // He is sure these are Yudhishthira's men
  (p) => {
    const f = p.frame, think = ramp(f, 16, 32), pay = ramp(f, 118, 130), k = smooth(pay);
    return <><RestHouse x={860} s={1.2} frame={f} /><Vision id="who" x={290} y={365} r={160} o={think * (1 - pay)}><Person x={290} y={530} h={285} who="yudhishthira" pose="ask" /></Vision>
      <Shalya x={300} h={560} pose={f > 10 ? "ask" : "stand"} bend={pay * 5} /><Person x={770} y={FEET} h={480} who="minister" flip pose={f > 70 ? "refuse" : "stand"} bend={interpolate(f, [60, 74], [0, -7], held)} />
      <Necklace x={470 + 20 * k} y={800 - 6 * Math.sin(f / 8)} s={1.8} o={pay} /></>;
  },
  // Duryodhana steps out; every rest house turns out to be his; an embrace
  (p) => {
    const f = p.frame, out = smooth(ramp(f, 8, 40)), his = ramp(f, 74, 88) * (1 - ramp(f, 156, 168)), hug = smooth(ramp(f, 160, 184)), any = ramp(f, 204, 214);
    return <><g opacity={1 - his}><RestHouse x={820} s={1.24} frame={f} flag={f > 80 ? PLUM : PALE} /></g>
      <g opacity={his}>{[[230, 0], [540, 1], [850, 2]].map(([x, i]) => { const on = ramp(f, 82 + i * 12, 94 + i * 12); return <g key={i} transform={`translate(0 ${-450 + 30 * (1 - on)})`} opacity={on}><RestHouse x={x} s={0.46} frame={f + i * 9} flag={PLUM} /></g>; })}</g><circle cx={650} cy={650} r={420} fill="url(#wrath)" opacity={his * 0.7} />
      <Shalya x={interpolate(hug, [0, 1], [230, 425]) - 90 * any} h={620} pose={f < 160 ? "stand" : any > 0 ? "ask" : "ask"} bend={interpolate(f, [30, 44, 160, 182, 204, 214], [0, -5, -5, 9, 9, 0], held)} />
      <Person x={interpolate(out, [0, 1], [1010, 720]) - 145 * hug + 130 * any} y={FEET - walk(f, out > 0 && out < 1)} h={610} who="duryodhana" flip pose={f < 78 ? "stand" : f < 156 ? "refuse" : any > 0 ? "pray" : "ask"} bend={interpolate(f, [160, 182, 204, 214], [0, 9, 9, 6], held)} />
      {out < 1 ? <g stroke={INKED} strokeWidth={4} strokeLinejoin="round"><path d={`M${880 + 90 * out} 460 C${860 + 90 * out} 700 ${900 + 90 * out} 900 ${870 + 90 * out} 1134 H1090 V460 Z`} fill={RED} /><path d={`M${950 + 60 * out} 460 V1134 M${1010 + 40 * out} 460 V1134`} fill="none" stroke={GOLDEN} strokeWidth={7} strokeDasharray="0.1 20" strokeLinecap="round" /></g> : null}</>;
  },
  // "Lead my whole army." "So be it."
  (p) => {
    const f = p.frame, army = ramp(f, 10, 30), yes = f > 88, crown = ramp(f, 96, 112);
    return <><Row y={455} h={130} frame={f} coat={PLUM} flag={PLUM} o={army} /><Row y={680} h={145} frame={f + 30} coat={PLUM} flag={RED} from={70} gap={165} o={ramp(f, 24, 44)} />
      <circle cx={320} cy={760} r={360} fill="url(#halo)" opacity={crown} /><g opacity={crown}><Umbrella x={280} y={FEET} h={760} /></g>
      <Shalya x={320} h={630} pose={yes ? "refuse" : "stand"} /><Person x={780} y={FEET} h={610} who="duryodhana" flip pose={yes ? "pray" : "ask"} bend={interpolate(f, [92, 108], [0, 9], held)} /></>;
  },
  // The confession, and the unexpected answer
  (p) => {
    const f = p.frame, told = f > 72;
    return <><Hut x={870} s={1.75} fill={BLUE} /><Hut x={120} s={1.05} fill="#4f7a5a" />
      <Person x={985} y={FEET - 10} h={480} who="arjuna" flip /><Person x={880} y={FEET} h={520} who="bhima" flip bend={told ? 0 : -4} />
      <Shalya x={interpolate(f, [0, 24], [200, 300], held)} y={FEET - walk(f, f < 24)} h={620} pose={told ? "stand" : "ask"} bend={interpolate(f, [24, 40, 76, 92], [0, 13, 13, 4], held)} /><Person x={690} y={FEET} h={610} who="yudhishthira" flip pose={told ? "refuse" : "stand"} /></>;
  },
  // The favour: Karna's own driver will break his nerve
  (p) => {
    const f = p.frame, ride = ramp(f, 84, 98) * (1 - ramp(f, 184, 194)), low = ramp(f, 156, 172);
    return <><g opacity={1 - ride}><Hut x={540} s={2.1} fill={BLUE} /><Person x={735} y={FEET} h={620} who="yudhishthira" flip pose={f < 186 ? "ask" : "pray"} bend={interpolate(f, [8, 24, 182, 194], [0, 10, 10, 3], held)} /><Shalya x={325} h={620} bend={interpolate(f, [8, 24, 182, 194], [0, 7, 7, 0], held)} pose={f > 192 ? "refuse" : "stand"} /></g>
      <g opacity={ride}><Road gone={f * 5} /><circle cx={330} cy={640} r={330} fill="url(#halo)" opacity={1 - low} />
        <Car x={400} frame={f} moving s={0.92} flag="#e8893a"><Person x={-85} y={-108} h={490} who="karna" pose={f < 150 ? "slung" : "stand"} bend={24 * low} /><Shalya x={85} y={-108} h={465} pose="ask" flip={f > 150} /></Car>
        <g opacity={low}><Cry x={360} y={560} frame={f} o={1} s={0.7} /></g></g></>;
  },
  // Both promises kept, and what they cost him
  (p) => {
    const f = p.frame, mock = ramp(f, 36, 50) * (1 - ramp(f, 92, 102)), lead = ramp(f, 96, 108) * (1 - ramp(f, 162, 172)), end = ramp(f, 166, 176), fly = ramp(f, 180, 197), hit = f > 196, fall = ramp(f, 199, 214);
    return <>
      <g opacity={1 - ramp(f, 36, 46)}><Person x={175} y={FEET} h={520} who="yudhishthira" pose="ask" /><Person x={905} y={FEET} h={520} who="duryodhana" flip pose="ask" /><Shalya x={540} h={680} pose="refuse" /></g>
      <g opacity={mock}><Road gone={f * 5} /><Car x={400} frame={f} moving s={0.92} flag="#e8893a"><Person x={-90} y={-108} h={480} who="karna" bend={16} /><Shalya x={90} y={-108} h={480} pose="ask" flip bend={-6 + 4 * Math.sin(f / 2.6)} /></Car><Cry x={385} y={560} frame={f} o={1} s={0.75} /></g>
      <g opacity={lead}><Row y={455} h={130} frame={f} coat={PLUM} flag={PLUM} /><Row y={690} h={150} frame={f + 30} coat={PLUM} flag={RED} from={70} gap={165} /><Umbrella x={500} y={FEET} h={760} /><Shalya x={540 + (f - 100) * 0.8} y={FEET - walk(f, true)} h={650} pose="ask" /></g>
      <g opacity={end}><Row y={455} h={125} frame={0} coat={PLUM} flag={PLUM} o={0.45} /><circle cx={780} cy={850} r={330} fill="url(#wrath)" opacity={ramp(f, 194, 204) * (1 - 0.6 * ramp(f, 208, 226))} /><Person x={215} y={FEET} h={640} who="yudhishthira" pose={f < 182 ? "refuse" : "ask"} bend={interpolate(f, [170, 180, 188], [-10, -10, 8], held)} />
        <g transform={`translate(${-385 * smooth(fall)} ${-78 * smooth(fall)}) rotate(${88 * smooth(fall)} 800 ${FEET})`}><Shalya x={800} h={560} flip pose={hit ? "ask" : "stand"} bend={hit ? -10 : 0} /></g>
        {fall < 0.15 ? <Arrow x={interpolate(fly, [0, 1], [330, 795])} y={interpolate(fly, [0, 1], [620, 700]) - 60 * Math.sin(Math.PI * fly)} len={270} angle={-8 + 22 * fly} o={ramp(f, 172, 180)} /> : null}</g></>;
  },
  // The question: tied to both sides
  (p) => {
    const f = p.frame, tug = Math.sin(f / 11);
    return <><circle cx={540} cy={720} r={400} fill="url(#halo)" /><Rope from={[478, 790]} to={[262, 735]} sag={46 - 40 * Math.max(0, -tug)} /><Rope from={[602, 790]} to={[818, 735]} sag={46 - 40 * Math.max(0, tug)} />
      <Person x={150} y={FEET} h={580} who="yudhishthira" pose="ask" bend={-4 + 4 * tug} /><Person x={930} y={FEET} h={580} who="duryodhana" flip pose="ask" bend={-4 - 4 * tug} /><Shalya x={540 + 16 * tug} h={680} flip={tug < 0} bend={3 * Math.abs(tug)} />
      <g transform={`translate(${540 + 16 * tug} 806)`}><path d="M-66 0 C-40 22 40 22 66 0" fill="none" stroke={INKED} strokeWidth={21} /><path d="M-66 0 C-40 22 40 22 66 0" fill="none" stroke={RED} strokeWidth={14} /></g></>;
  },
  // Teaser: night, Bhishma's tent, and the enemy with folded hands
  (p) => {
    const f = p.frame, tell = f > 118, seen = ramp(f, 122, 138), VISITORS: [Who, number, number][] = [["yudhishthira", 395, 520], ["arjuna", 255, 500], ["bhima", 115, 515]];
    return <><path d="M0 196 H1080 V1082 H0 Z" fill="#1f3354" opacity={0.93} />{Array.from({ length: 26 }, (_, i) => <path key={i} transform={`translate(${(i * 263) % 1000 + 40} ${(i * 97) % 420 + 225}) scale(${0.6 + 0.5 * Math.abs(Math.sin(f / 16 + i))})`} d="M0 -12 L3 -3 L12 0 L3 3 L0 12 L-3 3 L-12 0 L-3 -3 Z" fill="#f3cf7e" />)}
      <Hut x={800} s={2.45} fill={RED} /><circle cx={800} cy={760} r={330} fill="url(#halo)" /><Person x={800} y={FEET} h={650} who="bhishma" flip pose={tell ? "refuse" : "stand"} />
      {VISITORS.map(([who, x, h], i) => <Person key={who} x={x} y={FEET} h={h} who={who} pose="pray" bend={interpolate(f, [14 + i * 5, 34 + i * 5, 116, 132], [0, 12, 12, 2], held)} />)}
      <g opacity={seen}><circle cx={330} cy={400} r={150} fill="url(#moon)" stroke={INKED} strokeWidth={4} /><Arrow x={400} y={400} len={150} angle={0} /></g></>;
  },
];
