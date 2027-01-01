// Episode 26 in the painted look. Kunti, Karna, the sun god and the five brothers are made from SB's own sheets by engine/wardrobe.py.
// Karna already knows (episode 4), so he is hurt here, not surprised. He gave his armour away in episode 25.
import { interpolate } from "remotion";
import { Beams, Fig, GOLD, INK, step, Svg } from "./painted-parts";
import { Close, cut, Host, King, Lamp, Pic, Rings, River, Sky, Spear, Sun, War } from "./painted-places";
import { held, type P, ramp } from "./parts";

const DAWN: [string, string] = ["#4a3040", "#f3c98d"], RED: [string, string] = ["#3a1a28", "#c8764a"];
const BLACK = "brightness(.12)";
const SONS: [string, number, number, number][] = [["yudhishthira2", 170, 700, 1232], ["bhima2", 350, 740, 1222], ["nakula2", 740, 690, 1222], ["sahadeva2", 910, 690, 1232], ["arjuna2", 545, 730, 1250]];
// The basket with the child in it: only cloth and a glow
const Basket: React.FC<{ x: number; y: number; s: number; f: number }> = ({ x, y, s, f }) => <g transform={`translate(${x} ${y + 7 * Math.sin(f / 9)}) rotate(${3 * Math.sin(f / 13)}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round"><circle cy={-60} r={270 + 10 * Math.sin(f / 7)} fill="url(#p-glow)" stroke="none" /><path d="M-104 -46 C-90 -96 -20 -106 10 -92 C40 -110 96 -90 104 -46 Z" fill="#fff3da" /><path d="M-62 -84 C-60 -110 -20 -116 -8 -92 C-10 -72 -50 -66 -62 -84 Z" fill="#c98d62" /><path d="M-50 -90 q8 5 14 0 M-30 -91 q8 5 13 0" fill="none" strokeWidth={3} /><path d="M-134 -50 H134 C130 14 80 40 0 40 C-80 40 -130 14 -134 -50 Z" fill="#b9813f" /><path d="M-128 -24 H128 M-116 2 H116 M-90 24 H90 M-90 -50 L-70 34 M-40 -50 L-30 40 M10 -50 V40 M60 -50 L50 38 M100 -50 L80 28" strokeWidth={3} opacity={0.6} fill="none" /><path d="M-140 -50 H140" stroke={GOLD} strokeWidth={13} strokeLinecap="round" /><path d="M-220 48 q30 -12 60 0 M150 50 q34 -12 66 0 M-60 58 q40 -12 80 0" fill="none" stroke="#fff6e0" strokeWidth={5} /></g>;

export const kuntiAndKarna: ((p: P) => React.ReactNode)[] = [
  // Two faces: hers, then his
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<River frame={t} sun={[830, 850]} />}><Close who="kunti" pose="face3" t={t} n={n} h={980} y={1660} by={1520} bank={DAWN} /></Pic>],
    [56, (t, n) => <Pic back={<><River frame={t} sun={[540, 850]} hour="eve" /></>}><Close who="karna2" pose="face4" t={t} n={n} h={1000} y={1680} by={1540} bank={RED} /></Pic>],
  ),
  // The mother of the Pandavas, and the enemy she fears
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<River frame={t} />}><Fig who="kunti" pose="front" x={540} y={1256} h={interpolate(t, [0, n], [780, 800], held)} shadow /></Pic>],
    [39, (t, n) => <Pic back={<><Sky fill="p-dawn" /><Beams x={540} y={800} frame={t} o={0.5} /><path d="M-60 1180 C260 1150 760 1200 1140 1160 V1980 H-60 Z" fill="url(#p-earth)" stroke={INK} strokeWidth={5} /></>}>{SONS.map(([w, x, h, y], i) => <Fig key={w} who={w} pose="front" x={x} y={y} h={h} o={ramp(t, 3 + i * 4, 11 + i * 4)} />)}<Fig who="kunti" pose="front" x={545} y={1290} h={640} shadow /></Pic>],
    [108, (t, n) => <Pic back={<><Sky fill="h-war" /><circle cx={540} cy={800} r={310} fill="#ffb35a" stroke={INK} strokeWidth={5} /><War frame={t} move={t} /></>}><Fig who="karna2" pose="front" x={540} y={1262} h={interpolate(t, [0, n], [840, 920], held)} tone="brightness(.72) saturate(1.1)" shadow /></Pic>],
  ),
  // Before she was married
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<River frame={t} sun={null} />}><Fig who="youngkunti" pose="turn" x={interpolate(t, [0, n], [530, 545], held)} y={1256} h={780} shadow /></Pic>],
    [49, (t, n) => <Pic back={<><River frame={t} sun={null} /><Beams x={760} y={760} frame={t * 1.6} o={0.8} /><circle cx={760} cy={800} r={560} fill="url(#p-glow)" /></>}><Fig who="surya" pose="turn" flip x={760} y={1230} h={820} tone="drop-shadow(0 0 30px #ffd46a)" /><Fig who="youngkunti" pose="side" x={300} y={1256} h={740} shadow /></Pic>],
    [115, (t, n) => <Pic back={<River frame={t} sun={[760, 840]} hour="eve" bank={false} />} front={<Basket x={interpolate(t, [0, n], [520, 640], held)} y={1130} s={1.15} f={t} />}><Fig who="youngkunti" pose="back" x={170} y={1330} h={720} /></Pic>],
  ),
  // Before the war she tells him
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="h-war" /><circle cx={540} cy={820} r={170} fill="#ffcf8a" stroke={INK} strokeWidth={4} /><path d="M-60 1060 C260 1040 760 1080 1140 1050 V1980 H-60 Z" fill="#4a2430" stroke={INK} strokeWidth={5} /><Host x={interpolate(t, [0, n], [170, 210], held)} y={1230} n={5} rows={4} gap={92} s={1.1} frame={t} c="#3a4a86" /><Host x={interpolate(t, [0, n], [910, 870], held)} y={1230} n={5} rows={4} gap={92} s={1.1} frame={t} c="#8a3a34" flip /></>} />],
    [65, (t, n) => <Pic back={<River frame={t} />}><Fig who="karna2" pose="side" flip x={760} y={1256} h={830} shadow /><Fig who="kunti" pose="side" x={interpolate(t, [0, n], [280, 310], held)} y={1256} h={740} shadow /></Pic>],
    [96, (t, n) => <Pic back={<><River frame={t} /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-glow)" opacity={0.6} /></>}>{SONS.map(([w, x, h, y], i) => <Fig key={w} who={w} pose="front" x={x} y={y - 20} h={h} o={0.95 * ramp(t, i * 5, 10 + i * 5)} tone="drop-shadow(0 0 16px #ffe9a8) brightness(1.08)" />)}<Fig who="karna2" pose="back" x={540} y={1400} h={860} /></Pic>],
    [156, (t, n) => <Pic back={<River frame={t} />}><Close who="kunti" pose="face3" t={t} n={n} bank={DAWN} /></Pic>],
  ),
  // The sun speaks
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><River frame={t} sun={null} /><Sun x={540} y={690} r={interpolate(t, [0, n], [190, 230], held)} frame={t} /><Rings x={540} y={690} frame={t * 1.2} r={620} /></>}><Fig who="kunti" pose="back" x={250} y={1380} h={700} /><Fig who="karna2" pose="back" x={820} y={1400} h={800} /></Pic>],
    [56, (t, n) => <Pic back={<><Sky fill="p-dawn" /><Beams x={540} y={800} frame={t * 1.4} o={0.9} /><circle cx={540} cy={820} r={420} fill="url(#p-sun)" stroke={INK} strokeWidth={5} /></>}><Close who="surya" pose="face1" t={t} n={n} h={880} bank={["#5b3320", "#ffdf95"]} /></Pic>],
    [116, (t, n) => <Pic back={<River frame={t} sun={[230, 640]} />}><Close who="karna2" pose="face3" t={t} n={n} x={570} bank={DAWN} tone="brightness(1.06)" /></Pic>],
  ),
  // You left me at birth
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<River frame={t} hour="eve" />} front={<Basket x={540} y={1110} s={0.5} f={t} />}><Fig who="kunti" pose="side" x={240} y={1256} h={740} shadow /><Fig who="karna2" pose="back" x={interpolate(t, [0, n], [780, 800], held)} y={1262} h={830} shadow /></Pic>],
    [76, (t, n) => <Pic back={<River frame={t} hour="eve" sun={[540, 760]} />}><Close who="karna2" pose="face2" t={t} n={n} shake={3} bank={RED} /></Pic>],
  ),
  // The family that honoured him
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="q-wall" /><Beams x={620} y={760} frame={t} o={0.25} /><King x={700} y={1010} s={0.62} lit={1} frame={t} plain /><path d="M-60 1220 H1140 V1980 H-60 Z" fill="url(#q-floor)" stroke={INK} strokeWidth={5} /></>}><Fig who="karna2" pose="turn" x={270} y={1262} h={820} shadow tone={`drop-shadow(0 0 ${22 * ramp(t, 10, 30)}px #ffd46a)`} /></Pic>],
    [76, (t, n) => <Pic back={<><Sky fill="h-war" /><circle cx={540} cy={800} r={420} fill="url(#p-glow)" opacity={0.6} /><path d="M-60 1040 C260 1020 760 1060 1140 1030 V1980 H-60 Z" fill="#4a2430" stroke={INK} strokeWidth={5} /><Host x={540} y={1240} n={9} rows={5} gap={112} s={1.1} frame={t} c="#8a3a34" /></>} />],
    [118, (t, n) => <Pic back={<><Sky fill="h-war" /><War frame={t} move={t} /></>}><Close who="karna2" pose="face4" t={t} n={n} bank={RED} /></Pic>],
  ),
  // The promise
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<River frame={t} hour="eve" />}><Fig who="kunti" pose="side" x={290} y={1256} h={740} shadow /><Fig who="karna2" pose="turn" flip x={interpolate(t, [0, 14], [820, 760], held)} y={1256} h={830} shadow /></Pic>],
    [54, (t, n) => <Pic back={<><Sky fill="q-night" /><circle cx={540} cy={900} r={700} fill="url(#h-calm)" opacity={0.5} /><path d="M-60 1190 C260 1160 760 1210 1140 1176 V1980 H-60 Z" fill="#1b2350" stroke={INK} strokeWidth={5} /></>}>{SONS.map(([w, x, h, y], i) => <Fig key={w} who={w} pose="front" x={x} y={y} h={h} tone={w === "arjuna2" ? BLACK : `brightness(${0.4 + 0.65 * ramp(t, 4 + i * 6, 12 + i * 6)}) drop-shadow(0 0 ${18 * ramp(t, 4 + i * 6, 12 + i * 6)}px #ffd98a)`} />)}</Pic>],
    [120, (t, n) => <Pic back={<><Sky fill="h-war" /><circle cx={540} cy={820} r={620} fill="url(#q-red)" /></>}><Close who="arjuna2" pose="face4" t={t} n={n} bank={RED} /></Pic>],
  ),
  // Five sons, whoever falls
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="h-war" /><circle cx={540} cy={820} r={260 + t} fill="#ffc56b" stroke={INK} strokeWidth={5} /><War frame={t} move={60} /></>}><Fig who="karna2" pose="side" x={interpolate(t, [0, n], [210, 270], held)} y={1256} h={830} shadow /><Fig who="arjuna2" pose="side" flip x={interpolate(t, [0, n], [870, 810], held)} y={1256} h={820} shadow /></Pic>],
    [76, (t) => <Pic back={<><Sky fill="q-night" /><rect x={-60} y={1130} width={1200} height={900} fill="url(#q-trunk)" stroke={INK} strokeWidth={6} />{[0, 1, 2, 3, 4, 5].map((i) => <Lamp key={i} x={130 + i * 164} y={1110} s={0.98} lit={i === 2 ? 1 - ramp(t, 18, 26) : 1} frame={t + i * 5} />)}</>}><Fig who="kunti" pose="face3" x={540} y={1010} h={560} tone="brightness(.75)" /><Svg><path d="M-60 1006 H1140 V1010 H-60 Z" fill="none" /></Svg></Pic>],
  ),
  // What do you owe her?
  ({ frame: f }) => <Pic back={<River frame={f} hour="eve" sun={[540, 800]} />} front={<Basket x={interpolate(f, [0, 106], [520, 570], held)} y={1130} s={0.62} f={f} />}><Fig who="kunti" pose="back" x={interpolate(f, [0, 106], [250, 215], held)} y={1262 + step(f, 0).dy * 0.6} h={interpolate(f, [0, 106], [720, 690], held)} shadow /><Fig who="karna2" pose="front" x={840} y={1262} h={830} shadow /></Pic>,
  // Teaser: one spear
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="q-night" /><Beams x={700} y={760} frame={t * 1.4} o={0.35} /><path d="M-60 1190 C260 1160 760 1210 1140 1176 V1980 H-60 Z" fill="#1b2350" stroke={INK} strokeWidth={5} /></>} front={<Spear x={730} y={900} s={interpolate(t, [0, n], [0.95, 1.05], held)} frame={t} />}><Fig who="karna2" pose="turn" x={330} y={1256} h={820} shadow /></Pic>],
    [96, (t, n) => <Pic back={<><Sky fill="h-war" /><circle cx={760} cy={800} r={270} fill="#ffc56b" stroke={INK} strokeWidth={5} /><path d="M-60 1190 C260 1160 760 1210 1140 1176 V1980 H-60 Z" fill="#3a1d28" stroke={INK} strokeWidth={5} /></>} front={<Spear x={interpolate(t, [0, n], [160, 240], held)} y={820} s={0.8} turn={90} frame={t} />}><Fig who="arjuna2" pose="front" x={760} y={1256} h={800} tone={BLACK} /></Pic>],
  ),
];
