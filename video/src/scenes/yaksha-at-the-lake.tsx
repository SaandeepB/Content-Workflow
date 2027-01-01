import { interpolate } from "remotion";
import { Arrow, City, Crane, Fallen, GOLD, Ground, held, INK, LIGHT, type P, Person, ramp, Sky, Sun, Tree } from "./parts";

const WATER = "#16306e";
const BROTHERS = ["nakula", "twin", "arjuna", "bhima"] as const;

// The lake seen from the front, with the shore nearest us.
const Lake: React.FC<{ frame: number; moon: number }> = ({ frame, moon }) => (
  <g>
    <path d="M0 790 C300 770 760 775 1080 795 V1920 H0 Z" fill={WATER} stroke={GOLD} strokeOpacity={0.5} strokeWidth={3} />
    {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={moon + Math.sin(frame / 9 + i) * 8} cy={808 + i * 15} rx={150 - i * 16} ry={5} fill={LIGHT} opacity={0.55 - i * 0.08} />)}
    <path d="M0 895 C260 870 640 925 1080 890 V1920 H0 Z" fill={INK} stroke={GOLD} strokeOpacity={0.5} strokeWidth={3} />
  </g>
);

// The same lake from the side: bank on the left, water on the right.
const Bank: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <path d="M560 1040 H1080 V1920 H560 Z" fill={WATER} />
    <path d="M600 1040 H1080" stroke={GOLD} strokeOpacity={0.6} strokeWidth={3} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M${680 + i * 85 + Math.sin(frame / 14 + i) * 16} ${1064 + (i % 3) * 22} q24 -9 48 0 t48 0`} fill="none" stroke={LIGHT} strokeOpacity={0.5} strokeWidth={3} />)}
    <path d="M0 985 C200 970 430 975 560 1000 C680 1022 700 1120 860 1150 C960 1165 1030 1168 1080 1170 V1920 H0 Z" fill={INK} stroke={GOLD} strokeOpacity={0.55} strokeWidth={3} />
  </g>
);

const LAID = [[25, 1018], [25, 1080], [318, 1026], [318, 1088]];
const Body: React.FC<{ i: number; o?: number }> = ({ i, o = 1 }) => <g opacity={o}><Fallen x={LAID[i][0]} y={LAID[i][1]} h={270} who={BROTHERS[i]} /></g>;

const Voice: React.FC<{ frame: number; o: number }> = ({ frame, o }) => (
  <g fill="none" stroke={LIGHT} strokeWidth={5} strokeLinecap="round" opacity={o}>
    {[0, 1, 2].map((i) => { const r = 60 + ((frame * 1.6 + i * 55) % 165); return <path key={i} d={`M${800 - r * 0.8} ${800 - r * 0.6} A${r} ${r} 0 0 0 ${800 - r * 0.8} ${800 + r * 0.6}`} opacity={1 - (r - 60) / 170} />; })}
  </g>
);

// Walks to the water, kneels and drinks, then falls.
const Drinker: React.FC<{ i: number; frame: number; come: number; kneel: number; fall: number; armed?: React.ReactNode }> = ({ i, frame, come, kneel, fall, armed }) => (
  <>
    {frame >= come && frame < fall + 8 ? (
      <g opacity={ramp(frame, come, come + 8) * (1 - ramp(frame, fall, fall + 8))}>
        {frame >= kneel ? <Person x={555} y={1010} h={500} who={BROTHERS[i]} pose="kneel" bend={24 * ramp(frame, kneel, kneel + 12)} /> : armed ?? <Person x={interpolate(frame, [come, kneel], [430, 540], held)} y={1010} h={500} who={BROTHERS[i]} />}
      </g>
    ) : null}
    {frame >= fall ? <Body i={i} o={ramp(frame, fall, fall + 10)} /> : null}
  </>
);

const Flame: React.FC<{ x: number; y: number; s: number; frame: number }> = ({ x, y, s, frame }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d={`M0 0 C-20 -22 ${Math.sin(frame / 5 + x) * 5} -46 0 -72 C${8 + Math.sin(frame / 4 + x) * 5} -44 20 -20 0 0 Z`} fill={LIGHT} filter="url(#glow)" />
);

const Spirit: React.FC<{ x: number; y: number; h: number; i: number; lit: number }> = ({ x, y, h, i, lit }) => (
  <g opacity={0.4 + 0.6 * lit}><circle cx={x} cy={y - h * 0.6} r={h * 0.62} fill="url(#halo)" opacity={lit} /><Person x={x} y={y} h={h} who={BROTHERS[i]} /></g>
);

// Frame numbers follow the narration.
export const yakshaAtTheLake: ((p: P) => React.ReactNode)[] = [
  // Hook: four dead, one left, one wish
  (p) => <><Sky {...p} moon={[640, 440, 190]} /><Lake frame={p.frame} moon={640} />
    {([[0, 345, 940], [1, 690, 950], [2, 400, 1012], [3, 715, 1062]] as const).map(([i, x, y]) => {
      const lit = p.frame > 88 ? Math.max(0, Math.sin(((p.frame - 88) / 20 - i) * Math.PI)) * ((p.frame - 88) / 20 >= i && (p.frame - 88) / 20 < i + 1 ? 1 : 0) : 0;
      return <g key={i}><ellipse cx={x + 150} cy={y} rx={230} ry={100} fill="url(#halo)" opacity={lit} /><Fallen x={x} y={y} h={285 + i * 8} who={BROTHERS[i]} /></g>;
    })}
    <Person x={170} y={1100} h={570} who="yudhishthira" bend={5} o={ramp(p.frame, 70, 90)} /></>,
  // Nakula finds the lake, and does not listen
  (p) => {
    const b = ramp(p.frame, 78, 90);
    return <><Sky {...p} moon={[560, 430, 180]} />
      <g opacity={1 - b}><Tree x={70} y={1120} h={880} o={0.9} /><Tree x={1015} y={1120} h={960} o={0.9} /><Ground y={1080} />{(["yudhishthira", "bhima", "arjuna", "twin", "nakula"] as const).map((w, i) => <Person key={w} x={240 + i * 150} y={1095 + (i % 2) * 14} h={470} who={w} bend={i % 2 ? 5 : -4} />)}</g>
      <g opacity={b}><Tree x={60} y={1010} h={800} o={0.9} /><Bank frame={p.frame} /><Crane x={880} y={1062} s={2.5} flip /><Voice frame={p.frame} o={ramp(p.frame, 128, 136) * (1 - ramp(p.frame, 238, 250))} />
        <Drinker i={0} frame={p.frame} come={84} kneel={236} fall={276} /></g></>;
  },
  // One after another
  (p) => <><Sky {...p} moon={[560, 430, 180]} /><Tree x={60} y={1010} h={800} o={0.9} /><Bank frame={p.frame} /><Crane x={880} y={1062} s={2.5} flip /><Voice frame={p.frame} o={0.9 * (1 - ramp(p.frame, 196, 206))} />
    <Body i={0} /><Drinker i={1} frame={p.frame} come={0} kneel={14} fall={42} />
    <Drinker i={2} frame={p.frame} come={52} kneel={126} fall={150} armed={<Person x={500} y={1010} h={520} who="arjuna" pose="draw" draw={(p.frame - 62) % 14 < 10 && p.frame > 62 ? ((p.frame - 62) % 14) / 10 : 0} />} />
    {[0, 1, 2, 3].map((i) => { const t = ramp(p.frame, 72 + i * 14, 98 + i * 14); return t > 0 && t < 1 ? <Arrow key={i} x={690 + 620 * t} y={640 - 190 * t - i * 28} len={170} angle={-16} trail={0.6} /> : null; })}
    <Drinker i={3} frame={p.frame} come={158} kneel={172} fall={200} /></>,
  // Yudhishthira stops, and the voice takes shape
  (p) => <><Sky {...p} moon={[800, 470, 220 + 60 * ramp(p.frame, 134, 157)]} /><Tree x={60} y={1010} h={800} o={0.9} /><Bank frame={p.frame} />
    <Person x={840} y={1075} h={860} who="yaksha" o={ramp(p.frame, 134, 158)} /><Crane x={880} y={1062} s={2.5} flip o={1 - ramp(p.frame, 130, 146)} />
    {[0, 1, 2, 3].map((i) => <Body key={i} i={i} />)}
    <Person x={interpolate(p.frame, [0, 60], [180, 470], held)} y={1012} h={520} who="yudhishthira" pose={p.frame > 139 ? "pray" : p.frame > 57 && p.frame < 107 ? "ask" : "stand"} /></>,
  // Two riddles: the wind and the mind; greed let go
  (p) => {
    const second = ramp(p.frame, 74, 84), drop = ramp(p.frame, 148, 170), mind = ramp(p.frame, 56, 62) * (1 - second);
    return <><Sky {...p} moon={[770, 480, 250]} /><Ground y={1070} />
      <g fill="none" stroke={LIGHT} strokeWidth={7} strokeLinecap="round" opacity={(1 - second) * (1 - 0.6 * mind)}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-260 + ((p.frame * 13 + i * 190) % 1100)} ${330 + i * 62} c70 -34 130 30 200 0 c40 -18 34 -58 4 -52`} />)}</g>
      <g opacity={mind}><circle cx={250} cy={590} r={150} fill="url(#halo)" /><line x1={280} y1={575} x2={280 + 900 * ramp(p.frame, 58, 64)} y2={250} stroke="#fffbe0" strokeWidth={9} strokeLinecap="round" filter="url(#glow)" /></g>
      <Person x={780} y={1100} h={820} who="yaksha" pose="ask" flip />
      <circle cx={250} cy={800} r={330} fill="url(#halo)" opacity={drop} />
      <Person x={250} y={1100} h={580} who="yudhishthira" pose={p.frame > 74 && p.frame < 150 ? "ask" : "stand"} />
      <g opacity={second} transform={`translate(${interpolate(p.frame, [148, 170], [400, 470], held)} ${interpolate(p.frame, [148, 170], [722, 1085], held)}) rotate(${115 * drop})`} stroke={GOLD} strokeWidth={3}>
        <path d="M-52 -46 C-74 4 -40 30 0 30 C40 30 74 4 52 -46 Z" fill="#8a5a2c" /><path d="M-58 -46 H58" strokeWidth={9} />
        {[[-30, -58], [0, -64], [30, -58], [-14, -76], [16, -78]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={14} fill={LIGHT} />)}
      </g></>;
  },
  // The greatest wonder: lamps go out, the rest think theirs never will
  (p) => <><Sky {...p} moon={[540, 430, 190]} /><Ground y={1070} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => {
      const out = i % 2 ? ramp(p.frame, 54 + i * 6, 74 + i * 6) : 0, x = 105 + i * 145, stay = i % 2 ? 0 : ramp(p.frame, 104, 170);
      return <g key={i} opacity={1 - 0.88 * out} transform={`translate(0 ${-70 * out})`}><circle cx={x} cy={640} r={90 + 70 * stay} fill="url(#halo)" /><Person x={x} y={1090} h={400} who={(["adhiratha", "kunti", "vikarna", "prince", "radha", "adhiratha", "prince"] as const)[i]} bare />{out < 0.6 ? <Flame x={x} y={672} s={0.8 + 0.75 * stay} frame={p.frame} /> : null}</g>;
    })}</>,
  // Choose one
  (p) => {
    const f = p.frame, lit = (a: number, b: number) => ramp(f, a, a + 10) * (1 - ramp(f, b, b + 10));
    return <><Sky {...p} moon={[640, 450, 240]} /><Person x={640} y={690} h={470} who="yaksha" /><Ground y={1070} />
      <Spirit x={910} y={1095} h={440} i={1} lit={0} /><Spirit x={400} y={1095} h={470} i={3} lit={lit(136, 158)} /><Spirit x={570} y={1095} h={450} i={2} lit={lit(162, 182)} /><Spirit x={740} y={1095} h={440} i={0} lit={ramp(f, 196, 210)} />
      <Person x={165} y={1105} h={560} who="yudhishthira" pose={f > 192 ? "ask" : "stand"} bend={7 * lit(60, 186)} /></>;
  },
  // Two mothers, then all four return
  (p) => {
    const f = p.frame, all = ramp(f, 175, 195);
    return <><Sky {...p} moon={[540, 450, 200 + 60 * all]} /><Ground y={1070} /><circle cx={540} cy={850} r={480} fill="url(#halo)" opacity={0.8 * all} />
      <Person x={170} y={1090} h={540} who="kunti" o={ramp(f, 28, 42) * (1 - 0.5 * all)} /><Person x={910} y={1090} h={540} who="madri" o={ramp(f, 44, 58) * (1 - 0.5 * all)} />
      {(["bhima", "arjuna", "twin"] as const).map((w, i) => <Person key={w} x={437 + i * 103} y={1085} h={450} who={w} o={ramp(f, 175 + i * 7, 190 + i * 7)} />)}
      <Person x={325} y={1100} h={460} who="yudhishthira" o={ramp(f, 6, 16)} /><Person x={755} y={1100} h={450} who="nakula" o={ramp(f, 104, 120)} /></>;
  },
  // The question: four spirits, one light
  (p) => <><Sky {...p} moon={[540, 470, 235]} /><Lake frame={p.frame} moon={540} />{([[3, 210], [2, 430], [1, 650], [0, 870]] as const).map(([i, x], k) => <Spirit key={i} x={x} y={1075} h={530} i={i} lit={Math.max(0, Math.cos(((p.frame / 20 - k) * Math.PI) / 2)) * (Math.abs((p.frame / 20 - k + 40) % 4) < 1 || (p.frame / 20 - k + 40) % 4 > 3 ? 1 : 0)} />)}</>,
  // Teaser: Karna and the whole earth
  (p) => <><Sun x={540} y={520} r={230} frame={p.frame} /><City y={1000} lit={ramp(p.frame, 20, 70) * (1 - 0.85 * ramp(p.frame, 116, 140))} /><Ground y={1000} /><Person x={540} y={1105} h={650} who="karna" pose={p.frame > 108 ? "refuse" : "stand"} /></>,
];
