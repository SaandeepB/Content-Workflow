import { interpolate } from "remotion";
import { Arrow, Chariot, City, Crown, Gate, GOLD, Ground, held, INK, LIGHT, Bow, Elephant, type P, Person, ramp, SHADE, Sky, Sun, Umbrella, Wheel } from "./parts";

const FIVE = ["yudhishthira", "bhima", "arjuna", "twin", "twin"] as const;

const Banner: React.FC<{ x: number; y: number; angle: number; h: number; o: number }> = ({ x, y, angle, h, o }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`} opacity={o} stroke={GOLD} strokeWidth={3}>
    <line x1={0} y1={0} x2={0} y2={-h} strokeWidth={6} />
    <path d={`M0 ${-h} L95 ${-h + 14} L62 ${-h + 34} L98 ${-h + 58} L40 ${-h + 66} L0 ${-h + 82} Z`} fill="#5d2c78" />
  </g>
);

const River: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <path d="M0 1010 C260 975 520 1035 780 1000 C900 985 1000 1000 1080 990 V1920 H0 Z" fill="#16306e" stroke={GOLD} strokeOpacity={0.5} strokeWidth={3} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${((i * 173 + frame * 1.3) % 1300) - 150} ${1035 + (i % 4) * 22} q30 -12 60 0 t60 0`} fill="none" stroke={LIGHT} strokeOpacity={0.45} strokeWidth={3} />)}
  </g>
);

// Frame numbers follow the narration.
export const karnaRefusesKrishna: ((p: P) => React.ReactNode)[] = [
  // Hook: the whole earth lights up before him, his side's banners fall, he refuses
  (p) => <><Sun x={540} y={520} r={230} frame={p.frame} /><City y={1000} lit={ramp(p.frame, 4, 50) * (1 - 0.85 * ramp(p.frame, 146, 180))} /><Ground y={1000} />
    {[[150, -34, 250], [300, 28, 200], [860, -26, 210], [985, 36, 250]].map(([x, a, h], i) => <Banner key={i} x={x} y={1090} h={h} angle={a * ramp(p.frame, 78 + i * 6, 104 + i * 6)} o={ramp(p.frame, 66, 78)} />)}
    <Person x={540} y={1105} h={690} who="karna" pose={p.frame > 142 ? "refuse" : "stand"} /></>,
  // The chariot leaves the city; the truth appears in the moon
  (p) => <><Sky {...p} moon={[560, 385, 225]} />
    <g transform={`translate(${interpolate(p.frame, [0, 120], [0, -620], held)} 0)`}><Gate /></g>
    <Person x={560} y={545} h={320} who="kunti" o={ramp(p.frame, 128, 146) * (1 - ramp(p.frame, 244, 256))} />
    {FIVE.map((w, i) => <Person key={i} x={410 + i * 75} y={515 + (i % 2) * 14} h={255} who={w} o={ramp(p.frame, 252 + i * 5, 264 + i * 5)} />)}
    <Ground y={1085} />
    <Chariot x={interpolate(p.frame, [0, 90], [180, 390], held)} y={1100} frame={p.frame}><Person x={-90} y={-108} h={385} who="karna" /><Person x={55} y={-108} h={385} who="krishna" pose="ask" /></Chariot></>,
  // Krishna's offer, built up piece by piece
  (p) => <><Sky {...p} moon={[540, 470, 200]} /><City y={1000} lit={ramp(p.frame, 172, 205)} /><Ground y={1040} />
    <Umbrella x={605} y={1000} h={760} o={ramp(p.frame, 172, 186)} />
    <path d="M370 1100 L395 1030 H685 L710 1100 Z" fill={SHADE} stroke={GOLD} strokeWidth={4} />
    <Person x={540} y={1032} h={560} who="karna" />
    <Person x={190} y={1115} h={560} who="krishna" pose="ask" />
    <g opacity={ramp(p.frame, 108, 122)}><Wheel x={1000} y={1010} r={95} turn={p.frame} /><Person x={965} y={1110} h={450} who="arjuna" flip pose="ask" /></g>
    <Person x={750} y={1125} h={450} who="yudhishthira" pose="kneel" flip bend={8} o={ramp(p.frame, 46, 60)} /></>,
  // The basket on the river at night (MB-03-306), and the couple who raised him
  (p) => <><Sky {...p} moon={[540, 430, 170]} /><River frame={p.frame} />
    <path d="M0 1035 C110 1025 250 1040 320 1085 C240 1110 100 1112 0 1108 Z" fill={INK} stroke={GOLD} strokeOpacity={0.5} strokeWidth={3} /><Person x={170} y={1070} h={560} who="kunti" bend={7} o={1 - 0.6 * ramp(p.frame, 133, 160)} />
    <g transform={`translate(${interpolate(p.frame, [40, 170], [330, 640], held)} ${1035 + Math.sin(p.frame / 9) * 6}) rotate(${Math.sin(p.frame / 11) * 3})`} opacity={1 - ramp(p.frame, 176, 190)}>
      <circle r={120} cy={-20} fill="url(#halo)" />
      <ellipse cx={0} cy={-26} rx={34} ry={20} fill={LIGHT} filter="url(#glow)" />
      <path d="M-70 -24 C-60 34 60 34 70 -24 C40 -8 -40 -8 -70 -24 Z" fill="#8a6840" stroke={GOLD} strokeWidth={4} /><path d="M-60 -4 C-30 10 30 10 60 -4" fill="none" stroke={GOLD} strokeWidth={2} />
    </g>
    <path d="M0 1200 C240 1195 430 1170 560 1095 C680 1035 900 1022 1080 1030 V1920 H0 Z" fill={INK} stroke={GOLD} strokeOpacity={0.5} strokeWidth={3} />
    <Person x={690} y={1090} h={530} who="adhiratha" o={ramp(p.frame, 128, 146)} /><Person x={960} y={1090} h={500} who="radha" o={ramp(p.frame, 128, 146)} />
    <g opacity={ramp(p.frame, 180, 196)}><circle cx={825} cy={960} r={170} fill="url(#halo)" /><Person x={825} y={1095} h={270} who="child" /></g></>,
  // Duryodhana and Karna; Arjuna waits far off
  (p) => <><Sky {...p} moon={[540, 470, 215]} />
    <Person x={540} y={655} h={360} who="arjuna" pose="draw" draw={ramp(p.frame, 80, 112)} o={ramp(p.frame, 62, 76)} />
    {[60, 1020].map((x) => <g key={x} fill={SHADE} stroke={GOLD} strokeWidth={3}><rect x={x - 42} y={250} width={84} height={850} /><path d={`M${x - 66} 250 h132 l-16 -46 h-100 Z M${x - 60} 1100 h120 v-36 h-120 Z`} /></g>)}
    <Ground y={1085} />
    <Person x={interpolate(p.frame, [116, 140], [300, 385], held)} y={1105} h={610} who="duryodhana" pose="ask" />
    <Person x={interpolate(p.frame, [116, 140], [790, 700], held)} y={1105} h={610} who="karna" pose={p.frame > 116 ? "ask" : "stand"} flip /></>,
  // The secret, then the crown that passes from hand to hand
  (p) => {
    const vision = ramp(p.frame, 62, 76), f = p.frame;
    const x = interpolate(f, [136, 172, 184, 204, 240, 262], [215, 380, 380, 540, 540, 865], held), hop = Math.sin(Math.PI * ramp(f, 136, 172)) + Math.sin(Math.PI * ramp(f, 184, 204)) + Math.sin(Math.PI * ramp(f, 240, 262));
    return <><Sky {...p} moon={[540, 330, 135]} /><Ground y={1085} />
      <g opacity={1 - vision}><Person x={390} y={1105} h={620} who="karna" pose="ask" /><Person x={720} y={1105} h={620} who="krishna" /></g>
      <g opacity={vision}>
        <Person x={215} y={1105} h={560} who="yudhishthira" bare pose={f > 133 ? "refuse" : "stand"} flip={f > 133} />
        <Person x={540} y={1105} h={560} who="karna" bare pose={f > 236 ? "ask" : "stand"} />
        <Person x={865} y={1105} h={560} who="duryodhana" bare flip pose={f > 236 && f < 262 ? "ask" : "stand"} />
        <g transform={`translate(${x} ${580 - 70 * hop}) scale(5.6)`}><g filter="url(#glow)"><Crown fill={LIGHT} /></g></g>
      </g></>;
  },
  // Fit to rule; regret; the death he foresees
  (p) => {
    const doom = ramp(p.frame, 200, 220), king = ramp(p.frame, 30, 48) * (1 - ramp(p.frame, 192, 206)), t = ramp(p.frame, 239, 272);
    return <><Sun x={600} y={interpolate(p.frame, [200, 280], [470, 640], held)} r={210} frame={p.frame} red={0.75 * doom} /><Ground y={1085} />
      <Umbrella x={775} y={1040} h={700} o={king} />
      <g opacity={king}><path d="M560 1100 L585 1040 H835 L860 1100 Z" fill={SHADE} stroke={GOLD} strokeWidth={4} /><Person x={710} y={1042} h={520} who="yudhishthira" /></g>
      <Person x={270} y={1105} h={600} who="karna" bend={interpolate(p.frame, [106, 132, 200, 216], [0, 15, 15, 0], held)} />
      <Person x={850} y={1105} h={560} who="arjuna" pose="draw" flip draw={ramp(p.frame, 206, 236) * (p.frame < 239 ? 1 : 0)} o={doom} />
      {p.frame >= 239 ? <Arrow x={interpolate(t, [0, 1], [700, 390])} y={722} len={190} angle={180} trail={1 - t} /> : null}</>;
  },
  // His one request
  (p) => <><Sun x={760} y={560} r={200} frame={p.frame} /><Ground y={1085} />
    {[700, 780, 860, 940, 1020].map((x, i) => <g key={x} opacity={0.9}><line x1={x} y1={1075} x2={x} y2={800 + (i % 2) * 50} stroke={GOLD} strokeWidth={5} /><path d={`M${x} ${800 + (i % 2) * 50} l60 ${16 + Math.sin(p.frame / 7 + i) * 6} l-60 34 Z`} fill="#2c55b8" stroke={GOLD} strokeWidth={2} /></g>)}
    <Person x={215} y={1105} h={600} who="krishna" />
    <Person x={520} y={1105} h={640} who="karna" pose={p.frame > 98 ? "draw" : "ask"} flip={p.frame <= 98} draw={ramp(p.frame, 108, 140)} /></>,
  // The question: alone between two sides
  (p) => <><Sun x={540} y={600} r={240} frame={p.frame} /><Ground y={1085} />
    {FIVE.map((w, i) => <Person key={i} x={60 + i * 62} y={1080 + (i % 2) * 14} h={300} who={w} o={0.9} />)}
    {[770, 832, 956, 1018].map((x, i) => <Person key={x} x={x} y={1080 + (i % 2) * 14} h={300} who="prince" />)}<Person x={894} y={1094} h={330} who="duryodhana" flip />
    <Person x={540} y={1105} h={600} who="karna" /></>,
  // Teaser: an elephant, a lie, and Drona
  (p) => <><Sky {...p} moon={[640, 470, 235]} /><Ground y={1085} /><Elephant x={690} y={1080} s={4.4} /><Person x={250} y={1105} h={620} who="drona" bend={interpolate(p.frame, [62, 100], [0, 17], held)} /><g transform={`translate(${interpolate(p.frame, [62, 92], [395, 430], held)} ${interpolate(p.frame, [62, 92], [780, 1105], held)}) rotate(${interpolate(p.frame, [62, 92], [0, 82], held)})`}><Bow x={0} y={0} s={2} angle={0} /></g></>,
];
