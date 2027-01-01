import { interpolate } from "remotion";
import { Arrow, Bow, Chariot, Elephant, GOLD, Ground, held, INK, LIGHT, type P, Person, ramp, Sky, Sun } from "./parts";

// The moon with a shadow sliding over it: 0 is clear, 1 is half covered.
const Shadowed: React.FC<{ p: P; x: number; y: number; r: number; by: number }> = ({ p, x, y, r, by }) => (
  <>
    <Sky {...p} moon={[x, y, r]} />
    <defs><clipPath id={`moon${p.index}`}><circle cx={x} cy={y} r={r + 2} /></clipPath></defs>
    <g clipPath={`url(#moon${p.index})`}><circle cx={x + r * (3.1 - 1.35 * by)} cy={y} r={r * 1.75} fill="#111c48" stroke={GOLD} strokeWidth={4} /></g>
  </>
);

const Shout: React.FC<{ x: number; y: number; frame: number; o: number; s?: number; flip?: boolean }> = ({ x, y, frame, o, s = 1, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill="none" stroke={LIGHT} strokeWidth={7} strokeLinecap="round" opacity={o}>
    {[0, 1, 2].map((i) => { const r = 40 + ((frame * 2.4 + i * 60) % 180); return <path key={i} d={`M${r * 0.8} ${-r * 0.6} A${r} ${r} 0 0 1 ${r * 0.8} ${r * 0.6}`} opacity={1 - (r - 40) / 185} />; })}
  </g>
);

const Mace: React.FC<{ x: number; y: number; angle: number }> = ({ x, y, angle }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`} stroke={GOLD} strokeWidth={3}><line x1={0} y1={30} x2={0} y2={-170} stroke={GOLD} strokeWidth={12} strokeLinecap="round" /><circle cx={0} cy={-205} r={46} fill="#6d5426" /><path d="M-44 -205 H44 M0 -250 V-160 M-32 -237 L32 -173 M32 -237 L-32 -173" strokeWidth={2} /></g>
);

const Banner: React.FC<{ x: number; y: number; h: number; angle: number }> = ({ x, y, h, angle }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`} stroke={GOLD} strokeWidth={3}><line x1={0} y1={0} x2={0} y2={-h} strokeWidth={6} /><path d={`M0 ${-h} L90 ${-h + 26} L0 ${-h + 58} Z`} fill="#2c55b8" /></g>
);

// Frame numbers follow the narration.
export const ashwatthamaIsDead: ((p: P) => React.ReactNode)[] = [
  // Hook: the truthful king, and the shadow of a lie
  (p) => <><Shadowed p={p} x={540} y={500} r={250} by={ramp(p.frame, 82, 146)} /><Ground y={1080} />
    {[95, 215, 865, 985].map((x, i) => <Banner key={x} x={x} y={1085} h={250 + (i % 2) * 50} angle={(i < 2 ? -1 : 1) * 17 * ramp(p.frame, 94 + i * 5, 122 + i * 5)} />)}
    <Person x={540} y={1105} h={680} who="yudhishthira" bend={interpolate(p.frame, [96, 140], [0, 7], held)} /></>,
  // Drona cannot be beaten; Krishna sees one way
  (p) => {
    const f = p.frame, b = ramp(f, 156, 170);
    return <><Sky {...p} moon={[560, 440, 215]} />
      <g opacity={1 - b}><Ground y={1085} />
        {[800, 890, 980, 1050].map((x, i) => <Person key={x} x={x} y={1100 + (i % 2) * 12} h={360} who="prince" flip bend={-75 * ramp(f, 44 + i * 20, 62 + i * 20)} o={1 - 0.75 * ramp(f, 52 + i * 20, 72 + i * 20)} />)}
        <g transform="translate(290 1100) scale(.78)"><Chariot x={0} y={0} frame={f} moving={false}><Person x={-20} y={-100} h={560} who="drona" pose="draw" draw={(f % 20) / 20} /></Chariot></g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => { const t = ramp(f, 18 + i * 20, 36 + i * 20); return t > 0 && t < 1 ? <Arrow key={i} x={470 + 640 * t} y={705 + 210 * t * t} len={170} angle={8 + 30 * t} trail={0.7} /> : null; })}
      </g>
      <g opacity={b}><Ground y={1085} /><Person x={525} y={610} h={345} who="ashwatthama" o={ramp(f, 212, 228) * (1 - 0.8 * ramp(f, 288, 302))} />
        <Person x={215} y={1105} h={620} who="krishna" pose="ask" /><Person x={640} y={1105} h={520} who="arjuna" flip /><Person x={790} y={1112} h={545} who="bhima" flip /><Person x={940} y={1105} h={530} who="yudhishthira" flip /></g></>;
  },
  // Arjuna will not; Bhima finds an elephant with the right name
  (p) => {
    const f = p.frame, b = ramp(f, 54, 66), down = ramp(f, 138, 166);
    return <><Sky {...p} moon={[540, 440, 205]} /><Ground y={1085} />
      <g opacity={1 - b}><Person x={250} y={1105} h={610} who="krishna" /><Person x={720} y={1105} h={610} who="arjuna" pose="refuse" flip /></g>
      <g opacity={b}><g transform={`rotate(${-7 * down} 700 1080) translate(0 ${46 * down})`}><Elephant x={700} y={1080} s={4.3} o={1 - 0.62 * down} /></g>
        <Mace x={345} y={760} angle={interpolate(f, [100, 126, 138, 160], [-20, -48, 58, 12], held)} /><Person x={235} y={1105} h={620} who="bhima" pose="ask" />
        <Shout x={270} y={560} frame={f} o={ramp(f, 186, 194)} s={1.5} /></g>
      <path d="M0 1132 H1080 V1920 H0 Z" fill={INK} opacity={b} /></>;
  },
  // Drona weakens, doubts, and asks the one man he trusts
  (p) => {
    const f = p.frame, ask = ramp(f, 168, 182);
    return <><Sky {...p} moon={[600, 450, 235]} /><Ground y={1085} />
      <Person x={600} y={650} h={390} who="ashwatthama" pose="draw" draw={ramp(f, 80, 112)} o={ramp(f, 48, 64) * (1 - ask)} />
      <Person x={interpolate(f, [168, 200], [380, 290], held)} y={1105} h={650} who="drona" pose={f > 176 ? "ask" : "stand"} bend={interpolate(f, [4, 34, 60, 100], [0, 19, 19, 0], held)} />
      <circle cx={800} cy={780} r={380} fill="url(#halo)" opacity={ramp(f, 214, 240)} /><Person x={800} y={1105} h={600} who="yudhishthira" flip o={ramp(f, 200, 222)} /></>;
  },
  // Krishna's counsel
  (p) => <><Shadowed p={p} x={540} y={470} r={225} by={0.45 * ramp(p.frame, 64, 132)} /><Ground y={1085} /><Person x={300} y={1105} h={640} who="krishna" pose="ask" /><Person x={765} y={1105} h={610} who="yudhishthira" flip bend={interpolate(p.frame, [64, 118], [0, 11], held)} /></>,
  // Loud, then almost silent
  (p) => {
    const f = p.frame;
    return <><Shadowed p={p} x={540} y={460} r={225} by={interpolate(f, [0, 74, 122, 190], [0.45, 0.45, 0.8, 1], held)} /><Ground y={1085} />
      <Elephant x={540} y={1070} s={2.3} o={0.42 * ramp(f, 184, 198)} />
      <Person x={230} y={1105} h={620} who="yudhishthira" pose={f > 74 && f < 130 ? "ask" : "stand"} bend={interpolate(f, [130, 152], [0, 9], held)} />
      <Shout x={275} y={565} frame={f} o={ramp(f, 80, 86) * (1 - ramp(f, 122, 130))} s={1.7} /><Shout x={300} y={575} frame={f} o={0.6 * ramp(f, 184, 190)} s={0.4} />
      <Person x={860} y={1105} h={640} who="drona" flip bend={interpolate(f, [104, 137], [0, 20], held)} /></>;
  },
  // The chariot that never touched the ground
  (p) => {
    const f = p.frame, fall = ramp(f, 150, 160) ** 2, gap = 78 * (1 - fall), hover = Math.sin(f / 9) * 7 * (1 - fall), dust = ramp(f, 159, 200);
    return <><Shadowed p={p} x={600} y={400} r={190} by={1} /><Ground y={1085} />
      <ellipse cx={500} cy={1100} rx={430} ry={34} fill="url(#halo)" opacity={1 - fall} /><g stroke={LIGHT} strokeWidth={4} strokeLinecap="round" opacity={0.75 * (1 - fall)}>{[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={200 + i * 130} y1={1092} x2={200 + i * 130} y2={1092 - 26 - 14 * Math.abs(Math.sin(f / 8 + i))} />)}</g>
      <Chariot x={350} y={1098 - gap + hover} frame={f} moving={false}><Person x={-20} y={-108} h={470} who="yudhishthira" bend={interpolate(f, [150, 175], [0, 9], held)} /></Chariot>
      <g fill="#8f86a0" opacity={0.6 * ramp(f, 158, 163) * (1 - dust)}>{[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={340 + (i - 3) * (50 + 60 * dust)} cy={1095 - 40 * dust * (1 + (i % 3) * 0.5)} r={16 + 26 * dust} />)}</g></>;
  },
  // He lays down his weapons; a second sun rises (MB-07-193-001h)
  (p) => {
    const f = p.frame, sit = ramp(f, 138, 165), rise = ramp(f, 236, 280);
    return <><Sky {...p} moon={[700, 400, 165]} /><Ground y={1085} />
      <g opacity={1 - 0.45 * rise}><Chariot x={350} y={1100} frame={f} moving={false}><circle cx={-20} cy={-400} r={330} fill="url(#halo)" stroke="none" opacity={ramp(f, 185, 215)} />{sit < 0.5 ? <Person x={-20} y={-108 + 60 * sit} h={510} who="drona" bend={interpolate(f, [6, 50, 110, 138], [6, 18, 18, 0], held)} /> : <Person x={-20} y={-150} h={510} who="drona" pose="kneel" />}</Chariot></g>
      <g transform={`translate(${interpolate(f, [80, 112], [415, 640], held)} ${interpolate(f, [80, 96, 112], [690, 720, 1112], held)}) rotate(${interpolate(f, [80, 112], [0, 84], held)})`} opacity={ramp(f, 0, 8)}><Bow x={0} y={0} s={1.7} angle={0} /></g>
      <g opacity={0.85 * ramp(f, 214, 232)}><Person x={95} y={1112} h={520} who="dhrishtadyumna" pose="refuse" /><line x1={198} y1={690} x2={225} y2={470} stroke={LIGHT} strokeWidth={9} strokeLinecap="round" /></g>
      <g opacity={ramp(f, 234, 244)}><circle cx={330 - 20 * rise} cy={690 - 330 * rise} r={150} fill="url(#halo)" /><circle cx={330 - 20 * rise} cy={690 - 330 * rise} r={30 + 40 * rise} fill="#fff3c9" filter="url(#glow)" /></g></>;
  },
  // The question
  (p) => <><Shadowed p={p} x={540} y={540} r={270} by={1} /><Ground y={1080} /><Person x={540} y={1105} h={620} who="yudhishthira" bend={7} /></>,
  // Teaser: the sinking wheel
  (p) => {
    const sink = ramp(p.frame, 26, 100);
    return <><Sun x={600} y={460} r={200} frame={p.frame} red={0.5} />
      <g transform={`rotate(${-7 * sink} 350 1090) translate(0 ${62 * sink})`}><Chariot x={330} y={1075} frame={p.frame} moving={false} /></g>
      <Ground y={1072} /><Person x={150} y={1125} h={560} who="karna" pose="kneel" bend={10 + Math.sin(p.frame / 6) * 4} o={ramp(p.frame, 50, 66)} /></>;
  },
];
