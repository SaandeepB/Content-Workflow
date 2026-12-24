import { interpolate } from "remotion";
import { Arrow, City, Crown, Cry, GOLD, Ground, held, INK, LIGHT, type P, Person, ramp, SHADE, Sky, Sun, Tree, Vanara } from "./parts";

// Leaves low to the ground, to hide behind.
const Bush: React.FC<{ x: number; y: number; s: number; o?: number }> = ({ x, y, s, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={INK} stroke={GOLD} strokeOpacity={0.4} strokeWidth={2} opacity={o}>{[[-95, -40, 70, 50], [95, -38, 72, 48], [-45, -85, 72, 58], [50, -88, 74, 60], [0, -40, 95, 55]].map(([cx, cy, rx, ry], i) => <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} />)}</g>
);

// Blue hills behind the forest.
const Hills: React.FC = () => <g fill="#17265c" stroke={GOLD} strokeOpacity={0.45} strokeWidth={3}><path d="M-20 1100 V800 C60 700 150 690 230 780 C300 720 380 740 430 850 L520 1100 Z" opacity={0.8} /><path d="M560 1100 C600 900 700 760 800 770 C880 700 1000 720 1100 820 V1100 Z" opacity={0.8} /></g>;

const Rock: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => <path transform={`translate(${x} ${y})`} d={`M${-w / 2} 0 L${-w * 0.42} ${-h * 0.75} L${-w * 0.16} ${-h} L${w * 0.24} ${-h * 0.96} L${w * 0.44} ${-h * 0.6} L${w / 2} 0 Z`} fill={SHADE} stroke={GOLD} strokeWidth={3} strokeLinejoin="round" />;

const Burst: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => <g stroke={LIGHT} strokeWidth={6} strokeLinecap="round" opacity={o}>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * Math.PI) / 4 + 0.3; return <line key={i} x1={x + Math.cos(a) * r * 0.45} y1={y + Math.sin(a) * r * 0.45} x2={x + Math.cos(a) * r} y2={y + Math.sin(a) * r} />; })}</g>;

// A picture inside a bright disc.
const Vision: React.FC<{ id: string; x: number; y: number; r: number; o: number; children: React.ReactNode }> = ({ id, x, y, r, o, children }) => (
  <g opacity={o}><clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath><circle cx={x} cy={y} r={r * 1.6} fill="url(#halo)" /><circle cx={x} cy={y} r={r} fill="url(#moon)" stroke={GOLD} strokeWidth={4} /><g clipPath={`url(#${id})`}>{children}</g></g>
);

const Balance: React.FC<{ x: number; y: number; tilt: number }> = ({ x, y, tilt }) => {
  const r = (tilt * Math.PI) / 180;
  return <g stroke={INK} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round"><path d={`M${x} ${y - 10} V${y + 255} M${x - 60} ${y + 255} H${x + 60}`} /><line x1={x - 135 * Math.cos(r)} y1={y - 135 * Math.sin(r)} x2={x + 135 * Math.cos(r)} y2={y + 135 * Math.sin(r)} />{[-1, 1].map((k) => <g key={k} transform={`translate(${x + k * 135 * Math.cos(r)} ${y + k * 135 * Math.sin(r)})`}><path d="M0 0 L-42 120 M0 0 L42 120" strokeWidth={4} /><path d="M-52 120 C-36 152 36 152 52 120 Z" fill={INK} strokeWidth={4} /></g>)}<circle cx={x} cy={y} r={10} fill={INK} /></g>;
};

const Deer: React.FC<{ x: number; y: number; s: number; up: number }> = ({ x, y, s, up }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="#b5793f" stroke={LIGHT} strokeWidth={1.3} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-43 -68 C-54 -74 -56 -62 -46 -54 Z" fill="#f3e6c4" />{[-37, -28, 25, 33].map((l, i) => <path key={l} d={`M${l - 4} -50 L${l - 2} 0 L${l + 2} 0 L${l + 5} -50 Z`} fill={i % 2 ? "#b5793f" : "#8f5c2c"} />)}
    <path d="M-45 -58 C-46 -78 -24 -80 0 -77 C16 -75 26 -80 34 -92 L46 -66 C42 -50 30 -43 4 -43 C-20 -42 -43 -42 -45 -58 Z" />
    <g transform={`rotate(${38 * (1 - up)} 32 -76)`}><path d="M24 -78 C32 -92 34 -106 38 -118 C41 -127 51 -128 57 -122 L74 -113 C76 -109 72 -106 66 -107 L54 -105 C52 -92 50 -78 45 -64 Z" /><path d="M39 -120 C30 -128 26 -126 24 -122 C30 -118 34 -116 39 -115 Z" /><path d="M45 -126 C41 -138 32 -142 31 -156 M40 -139 L49 -149 M34 -147 L24 -149 M51 -126 C54 -138 63 -142 64 -156 M57 -139 L50 -150" fill="none" strokeWidth={2.4} /><circle cx={55} cy={-116} r={1.8} fill={INK} stroke="none" /></g>
    {[[-28, -66], [-14, -70], [0, -66], [-20, -57], [12, -69], [-5, -57]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={2} fill="#f3e6c4" stroke="none" />)}
  </g>
);

const Woods: React.FC<{ o?: number }> = ({ o = 1 }) => <g opacity={o}><Tree x={30} y={1105} h={930} /><Tree x={1060} y={1105} h={860} /></g>;

// Ravana, with his ten heads.
const TenHeads: React.FC<{ x: number; y: number; h: number; o?: number }> = ({ x, y, h, o = 1 }) => (
  <g opacity={o}><g transform={`translate(${x} ${y}) scale(${h / 100})`} fill="#39415a" stroke={GOLD} strokeWidth={0.7}>{[5, -4, 4, -3, 3, -2, 2, -1, 1].map((i) => <g key={i} transform={`translate(${i * 8.6} ${Math.abs(i) * 0.7})`}><path d="M-2 -80 L-2 -85 L2 -85 L2 -80" /><ellipse cx={0} cy={-89.5} rx={4.6} ry={5.8} /><g transform="translate(0 -92) scale(.72)"><Crown fill="#d99a2e" /></g></g>)}</g><Person x={x} y={y} h={h} who="ravana" pose="refuse" /></g>
);

// Frame numbers follow the narration.
export const ramaShootsVali: ((p: P) => React.ReactNode)[] = [
  // Hook: an arrow out of the leaves
  (p) => {
    const f = p.frame, t = ramp(f, 30, 44), hit = ramp(f, 44, 58), seen = ramp(f, 84, 104);
    return <><Sun x={600} y={450} r={210} frame={f} red={0.55 * hit} /><Hills /><Ground y={1085} /><Tree x={1010} y={1105} h={820} />
      <Person x={215} y={1090} h={570} who="rama" bare pose={f < 92 ? "draw" : "slung"} draw={f < 30 ? 0.3 + 0.7 * ramp(f, 0, 24) : 0} />
      <g opacity={1 - 0.88 * seen}><Tree x={70} y={1125} h={1040} /><Bush x={215} y={1155} s={2.05} /></g>
      {t > 0 && t < 1 ? <Arrow x={440 + 270 * t} y={695 + 30 * t} len={180} angle={6} trail={0.7 * t} /> : null}
      <Vanara x={790} y={1108} h={600} who="vali" flip kneel={f > 56} bend={f > 56 ? interpolate(f, [56, 80, 90, 104], [-16, 14, 14, 4], held) : -14 * hit} pose={f > 92 ? "ask" : "stand"} struck={f >= 44 ? 1 : 0} /></>;
  },
  // A king, a challenge, a plea
  (p) => {
    const f = p.frame, foe = ramp(f, 86, 106), plea = ramp(f, 190, 208), stamp = f > 110 && f < 190 ? Math.abs(Math.sin(f / 5)) * 10 : 0;
    return <><Sun x={480} y={440} r={215} frame={f} /><Hills /><Woods /><Ground y={1070} />
      <g opacity={1 - 0.75 * foe}>{[130, 250, 710, 830, 950].map((x, i) => <Vanara key={x} x={x} y={1090 + (i % 2) * 14} h={360} who="vanar" pose="pray" flip={i > 1} bend={8 * ramp(f, 30, 52)} />)}</g>
      <Rock x={480} y={1105} w={330} h={125} />
      <Vanara x={480} y={990} h={560} who="vali" flip={f > 196} />
      <Vanara x={interpolate(f, [86, 116], [1150, 885], held)} y={1112 - stamp} h={510} who="sugriva" flip pose={f > 120 ? "refuse" : "stand"} bend={6} o={foe * (1 - 0.6 * plea)} /><Cry x={800} y={620} frame={f} o={ramp(f, 116, 126) * (1 - plea)} s={1.1} />
      <Vanara x={interpolate(plea, [0, 1], [110, 215])} y={1115} h={510} who="tara" pose="pray" bend={9 * ramp(f, 236, 256)} o={plea} /></>;
  },
  // He trusts Rama's goodness
  (p) => {
    const f = p.frame, good = ramp(f, 96, 124);
    return <><Sky {...p} moon={[540, 430, 0]} /><Hills /><Ground y={1085} /><Woods o={0.8} />
      <Vision id="trust" x={540} y={430} r={235} o={ramp(f, 0, 16)}><circle cx={540} cy={470} r={210} fill="#fffbe6" opacity={0.7 * good} /><Person x={490 + 50 * good} y={640} h={330 + 45 * good} who="rama" bare pose="slung" /><Vanara x={640} y={640} h={280} who="sugriva" flip pose="ask" o={1 - good} /></Vision>
      <Vanara x={300} y={1108} h={600} who="vali" pose={f > 14 ? "ask" : "stand"} bend={interpolate(f, [96, 118], [0, -4], held)} /><Vanara x={810} y={1108} h={530} who="tara" flip pose="pray" bend={interpolate(f, [10, 40], [0, 6], held)} /></>;
  },
  // Fists, stones, trees; then one arrow
  (p) => {
    const f = p.frame, weak = ramp(f, 104, 126), war = 1 - weak, blow = Math.sin(f / 4.2), t = ramp(f, 226, 238), hit = ramp(f, 238, 252), aim = ramp(f, 176, 200);
    return <><Sun x={600} y={430} r={205} frame={f} red={0.15 + 0.4 * hit} /><Hills /><Tree x={1040} y={1105} h={840} /><Ground y={1085} />
      <g opacity={aim}><Rock x={165} y={1110} w={300} h={90} /><Person x={170} y={1030} h={500} who="rama" bare pose="draw" draw={f < 226 ? ramp(f, 190, 222) : 0} /></g>
      <Tree x={20} y={1125} h={1000} /><Bush x={185} y={1150} s={1.35} />
      <Vanara x={505 + 34 * Math.max(0, blow) * war - 45 * weak} y={1112} h={530 - 30 * weak} who="sugriva" pose={weak > 0.5 ? "stand" : "refuse"} kneel={weak > 0.5} flip={f > 164 && f < 200} bend={weak > 0.5 ? 19 + 4 * Math.sin(f / 9) : 9 + 9 * blow} />
      <Vanara x={820 - 34 * Math.max(0, -blow) * war - 20 * weak * (1 - hit)} y={1110} h={590} who="vali" flip pose={hit > 0 ? "stand" : "refuse"} bend={(8 - 9 * blow) * war + 10 * weak * (1 - hit) - 15 * hit} struck={f >= 238 ? 1 : 0} />
      <Burst x={650} y={690} r={95} o={war * Math.max(0, Math.sin(f / 2.1)) ** 2} />
      {[0, 1, 2, 3].map((i) => { const k = ramp(f, 62 + i * 9, 84 + i * 9), right = i % 2 === 0; return k > 0 && k < 1 ? <path key={i} transform={`translate(${right ? 540 + 230 * k : 770 - 230 * k} ${620 - 150 * Math.sin(Math.PI * k)}) rotate(${k * 300}) scale(1.3)`} d="M-26 6 L-16 -20 L10 -24 L28 -4 L18 20 L-12 22 Z" fill="#5a648c" stroke={LIGHT} strokeWidth={2} /> : null; })}
      <g opacity={ramp(f, 70, 78) * (1 - ramp(f, 106, 116))} transform={`translate(622 700) rotate(${interpolate(f, [76, 98], [-22, 58], held)})`}><Tree x={0} y={45} h={400} /></g>
      {t > 0 && t < 1 ? <Arrow x={375 + 385 * t} y={672 + 42 * t} len={175} angle={6} trail={0.7 * t} /> : null}</>;
  },
  // His charge
  (p) => {
    const f = p.frame, down = ramp(f, 4, 26), one = ramp(f, 98, 112) * (1 - ramp(f, 176, 186)), two = ramp(f, 180, 194);
    return <><Sun x={560} y={430} r={215} frame={f} red={0.6} /><Hills /><Ground y={1085} /><Woods o={0.85} />
      <Vision id="blow" x={560} y={430} r={225} o={one}><Tree x={375} y={650} h={360} /><Person x={420} y={640} h={210} who="rama" bare pose="draw" draw={0.9} /><Bush x={420} y={655} s={0.5} /><Vanara x={590} y={640} h={225} who="sugriva" pose="refuse" bend={9 + 6 * Math.sin(f / 5)} /><Vanara x={700} y={640} h={245} who="vali" flip pose="refuse" bend={9 - 6 * Math.sin(f / 5)} /></Vision>
      <Vision id="open" x={560} y={430} r={225} o={two}><Person x={470} y={640} h={290} who="rama" bare pose="draw" draw={0.4} bend={-9 * ramp(f, 206, 226)} /><Vanara x={655} y={640} h={340} who="vali" flip pose="refuse" bend={16 * ramp(f, 200, 222)} /></Vision>
      <Person x={215} y={1108} h={620} who="rama" bare pose="slung" />
      <Vanara x={800} y={1112} h={640} who="vali" flip kneel={down > 0.4} pose={f > 40 ? "ask" : "stand"} bend={down > 0.4 ? interpolate(f, [14, 34, 44], [-14, 16, 5], held) + Math.sin(f / 10) * 1.5 : -20 * down} struck={1} /></>;
  },
  // Rama's answer: the crime, and the law
  (p) => {
    const f = p.frame, crime = ramp(f, 36, 50) * (1 - ramp(f, 138, 148)), law = ramp(f, 142, 156), pull = ramp(f, 48, 84);
    return <><Sun x={540} y={430} r={210} frame={f} red={0.5} /><Hills /><Ground y={1085} /><Woods o={0.85} />
      <Vision id="crime" x={540} y={430} r={235} o={crime}><Vanara x={400 - 14 * pull} y={650} h={255} who="sugriva" pose="ask" bend={8 * pull} o={1 - 0.35 * pull} /><Vanara x={515 + 55 * pull} y={650} h={255} who="ruma" bend={-9 * pull} /><Vanara x={685} y={650} h={310} who="vali" flip pose="ask" /></Vision>
      <Vision id="law" x={540} y={430} r={235} o={law}><Balance x={540} y={315} tilt={interpolate(f, [150, 172, 182, 192], [0, 17, 11, 14], held)} /></Vision>
      <Person x={235} y={1108} h={660} who="rama" bare pose={f > 8 ? "ask" : "slung"} /><Vanara x={830} y={1112} h={600} who="vali" flip kneel bend={interpolate(f, [60, 130], [4, 18], held)} struck={1} /></>;
  },
  // A promise; and hunters in the leaves
  (p) => {
    const f = p.frame, hunt = ramp(f, 96, 110), fly = ramp(f, 158, 192), calm = ramp(f, 194, 210);
    return <><Sky {...p} moon={[540, 430, 205]} /><Hills /><Ground y={1085} />
      <g opacity={1 - hunt}>{[90, 990].map((x) => <Vanara key={x} x={x} y={1080} h={380} who="vanar" flip={x > 540} />)}
        <Person x={345} y={1108} h={620} who="rama" bare pose="ask" /><Vanara x={705} y={1108} h={570} who="sugriva" flip pose="ask" /><circle cx={520} cy={735} r={150} fill="url(#halo)" opacity={ramp(f, 8, 26)} />
        <g opacity={ramp(f, 46, 60)}><Vanara x={490} y={590} h={290} who="ruma" /><g transform="translate(620 480) scale(7)" filter="url(#glow)"><Crown fill="#c9892b" /></g></g></g>
      <g opacity={hunt}><Tree x={1000} y={1105} h={800} /><Person x={215} y={1095} h={470} who="adhiratha" pose="draw" draw={f < 158 ? ramp(f, 122, 152) : 0} />
        <Person x={485} y={615} h={280} who="prince" o={calm} /><Person x={595} y={615} h={280} who="prince" flip o={calm} />
        <Tree x={55} y={1125} h={980} /><Bush x={225} y={1150} s={1.5} /><Deer x={800} y={1110} s={2.5} up={ramp(f, 150, 162)} />
        {fly > 0 && fly < 1 ? <Arrow x={400 + 270 * fly} y={770 + 20 * fly} len={150} angle={4} trail={0.7} o={1 - ramp(fly, 0.75, 1)} /> : null}</g></>;
  },
  // He accepts it, and entrusts his son
  (p) => {
    const f = p.frame, peace = ramp(f, 60, 130), boy = ramp(f, 170, 188), go = ramp(f, 212, 250);
    return <><Sun x={540} y={440} r={215} frame={f} red={0.5 * (1 - peace)} /><Hills /><Ground y={1085} /><Woods o={0.85} /><circle cx={520} cy={880} r={430} fill="url(#halo)" opacity={0.7 * peace} />
      <Person x={250} y={1108} h={660} who="rama" bare pose={f > 128 ? "ask" : "slung"} bend={interpolate(f, [128, 150], [0, 6], held)} />
      <Vanara x={790} y={1112} h={620} who="vali" flip kneel pose={f > 188 ? "ask" : f > 10 ? "pray" : "stand"} bend={interpolate(f, [4, 40, 110, 165, 190], [6, 15, 20, 20, 6], held)} struck={1} />
      <Vanara x={interpolate(go, [0, 1], [590, 470])} y={1120 + (go > 0 && go < 1 ? Math.sin(f / 3) * 5 : 0)} h={330} who="angad" flip bend={6} o={boy} /></>;
  },
  // The question: the arrow between them
  (p) => {
    const f = p.frame;
    return <><Sun x={540} y={410} r={200} frame={f} red={0.3} /><Hills /><Ground y={1085} /><Tree x={1030} y={1105} h={820} /><Person x={190} y={1090} h={560} who="rama" bare pose="draw" /><Tree x={45} y={1125} h={1020} /><Bush x={200} y={1150} s={1.6} />
      <circle cx={560} cy={712} r={200} fill="url(#halo)" /><Arrow x={665} y={712 + Math.sin(f / 9) * 6} len={210} angle={3} trail={0.3} /><Vanara x={880} y={1108} h={580} who="vali" flip /></>;
  },
  // Teaser: across the sea, away from his brother
  (p) => {
    const f = p.frame, go = ramp(f, 48, 104), k = go * go * (3 - 2 * go);
    return <><Sky {...p} moon={[640, 420, 190]} /><g opacity={0.9}><g transform="translate(-60 250) scale(.72)"><City y={1010} lit={1} /></g></g>
      <path d="M0 985 H1080 V1920 H0 Z" fill="#16306e" stroke={GOLD} strokeOpacity={0.5} strokeWidth={3} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${((i * 173 + f * 1.1) % 1300) - 150} ${1010 + (i % 3) * 22} q30 -12 60 0 t60 0`} fill="none" stroke={LIGHT} strokeOpacity={0.45} strokeWidth={3} />)}
      <path d="M0 1010 C150 995 330 1030 430 1110 C450 1140 440 1170 430 1200 H0 Z M1080 1010 C960 1000 800 1040 740 1110 C720 1140 730 1170 740 1200 H1080 Z" fill={INK} stroke={GOLD} strokeOpacity={0.55} strokeWidth={3} />
      <TenHeads x={262} y={1105} h={600} /><circle cx={490 + 180 * k} cy={820 - 210 * Math.sin(Math.PI * k)} r={230} fill="url(#halo)" opacity={go} />
      <Person x={490 + 180 * k} y={1090 - 210 * Math.sin(Math.PI * k)} h={430} who="vibhishana" pose={go >= 1 ? "pray" : "stand"} flip={f < 40} bend={go > 0 && go < 1 ? 14 : 0} />
      <Person x={915} y={1108} h={560} who="rama" bare flip pose={f > 100 ? "ask" : "slung"} /></>;
  },
];
