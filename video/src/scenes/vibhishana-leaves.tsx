import { interpolate } from "remotion";
import { City, Crown, GOLD, Ground, Hall, held, INK, LIGHT, type P, Person, ramp, SHADE, Sky, Strait, Sun, TenHeads, Vanara, Vision } from "./parts";

const RED = "#7a1626";

// Two sides: Ravana's on the left in red, Rama's on the right in blue.
const Sides: React.FC<{ frame: number; war?: number }> = ({ frame: f, war = 1 }) => (
  <g>
    <circle cx={540} cy={430} r={480} fill="url(#halo)" /><circle cx={540} cy={430} r={210} fill="url(#moon)" /><path d="M540 220 A210 210 0 0 0 540 640 Z" fill="#a8301c" opacity={0.8} />
    <path d="M-20 -200 H540 V1800 H-20 Z" fill={RED} opacity={0.34} />
    <Spears xs={[30, 105, 180, 255, 330, 405]} y={1060} h={interpolate(war, [0, 1], [90, 520])} frame={f} flag="#a8301c" /><Spears xs={[675, 750, 825, 900, 975, 1050]} y={1060} h={interpolate(war, [0, 1], [90, 520])} frame={f} flag="#e8893a" />
    <Ground y={1075} /><line x1={540} y1={215} x2={540} y2={1180} stroke={LIGHT} strokeWidth={5} strokeDasharray="26 16" opacity={0.8} />
  </g>
);

const Spears: React.FC<{ xs: number[]; y: number; h: number; frame: number; flag: string }> = ({ xs, y, h, frame, flag }) => (
  <g stroke={GOLD} strokeWidth={5} strokeLinejoin="round" opacity={0.75}>{xs.map((x, i) => { const top = y - h - (i % 2) * 50; return <g key={x}><line x1={x} y1={y} x2={x} y2={top} /><path d={`M${x - 10} ${top} L${x} ${top - 42} L${x + 10} ${top} Z`} fill={LIGHT} strokeWidth={2} />{i % 3 === 1 ? <path d={`M${x} ${top + 12} q30 ${-10 + Math.sin(frame / 6 + i) * 8} 62 ${6 + Math.sin(frame / 6 + i + 1) * 8} L${x + 50} ${top + 62} q-26 -14 -50 0 Z`} fill={flag} strokeWidth={2} /> : null}</g>; })}</g>
);

const Flame: React.FC<{ x: number; y: number; s: number; frame: number }> = ({ x, y, s, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 + 0.14 * Math.sin(frame / 3 + x))})`} strokeLinejoin="round"><path d="M0 0 C-34 -8 -36 -50 -10 -80 C-10 -58 10 -62 4 -102 C36 -72 38 -12 0 0 Z" fill="#d9571f" stroke={LIGHT} strokeWidth={2} /><path d="M0 -4 C-16 -10 -16 -34 -2 -50 C2 -36 16 -30 0 -4 Z" fill="#f6c65a" /></g>
);

const Cobra: React.FC<{ x: number; y: number; s: number; frame: number }> = ({ x, y, s, frame }) => {
  const sway = Math.sin(frame / 11) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#2f6b52" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round">
      <path d="M58 -6 C84 -2 92 -16 104 -10 C94 6 74 10 50 6 Z" /><ellipse cx={0} cy={-8} rx={64} ry={17} /><ellipse cx={0} cy={-29} rx={50} ry={15} />
      <g transform={`rotate(${sway} 0 -40)`}><path d="M-13 -36 C-16 -66 -42 -82 -38 -118 C-34 -144 -14 -152 0 -152 C14 -152 34 -144 38 -118 C42 -82 16 -66 13 -36 Z" /><path d="M-8 -40 C-9 -70 -16 -84 -14 -112 H14 C16 -84 9 -70 8 -40 Z" fill="#d9c27a" /><path d="M-10 -56 H10 M-11 -72 H11 M-13 -88 H13 M-14 -103 H14" fill="none" />
        <ellipse cx={0} cy={-136} rx={17} ry={20} /><circle cx={-7} cy={-140} r={3} fill="#f6c65a" /><circle cx={7} cy={-140} r={3} fill="#f6c65a" />{frame % 26 < 14 ? <path d="M0 -118 V-102 L-5 -94 M0 -102 L5 -94" fill="none" stroke="#c0392b" strokeWidth={3} /> : null}</g>
    </g>
  );
};

const Mace: React.FC<{ x: number; y: number; s: number; angle?: number }> = ({ x, y, s, angle = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`} fill="#c98f35" stroke={LIGHT} strokeWidth={2} strokeLinejoin="round"><path d="M-4 60 H4 V-60 H-4 Z M-9 60 H9 V68 H-9 Z" /><circle cx={0} cy={-84} r={28} /><path d="M-27 -84 C-14 -74 14 -74 27 -84 M-20 -102 C-8 -94 8 -94 20 -102 M-6 -112 L0 -126 L6 -112 Z" /></g>
);

const Sword: React.FC<{ x: number; y: number; s: number; angle: number }> = ({ x, y, s, angle }) => <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`} stroke={LIGHT} strokeWidth={2} strokeLinejoin="round"><path d="M-6 -12 C-10 -80 -4 -150 18 -196 C22 -140 16 -70 8 -12 Z" fill="#cfd6e6" /><path d="M-20 -12 H22 V-4 H-20 Z M-4 -4 H6 V28 H-4 Z" fill="#c98f35" /></g>;

const Throne: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d="M-70 -60 V-220 C-70 -274 -26 -280 0 -322 C26 -280 70 -274 70 -220 V-60 Z" fill="#8c2a3a" /><path d="M-48 -90 V-210 C-48 -246 -18 -254 0 -280 C18 -254 48 -246 48 -210 V-90 Z" fill="#b5473f" /><path d="M-92 -100 H-66 V0 H-92 Z M66 -100 H92 V0 H66 Z M-92 -72 H92 V-34 H-92 Z" fill="#a8741f" /></g>;

const Dove: React.FC<{ x: number; y: number; s: number; frame: number }> = ({ x, y, s, frame }) => { const w = Math.sin(frame / 3.5) * 26; return <g transform={`translate(${x} ${y}) scale(${s})`} fill="#f7f3e6" stroke={GOLD} strokeWidth={2} strokeLinejoin="round"><path d={`M-4 -4 C-14 ${-30 - w} -34 ${-44 - w} -52 ${-40 - w} C-40 ${-20 - w / 2} -28 -4 -16 4 Z`} /><path d="M46 -8 C38 -20 24 -18 16 -8 C0 -10 -20 0 -30 8 L-62 6 L-50 18 C-20 28 18 20 30 0 Z" /><path d={`M6 0 C2 ${-26 - w} -12 ${-46 - w} -30 ${-50 - w} C-26 ${-24 - w / 2} -18 0 -8 8 Z`} /></g>; };

// Vibhishana's four companions, in the air behind him.
const Four: React.FC<{ at: [number, number][]; h: number; frame: number; o: number }> = ({ at, h, frame, o }) => <g>{at.map(([x, y], i) => <Person key={i} x={x} y={y + Math.sin(frame / 12 + i) * 6} h={h} who="prince" o={o} />)}</g>;

const bob = (f: number) => Math.sin(f / 13) * 7;

// Frame numbers follow the narration.
export const vibhishanaLeaves: ((p: P) => React.ReactNode)[] = [
  // Hook: a brother crosses the line
  (p) => {
    const f = p.frame, go = ramp(f, 48, 116), step = go > 0 && go < 1 ? Math.abs(Math.sin(f / 4.5)) * 9 : 0;
    return <><Sides frame={f} war={ramp(f, 0, 30)} /><TenHeads x={225} y={1100} h={560} pose={go > 0.3 ? "ask" : "refuse"} />
      <Vanara x={1015} y={1085} h={330} who="vanar" flip pose="refuse" /><Person x={905} y={1105} h={570} who="rama" bare flip pose={f > 124 ? "ask" : "slung"} />
      <Person x={interpolate(go, [0, 1], [438, 660])} y={1112 - step} h={420} who="vibhishana" bare pose={f > 122 ? "pray" : "stand"} bend={go > 0 && go < 1 ? 7 : f > 122 ? 8 : 0} /></>;
  },
  // Ravana, his captive, and the army on its way
  (p) => {
    const f = p.frame, sita = ramp(f, 70, 86), come = ramp(f, 118, 172), march = come > 0 && come < 1 ? 1 : 0.25;
    return <><Sun x={330} y={440} r={200} frame={f} red={0.55} /><City y={1000} lit={1} /><Ground y={1040} />
      <Vision id="sita" x={765} y={430} r={205} o={sita}><Person x={765} y={625} h={330} who="sita" pose="pray" bend={5} /><g stroke={INK} strokeWidth={11}>{[590, 648, 706, 824, 882, 940].map((x) => <line key={x} x1={x} y1={200} x2={x} y2={660} />)}<line x1={540} y1={292} x2={980} y2={292} /><line x1={540} y1={568} x2={980} y2={568} /></g></Vision>
      <TenHeads x={315} y={1100} h={620} />
      {[[1015, 1090, 320], [745, 1100, 330], [610, 1114, 350]].map(([x, y, h], i) => <Vanara key={x} x={x + 620 * (1 - come)} y={y - march * Math.abs(Math.sin(f / 5 + i)) * 10} h={h} who="vanar" flip pose="refuse" bend={6} />)}
      <Person x={885 + 620 * (1 - come)} y={1122} h={430} who="rama" bare flip pose="draw" draw={0.35} /></>;
  },
  // The warning
  (p) => {
    const f = p.frame, give = ramp(f, 72, 86) * (1 - ramp(f, 112, 120)), lose = ramp(f, 116, 128), fall = ramp(f, 172, 200);
    return <><Hall frame={f} lit={0.6} /><Ground y={1060} />
      <Vision id="give" x={650} y={395} r={200} o={give}><Person x={interpolate(f, [80, 114], [565, 615], held)} y={585} h={285} who="sita" /><Person x={735} y={585} h={320} who="rama" bare flip pose="ask" /></Vision>
      <Vision id="lose" x={650} y={395} r={200} o={lose}><circle cx={650} cy={395} r={200} fill="#8c2413" opacity={0.6} /><g transform="translate(330 0) scale(.72)"><City y={810} lit={0.2} /></g>{[[520, 0.9], [585, 1.25], [655, 0.85], [720, 1.3], [785, 0.9]].map(([x, s]) => <Flame key={x} x={x} y={600} s={s * lose} frame={f} />)}<g transform={`translate(${640 + 45 * fall} ${345 + 170 * fall * fall}) rotate(${118 * fall}) scale(7.5)`} opacity={ramp(f, 148, 160)}><Crown fill="#f6d77a" /></g></Vision>
      <TenHeads x={268} y={1108} h={580} pose="stand" /><Person x={860} y={1108} h={550} who="vibhishana" bare flip pose={f > 70 ? "ask" : "pray"} bend={interpolate(f, [6, 36, 70, 84], [0, 12, 12, 3], held)} /></>;
  },
  // A snake is better than a false friend
  (p) => {
    const f = p.frame, snake = ramp(f, 52, 66) * (1 - ramp(f, 180, 190)), friend = ramp(f, 62, 76) * (1 - ramp(f, 180, 190)), other = ramp(f, 186, 200), cut = ramp(f, 214, 224), shake = f < 56 ? Math.sin(f * 1.3) * 4 : 0;
    return <><Hall frame={f} lit={0.35} /><rect x={-20} y={-200} width={1120} height={2100} fill={RED} opacity={0.32 * ramp(f, 4, 26)} /><Ground y={1060} />
      <Vision id="snake" x={345} y={330} r={150} o={snake}><Cobra x={340} y={468} s={1.45} frame={f} /></Vision>
      <Vision id="friend" x={745} y={330} r={150} o={friend}><Person x={730} y={478} h={262} who="duryodhana" pose="ask" /><Sword x={680} y={398} s={0.42} angle={-24} /></Vision>
      <Person x={600 - 30 * cut} y={1100} h={430} who="prince" flip pose="ask" o={other * (1 - ramp(f, 222, 240))} bend={-24 * cut} />
      <TenHeads x={300 + shake} y={1108} h={580} /><g opacity={other}><Sword x={420} y={640} s={1.25} angle={interpolate(cut, [0, 1], [-18, 74])} /></g>
      <Person x={875} y={1108} h={500} who="vibhishana" bare flip bend={interpolate(f, [10, 40], [0, 7], held)} /></>;
  },
  // Flatterers, and one hard truth
  (p) => {
    const f = p.frame, up = f < 60, sweet = ramp(f, 60, 78), truth = ramp(f, 120, 140), away = f > 194;
    return <><Hall frame={f} lit={0.6} /><Ground y={1060} /><circle cx={800} cy={760} r={430} fill="url(#halo)" opacity={truth} />
      <TenHeads x={255} y={1080} h={560} pose={away ? "stand" : up ? "refuse" : "ask"} flip={away} />
      <g opacity={sweet * (1 - 0.6 * truth)}>{[70, 175, 290, 400, 505].map((x, i) => <Person key={x} x={x} y={1125 - (i % 2) * 18} h={280} who={i % 2 ? "dussasana" : "duryodhana"} flip={x > 255} pose="pray" bend={14 + 9 * Math.sin(f / 7 + i)} />)}</g>
      <Person x={800} y={1110} h={610} who="vibhishana" bare flip pose={up ? "refuse" : "ask"} bend={up ? interpolate(f, [4, 18], [-6, 5], held) : interpolate(f, [120, 140], [0, 5], held)} />
      {up ? <Mace x={672} y={600} s={1.25} angle={-8 + Math.sin(f / 3) * 3} /> : <Mace x={950} y={1025} s={1.2} />}</>;
  },
  // Home behind him, and the sea below
  (p) => {
    const f = p.frame, go = ramp(f, 74, 130), k = go * go * (3 - 2 * go), x = 420 + 290 * k, y = 1100 - 170 * k - 190 * Math.sin(Math.PI * k);
    return <><Sky {...p} moon={[600, 400, 195]} /><Strait frame={f} />
      <Person x={105} y={1098} h={410} who="madri" pose={f > 40 ? "ask" : "stand"} bend={3} /><Person x={205} y={1106} h={235} who="child" pose="ask" /><Person x={282} y={1112} h={195} who="child" pose="ask" />
      <Four at={[[x - 95, y - 40], [x - 160, y + 50], [x - 185, y - 110], [x - 255, y - 20]]} h={215} frame={f} o={ramp(f, 82, 100)} />
      <circle cx={x} cy={y - 230} r={230} fill="url(#halo)" opacity={go} /><g transform={`rotate(${34 * Math.sin(Math.PI * Math.min(1, go * 1.15))} ${x} ${y - 215})`}><Person x={x} y={y} h={430} who="vibhishana" bare flip={f < 66} pose={f < 66 ? "ask" : "stand"} /></g>
      <Person x={960} y={1108} h={470} who="rama" bare flip pose="slung" o={ramp(f, 84, 100)} /></>;
  },
  // Sugriva's doubt
  (p) => {
    const f = p.frame, left = ramp(f, 90, 104) * (1 - ramp(f, 180, 190)), walk = ramp(f, 104, 170), turn = f > 186;
    return <><Sky {...p} moon={[560, 400, 195]} /><path d="M0 985 H1080 V1920 H0 Z" fill="#16306e" stroke={GOLD} strokeOpacity={0.5} strokeWidth={3} /><path d="M1080 1000 C800 985 580 1020 450 1085 C330 1118 150 1140 -20 1146 V1920 H1080 Z" fill={INK} stroke={GOLD} strokeOpacity={0.55} strokeWidth={3} />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${((i * 131 + f * 0.9) % 420) - 60} ${1012 + (i % 3) * 26} q24 -11 48 0 t48 0`} fill="none" stroke={LIGHT} strokeOpacity={0.45} strokeWidth={3} />)}
      <Vision id="left" x={560} y={400} r={205} o={left}><circle cx={560} cy={400} r={205} fill="#8c2413" opacity={0.45} /><TenHeads x={485} y={598} h={255} /><Flame x={395} y={606} s={1.1} frame={f} /><Flame x={565} y={606} s={0.9} frame={f} /><Person x={620 + 75 * walk} y={598} h={235} who="vibhishana" bare bend={5} /></Vision>
      <Four at={[[45, 850], [115, 715], [270, 715], [325, 850]]} h={215} frame={f} o={0.9} /><circle cx={190} cy={740} r={240} fill="url(#halo)" /><Person x={190} y={960 + bob(f)} h={420} who="vibhishana" bare pose="pray" />
      <Vanara x={1035} y={1080} h={330} who="vanar" flip pose="refuse" /><Person x={930} y={1112} h={620} who="rama" bare flip pose="slung" />
      <Vanara x={575} y={1114} h={500} who="sugriva" flip={!turn} pose={turn ? "ask" : f > 20 ? "refuse" : "stand"} bend={turn ? 5 : 7} /></>;
  },
  // Rama's answer: shelter for anyone
  (p) => {
    const f = p.frame, want = ramp(f, 44, 58) * (1 - ramp(f, 116, 126)), safe = ramp(f, 124, 160), both = ramp(f, 226, 240), warm = ramp(f, 4, 34);
    return <><Sky {...p} moon={[610, 400, 195]} /><Ground y={1085} /><circle cx={300} cy={620} r={420} fill="url(#halo)" opacity={0.4 + 0.6 * warm} />
      <Vision id="want" x={610} y={400} r={215} o={want}><Throne x={670} y={612} s={0.95} /><Person x={510 + 26 * ramp(f, 62, 100)} y={612} h={255} who="vibhishana" bare pose="ask" bend={8} /></Vision>
      <g opacity={safe} fill="none" stroke={LIGHT} strokeLinecap="round"><path d="M150 1090 C150 260 1030 260 1030 1090 Z" fill="#e3bd6d" fillOpacity={0.13} stroke="none" /><path d="M150 1090 C150 260 1030 260 1030 1090" strokeWidth={7} pathLength={1} strokeDasharray={`${ramp(f, 124, 186)} 1`} filter="url(#glow)" /></g>
      <Person x={320} y={1108} h={620} who="rama" bare pose={f > 122 ? "ask" : "stand"} /><path d={`M${308 - 2 * warm} 560 Q320 ${560 + 14 * warm} ${332 + 2 * warm} 560`} fill="none" stroke={LIGHT} strokeWidth={4} strokeLinecap="round" opacity={warm} />
      <Person x={680} y={1112} h={520} who="vibhishana" bare flip kneel pose="pray" bend={9} o={ramp(f, 126, 146)} /><Vanara x={890} y={1112} h={470} who="sugriva" flip kneel pose="pray" bend={9} o={both} />
      <Dove x={interpolate(f, [170, 225], [1130, 590], held)} y={interpolate(f, [170, 225], [380, 560], held) + bob(f)} s={1.25} frame={f} /></>;
  },
  // A guide against his own city, and a crown
  (p) => {
    const f = p.frame, king = ramp(f, 196, 212), alive = ramp(f, 142, 158), land = ramp(f, 226, 250), pour = ramp(f, 212, 222);
    return <><Sky {...p} moon={[560, 400, 185]} /><Strait frame={f} /><path d="M1080 1000 C820 985 560 1015 420 1085 C310 1118 150 1140 -20 1146 V1920 H1080 Z" fill={INK} stroke={GOLD} strokeOpacity={0.55} strokeWidth={3} />
      <circle cx={165} cy={800} r={260} fill="url(#halo)" opacity={alive} /><TenHeads x={165} y={1000} h={370} o={alive} />
      {[[1040, 1070, 320], [930, 1082, 340]].map(([x, y, h], i) => <Vanara key={x} x={x} y={y - (f > 236 ? Math.abs(Math.sin(f / 5 + i)) * 12 : 0)} h={h} who="vanar" flip pose={f > 60 ? "refuse" : "stand"} />)}
      <Spears xs={[985, 1066]} y={1070} h={430} frame={f} flag="#e8893a" />
      <Person x={810} y={1110} h={600} who="rama" bare flip pose={king > 0.5 ? "refuse" : "slung"} />
      <circle cx={530} cy={760} r={330} fill="url(#halo)" opacity={king} />
      <Person x={530} y={1114} h={540} who="vibhishana" bare flip={king < 0.5} kneel={king >= 0.5} pose={king >= 0.5 ? "pray" : f > 14 ? "ask" : "stand"} bend={king >= 0.5 ? 6 : 4} />
      <g opacity={pour}><g transform={`translate(664 596) rotate(${-62 * pour})`} stroke={LIGHT} strokeWidth={3} strokeLinejoin="round"><path d="M-20 -44 H20 L14 -32 C50 -20 48 18 20 26 H-20 C-48 18 -50 -20 -14 -32 Z" fill="#c98f35" /></g>{[0, 1, 2, 3, 4, 5].map((i) => { const t = ((f + i * 5) % 30) / 30; return <circle key={i} cx={618 - 52 * t + (i % 2) * 9} cy={590 + 95 * t * t} r={6} fill="#cfe4ff" stroke="#2b57a8" strokeWidth={1.5} opacity={1 - 0.4 * t} />; })}</g>
      <g transform={`translate(${548} ${interpolate(land, [0, 1], [470, 716])}) rotate(${6 * land}) scale(6.2)`} opacity={ramp(f, 222, 230)} filter="url(#glow)"><Crown fill="#f0b83a" /></g></>;
  },
  // The question: which side of the line?
  (p) => {
    const f = p.frame;
    return <><Sides frame={f} /><TenHeads x={205} y={1080} h={470} /><Vanara x={1030} y={1080} h={320} who="vanar" flip /><Person x={900} y={1092} h={500} who="rama" bare flip pose="ask" />
      <circle cx={540} cy={800} r={360} fill="url(#halo)" /><Person x={540} y={1125} h={640} who="vibhishana" flip={f % 88 < 44} />
      <clipPath id="half"><path d="M0 -200 H540 V1800 H0 Z" /></clipPath><g clipPath="url(#half)"><circle cx={540} cy={820} r={250} fill="#a8301c" opacity={0.18} /></g></>;
  },
];
