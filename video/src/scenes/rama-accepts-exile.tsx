import { interpolate } from "remotion";
import { Arrow, Chariot, City, Crown, GOLD, Ground, held, LIGHT, type P, Person, ramp, SHADE, Sky, Sun, Tree, Umbrella } from "./parts";

const LEAF = ["#e8893a", "#e9b531"];

// Marigold strings and hanging lamps between two pillars.
const Hall: React.FC<{ frame: number; lit?: number }> = ({ frame, lit = 1 }) => (
  <g>
    {[250, 830].map((x) => <g key={x} opacity={0.35 + 0.65 * lit}><line x1={x} y1={60} x2={x} y2={300} stroke={GOLD} strokeWidth={3} /><circle cx={x} cy={325} r={95} fill="url(#halo)" /><path d={`M${x - 30} 312 C${x - 22} 344 ${x + 22} 344 ${x + 30} 312 Z`} fill="#8a6840" stroke={GOLD} strokeWidth={3} /><path d={`M${x} 312 C${x - 13} 296 ${x + Math.sin(frame / 5 + x) * 4} 284 ${x} 268 C${x + 6} 284 ${x + 13} 296 ${x} 312 Z`} fill={LIGHT} /></g>)}
    <g fill={SHADE} stroke={GOLD} strokeWidth={3}>{[45, 1035].map((x) => <g key={x}><rect x={x - 42} y={210} width={84} height={890} /><path d={`M${x - 66} 210 h132 l-16 -46 h-100 Z M${x - 60} 1100 h120 v-36 h-120 Z`} /></g>)}</g>
  </g>
);

const Garland: React.FC<{ x: number; y: number; w: number; drop: number }> = ({ x, y, w, drop }) => <g stroke="#7a3f12" strokeWidth={1.5}>{Array.from({ length: Math.round(w / 21) + 1 }, (_, i, n = Math.round(w / 21)) => <circle key={i} cx={x + (w * i) / n} cy={y + drop * 4 * (i / n) * (1 - i / n)} r={11} fill={LEAF[i % 2]} />)}</g>;

// The water vessels set out for a crowning, with mango leaves and a coconut.
const Kalash: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={LIGHT} strokeWidth={2} strokeLinejoin="round">
    <path d="M-20 -78 C-44 -92 -52 -106 -50 -118 C-32 -112 -18 -98 -8 -82 M20 -78 C44 -92 52 -106 50 -118 C32 -112 18 -98 8 -82 M-10 -80 C-20 -104 -16 -122 -8 -130 C0 -116 2 -98 0 -80 M10 -80 C20 -104 16 -122 8 -130" fill="#3c8f4a" />
    <ellipse cx={0} cy={-96} rx={17} ry={20} fill="#8a5a2c" />
    <path d="M-24 -80 H24 L17 -66 C62 -52 60 -8 24 0 H-24 C-60 -8 -62 -52 -17 -66 Z" fill="#c98f35" /><path d="M-46 -34 C-20 -22 20 -22 46 -34" fill="none" stroke="#8c2a1c" strokeWidth={5} /><path d="M-9 -44 H9 M0 -53 V-35" stroke="#8c2a1c" strokeWidth={4} />
  </g>
);

const Couch: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g transform={`translate(${x} ${y})`} stroke={GOLD} strokeWidth={4} strokeLinejoin="round">
    <path d={`M${w / 2 - 14} -70 C${w / 2 + 44} -110 ${w / 2 + 40} -220 ${w / 2 - 4} -236 C${w / 2 + 10} -180 ${w / 2 - 20} -130 ${w / 2 - 50} -70 Z`} fill="#8a6840" />
    <path d={`M${-w / 2} -82 H${w / 2} V-40 H${-w / 2} Z`} fill="#5d2c4a" /><path d={`M${-w / 2 - 10} -44 H${w / 2 + 10} V-22 H${-w / 2 - 10} Z`} fill="#8a6840" />
    <path d={`M${-w / 2 + 14} -22 L${-w / 2 + 4} 6 H${-w / 2 + 34} L${-w / 2 + 40} -22 M${w / 2 - 14} -22 L${w / 2 - 4} 6 H${w / 2 - 34} L${w / 2 - 40} -22`} fill="#8a6840" />
  </g>
);

const Tears: React.FC<{ x: number; y: number; fall: number; frame: number; o: number }> = ({ x, y, fall, frame, o }) => <g fill="#cfe4ff" stroke="#2b57a8" strokeWidth={1.5} opacity={o}>{[0, 1, 2].map((i) => { const t = ((frame + i * 15) % 45) / 45; return <path key={i} transform={`translate(${x + (i % 2) * 16} ${y + fall * t * t}) scale(1.35)`} d="M0 -15 C9 0 8 11 0 11 C-8 11 -9 0 0 -15 Z" opacity={1 - t * 0.7} />; })}</g>;

const Cry: React.FC<{ x: number; y: number; frame: number; o: number; s: number }> = ({ x, y, frame, o, s }) => <g transform={`translate(${x} ${y}) scale(${-s} ${s})`} fill="none" stroke={LIGHT} strokeWidth={7} strokeLinecap="round" opacity={o}>{[0, 1, 2].map((i) => { const r = 40 + ((frame * 2.4 + i * 60) % 180); return <path key={i} d={`M${r * 0.8} ${-r * 0.6} A${r} ${r} 0 0 1 ${r * 0.8} ${r * 0.6}`} opacity={1 - (r - 40) / 185} />; })}</g>;

const Wood: React.FC<{ t: number; from?: 1 | -1; o?: number }> = ({ t, from = 1, o = 1 }) => <g opacity={o}>{[[1015, 850], [860, 690], [1085, 640]].map(([x, h], i) => { const at = Math.min(1, Math.max(0, t * 1.4 - i * 0.2)); return <Tree key={i} x={from > 0 ? x + 560 * (1 - at) : 1080 - x - 560 * (1 - at)} y={1110 + i * 8} h={h} />; })}</g>;

const Wish: React.FC<{ x: number; y: number; r: number; o?: number }> = ({ x, y, r, o = 1 }) => <g opacity={o}><circle cx={x} cy={y} r={r * 3} fill="url(#halo)" /><circle cx={x} cy={y} r={r} fill="#fff3c9" filter="url(#glow)" /></g>;

// One of the monkey people: a person with a long tail and round ears.
const Vanara: React.FC<{ x: number; y: number; h: number; who: "vali" | "sugriva"; flip?: boolean; bend: number; pose: "ask" | "refuse" | "stand" }> = ({ x, y, h, who, flip, bend, pose }) => {
  const c = who === "vali" ? "#8a5a2c" : "#a9763c", d = "M-8 -34 C-34 -30 -46 -52 -36 -74 C-30 -88 -44 -96 -50 -86";
  return <g><g transform={`translate(${x} ${y}) scale(${((flip ? -1 : 1) * h) / 100} ${h / 100})`} fill="none" strokeLinecap="round"><path d={d} stroke={LIGHT} strokeWidth={5.4} /><path d={d} stroke={c} strokeWidth={4} /><g transform={`rotate(${bend} 0 -48)`} fill={c} stroke={LIGHT} strokeWidth={0.7}><circle cx={-6} cy={-91} r={2.8} /><circle cx={6} cy={-91} r={2.8} /></g></g><Person x={x} y={y} h={h} who={who} flip={flip} bend={bend} pose={pose} /></g>;
};

// Frame numbers follow the narration.
export const ramaAcceptsExile: ((p: P) => React.ReactNode)[] = [
  // Hook: the crown comes down, and lifts away
  (p) => {
    const f = p.frame, off = ramp(f, 52, 84), wood = ramp(f, 84, 124);
    return <><Sun x={540} y={450} r={215} frame={f} red={0.3 * off} /><City y={1010} lit={1 - 0.9 * off} /><Umbrella x={540} y={1040} h={830} o={1 - off} /><Ground y={1040} />
      <g opacity={1 - 0.75 * off}><Garland x={30} y={300} w={330} drop={70} /><Garland x={720} y={300} w={330} drop={70} />{[110, 260, 820, 970].map((x) => <Kalash key={x} x={x} y={1100} s={1.15} />)}</g>
      <Wood t={wood} /><Wood t={wood} from={-1} />
      <Person x={540} y={1108} h={640} who="rama" bare pose={f > 130 ? "pray" : "stand"} bend={interpolate(f, [130, 146], [0, 7], held)} />
      <g transform={`translate(540 ${interpolate(f, [0, 46], [430, 492], held) - 230 * off}) scale(6.2)`} opacity={1 - off} filter="url(#glow)"><Crown /></g></>;
  },
  // The king in tears
  (p) => {
    const f = p.frame, reach = f > 92 && f < 150, sob = Math.sin(f / 5) * 1.6;
    return <><Sky {...p} moon={[540, 480, 200]} /><Hall frame={f} /><Ground y={1085} /><Person x={930} y={1085} h={500} who="kaikeyi" flip o={0.55} />
      <Couch x={735} y={1100} w={330} /><Person x={720} y={1030} h={560} who="dasaratha" pose={reach ? "ask" : "kneel"} flip bend={(reach ? 4 : interpolate(f, [0, 70, 150, 172], [18, 18, 4, 24], held)) + sob} />
      <Tears x={reach ? 672 : 610} y={reach ? 545 : 660} fall={330} frame={f} o={ramp(f, 40, 62)} />
      <Person x={interpolate(f, [0, 46], [120, 290], held)} y={1108 + (f < 46 ? Math.sin(f / 3.5) * 5 : 0)} h={620} who="rama" bare bend={interpolate(f, [50, 70], [0, 6], held)} /></>;
  },
  // Kaikeyi's condition, and his word
  (p) => {
    const f = p.frame, vow = ramp(f, 182, 198);
    return <><Sky {...p} moon={[540, 470, 215]} /><Hall frame={f} /><Ground y={1085} />
      <g opacity={0.45}><Couch x={540} y={1070} w={250} /><Person x={530} y={1012} h={400} who="dasaratha" pose="kneel" flip bend={24} /></g>
      <circle cx={820} cy={760} r={400} fill="url(#halo)" opacity={vow} />
      <Person x={250} y={1108} h={640} who="kaikeyi" pose={f > 24 ? "ask" : "stand"} /><Person x={820} y={1108} h={660} who="rama" bare flip pose={f > 184 ? "refuse" : "stand"} />
      <Wish x={540} y={670} r={26 + 10 * Math.sin(f / 9)} o={ramp(f, 118, 140) * (1 - 0.3 * vow)} /></>;
  },
  // An old debt, two wishes
  (p) => {
    const f = p.frame, past = ramp(f, 0, 14) * (1 - ramp(f, 122, 138)), one = ramp(f, 172, 190), two = ramp(f, 232, 250);
    const disc = (x: number, o: number, child: React.ReactNode, id: string) => <g opacity={o}><clipPath id={id}><circle cx={x} cy={470} r={205} /></clipPath><circle cx={x} cy={470} r={330} fill="url(#halo)" /><circle cx={x} cy={470} r={205} fill="url(#moon)" stroke={GOLD} strokeWidth={4} /><g clipPath={`url(#${id})`}>{child}</g></g>;
    return <><Sky {...p} moon={[640, 470, 255 * (1 - ramp(f, 138, 170))]} /><Ground y={1085} />
      <g opacity={past}><circle cx={640} cy={470} r={255} fill="url(#moon)" /><g transform="translate(610 660) scale(.44)"><Chariot x={0} y={0} frame={f} moving={f < 60}><Person x={70} y={-104} h={400} who="kaikeyi" flip pose="ask" /><Person x={-70} y={-104} h={410} who="dasaratha" bend={24} /></Chariot></g>
        {[0, 1, 2].map((i) => <Arrow key={i} x={500 + i * 78} y={400 + (i % 2) * 40} len={80} angle={58} o={0.9} />)}</g>
      {disc(330, one, <><Umbrella x={330} y={680} h={330} /><Person x={330} y={665} h={300} who="bharat" /></>, "wishA")}
      {disc(785, two, <><Tree x={685} y={680} h={330} /><Tree x={905} y={690} h={370} /><Person x={790} y={665} h={280} who="rama" bare /></>, "wishB")}
      <Person x={540 - 320 * (1 - ramp(f, 134, 168))} y={1112} h={430 + 130 * (1 - ramp(f, 138, 172))} who="kaikeyi" pose={f > 134 ? "refuse" : "stand"} />
      <Wish x={interpolate(f, [72, 134, 168, 188], [110, 110, 430, 330], held)} y={interpolate(f, [72, 134, 172, 188], [800, 770, 760, 470], held)} r={24} o={ramp(f, 68, 84) * (1 - one)} />
      <Wish x={interpolate(f, [72, 134, 168, 232, 248], [345, 345, 655, 655, 785], held)} y={interpolate(f, [72, 134, 168, 232, 248], [800, 770, 760, 760, 470], held)} r={24} o={ramp(f, 82, 98) * (1 - two)} /></>;
  },
  // The one thing that hurts
  (p) => <><Sky {...p} moon={[420, 470, 225]} /><Hall frame={p.frame} lit={0.4} /><Ground y={1085} /><g opacity={0.5 + 0.2 * ramp(p.frame, 60, 80)}><Couch x={835} y={1085} w={260} /><Person x={820} y={1025} h={440} who="dasaratha" pose="kneel" bend={22} /></g>
    <Person x={350} y={1110} h={690} who="rama" bare bend={interpolate(p.frame, [4, 46], [0, 13], held)} /></>,
  // Bharat may have it all
  (p) => {
    const f = p.frame, give = ramp(f, 44, 104), go = ramp(f, 138, 180);
    return <><Sun x={600} y={450} r={215} frame={f} /><City y={1010} lit={1 - 0.6 * go} /><Ground y={1050} />
      <g opacity={ramp(f, 6, 24) * (1 - 0.65 * go)}><Umbrella x={800} y={1050} h={720} o={ramp(f, 80, 104)} /><path d="M640 1105 L665 1046 H935 L960 1105 Z" fill={SHADE} stroke={GOLD} strokeWidth={4} /><Person x={800} y={1048} h={520} who="bharat" bare={give < 1} flip /></g>
      {give < 1 ? <g transform={`translate(${430 + 370 * give} ${interpolate(give, [0, 0.5, 1], [690, 440, 567])}) scale(5.2)`} filter="url(#glow)"><Crown fill={LIGHT} /></g> : null}
      <Wood t={go} from={-1} />
      <Person x={290 - 40 * go} y={1110 + (go > 0 && go < 1 ? Math.sin(f / 3.5) * 5 : 0)} h={640} who="rama" bare pose={f < 112 ? "ask" : "stand"} flip={go > 0} /></>;
  },
  // The king falls; Rama lifts him
  (p) => {
    const f = p.frame, faint = ramp(f, 26, 54), lift = ramp(f, 66, 100);
    return <><Sky {...p} moon={[520, 470, 215]} /><Hall frame={f} lit={0.6 + 0.4 * lift} /><Ground y={1085} /><circle cx={560} cy={850} r={420} fill="url(#halo)" opacity={lift} /><Person x={945} y={1085} h={480} who="kaikeyi" flip o={0.5 - 0.25 * faint * (1 - lift)} />
      <Couch x={745} y={1100} w={500} />
      <g transform={`rotate(${72 * faint * (1 - lift)} 570 1020)`}><Person x={570} y={1030} h={510} who="dasaratha" pose={f < 26 ? "ask" : "kneel"} flip bend={f < 26 ? -8 : interpolate(lift, [0, 1], [-14, 10])} /></g>
      <Cry x={515} y={570} frame={f} o={ramp(f, 2, 8) * (1 - ramp(f, 24, 34))} s={1.3} />
      {f < 66 ? <Person x={215} y={1108} h={620} who="rama" bare pose={f > 34 ? "ask" : "stand"} /> : <Person x={interpolate(lift, [0, 1], [290, 325])} y={1112} h={640} who="rama" bare pose="kneel" bend={interpolate(lift, [0, 1], [18, 7])} />}</>;
  },
  // Past the vessels, with the same face
  (p) => {
    const f = p.frame, x = interpolate(f, [0, 170], [170, 560], held), calm = ramp(f, 118, 150), walk = f < 170 ? Math.sin(f / 4) * 5 : 0;
    return <><Sky {...p} moon={[560, 470, 195 + 40 * calm]} /><Ground y={1060} />
      {[0, 1, 2, 3].map((i) => <Garland key={i} x={-140 + i * 340 - f * 0.5} y={235} w={330} drop={85} />)}
      {[80, 215, 700, 840, 975].map((q, i) => <Person key={q} x={q} y={1052} h={400} who="prince" flip={q > x} pose={i % 2 ? "refuse" : "stand"} o={0.85} />)}
      <circle cx={x} cy={600} r={260} fill="url(#halo)" opacity={calm} />
      <Person x={x} y={1100 + walk} h={620} who="rama" bare />
      {[0, 1, 2, 3, 4, 5].map((i) => <Kalash key={i} x={90 + i * 215 - f * 0.55} y={1140} s={1.25} />)}</>;
  },
  // The question: throne or forest
  (p) => <><Sun x={540} y={500} r={240} frame={p.frame} red={0.25} /><City y={1010} lit={0.5} /><Ground y={1050} /><Wood t={1} />
    <Umbrella x={190} y={1050} h={640} /><path d="M70 1105 L95 1040 H285 L310 1105 Z" fill={SHADE} stroke={GOLD} strokeWidth={4} /><g transform="translate(190 1035) scale(7)"><Crown /></g>
    <Person x={540} y={1108} h={620} who="rama" bare /></>,
  // Teaser: an arrow from behind a tree
  (p) => {
    const f = p.frame, t = ramp(f, 56, 72), hit = ramp(f, 72, 88), sway = Math.sin(f / 5) * 5 * (1 - hit);
    return <><Sky {...p} moon={[640, 450, 215]} /><Tree x={980} y={1100} h={760} o={0.8} /><Ground y={1085} />
      <Vanara x={930} y={1105} h={480} who="sugriva" flip bend={10 + sway} pose="ask" /><Vanara x={690} y={1108} h={560} who="vali" bend={8 - sway - 22 * hit} pose={hit > 0 ? "stand" : "ask"} />
      <Person x={250} y={1108} h={560} who="rama" bare pose="draw" draw={f < 56 ? ramp(f, 8, 46) : 0} /><Tree x={95} y={1140} h={1010} /><Tree x={300} y={1175} h={330} />
      {t > 0 && t < 1 ? <Arrow x={400 + 250 * t} y={718 - 10 * t} len={170} angle={-2} trail={1} /> : null}<circle cx={680} cy={720} r={190} fill="url(#halo)" opacity={hit * (1 - ramp(f, 92, 116))} /></>;
  },
];
