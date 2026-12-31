// Episode 25 in the painted look. Karna, the sun god and the old Brahmin are made from SB's own sheets by engine/wardrobe.py.
// The armour comes away in light: no wound. The sun god is not called his father here.
import { interpolate } from "remotion";
import { Beams, Cam, Cloud, Fig, GOLD, INK, step, Svg } from "./painted-parts";
import { Armour, Close, Coins, Cow, cut, Hall, Host, Petals, Pic, Rings, Sky, Spear, Stuck, Sun, Turf } from "./painted-places";
import { held, type P, ramp } from "./parts";

const EVE: [string, string] = ["#33243a", "#d9945a"], NIGHT: [string, string] = ["#141c40", "#54659c"];
const BLACK = "brightness(.12)", GLOW = "drop-shadow(0 0 26px #ffdf8a)";
// Arrows that break on the armour
const Volley: React.FC<{ t: number }> = ({ t }) => <g>{Array.from({ length: 12 }, (_, i) => { const k = i % 2 ? 1 : -1, u = ((t * 0.05 + i * 0.17) % 1), hit = u > 0.55, x = 540 + k * (hit ? 130 + (u - 0.55) * 500 : interpolate(u, [0, 0.55], [700, 130])), y = 660 + (i % 6) * 62 + (hit ? (u - 0.55) * 700 : 0); return <g key={i} transform={`translate(${x} ${y}) rotate(${hit ? k * 90 + (u - 0.55) * 700 * k : k * 90})`} opacity={hit ? 1 - (u - 0.55) * 2 : 1} stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d={`M-4 0 V${hit ? -70 : -150} H4 V0 Z`} fill="#8a5a32" /><path d={hit ? "M-16 0 L0 24 L16 0 Z" : "M0 30 L18 -8 H-18 Z"} fill="#e9e2cf" /></g>; })}</g>;
const Bier: React.FC<{ f: number }> = ({ f }) => <g stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M130 1120 H950 V1190 H130 Z M170 1190 V1260 H220 V1190 Z M860 1190 V1260 H910 V1190 Z" fill="url(#q-trunk)" /><g filter="url(#h-form)"><path d="M150 1124 C150 1010 210 960 290 966 C340 900 420 910 440 978 C560 950 740 1000 820 1010 C850 960 900 980 906 1040 C930 1060 936 1100 932 1124 Z" fill="#f4ecdc" /></g><path d="M300 1010 C420 1060 640 1050 820 1070 M210 1070 C380 1100 640 1090 880 1104" fill="none" strokeWidth={3} opacity={0.5} />{[[330, 1000], [450, 1012], [570, 1010], [690, 1024], [800, 1040]].map(([x, y], j) => <g key={j}>{Array.from({ length: 7 }, (_, i) => <circle key={i} cx={x - 45 + i * 15} cy={y + 42 * Math.sin((i / 6) * Math.PI)} r={14} fill={(i + j) % 2 ? "#f6b73c" : "#e8622c"} strokeWidth={3} opacity={ramp(f, j * 5, 8 + j * 5)} />)}</g>)}</g>;

export const karnasArmour: ((p: P) => React.ReactNode)[] = [
  // The armour, and what is waiting for it to come off
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="p-dawn" /><Beams x={540} y={1000} frame={t * 2.2} o={0.9} /><circle cx={540} cy={1040} r={640} fill="url(#p-glow)" /></>}><Fig who="karna" pose="front" x={540} y={1640} h={interpolate(t, [0, n], [900, 960], held)} tone={GLOW} /></Pic>],
    [52, (t, n) => <Pic back={<><Sky fill="h-dark" /><circle cx={540} cy={1000} r={760} fill="url(#q-red)" opacity={0.5} />{[[110, 1400], [960, 1420], [300, 1330], [800, 1340]].map(([x, y], i) => <Stuck key={i} x={x} y={y} h={230} a={i % 2 ? 12 : -12} />)}</>} front={<Armour x={540} y={interpolate(t, [0, n], [1090, 850], held)} s={interpolate(t, [0, n], [0.62, 0.82], held)} frame={t} />}><Fig who="karna2" pose="front" x={540} y={1640} h={940} tone="brightness(.5) saturate(.7)" /></Pic>],
  ),
  // The dream; the armour and earrings; nothing gets through
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Hall frame={t} hour="night" /><circle cx={330} cy={640} r={620} fill="url(#p-glow)" opacity={ramp(t, 4, 24)} /></>} front={<g stroke={INK} strokeWidth={6} strokeLinejoin="round"><path d="M90 1210 H1010 V1262 H90 Z" fill="url(#q-trunk)" /><path d="M96 1168 C300 1146 800 1146 1004 1168 V1216 H96 Z" fill="#7a2a4a" /><path d="M96 1196 C300 1176 800 1176 1004 1196" fill="none" stroke={GOLD} strokeWidth={9} /></g>}><Fig who="surya" pose="turn" x={300} y={interpolate(t, [0, n], [1010, 990], held)} h={600} o={ramp(t, 6, 26)} tone="drop-shadow(0 0 34px #ffd46a)" /><Fig who="rest" pose="side" x={960} y={1132} h={680} tilt={-87} /></Pic>],
    [68, (t, n) => <Pic back={<><Sky fill="p-dawn" /><Beams x={540} y={900} frame={t * 1.5} o={0.7} /></>}><Close who="karna" pose="face1" t={t} n={n} bank={EVE} tone={GLOW} /></Pic>],
    [121, (t, n) => <Pic back={<><Sky fill="h-dark" /><Beams x={540} y={820} frame={t * 2} o={0.5} /><Armour x={540} y={830} s={interpolate(t, [0, n], [1.5, 1.7], held)} frame={t} /></>} />],
    [165, (t, n) => <Pic back={<><Sky fill="h-war" /><circle cx={540} cy={820} r={600} fill="url(#p-glow)" opacity={0.7} /><path d="M-60 1180 C260 1150 760 1200 1140 1160 V1980 H-60 Z" fill="#3a1d28" stroke={INK} strokeWidth={5} /></>} front={<Volley t={t} />}><Fig who="karna" pose="front" x={540} y={1256} h={interpolate(t, [0, n], [820, 860], held)} tone={GLOW} /></Pic>],
  ),
  // He never refuses a Brahmin; so Indra will come as one
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Hall frame={t} hour="day" /></>} front={<Coins x={560} y={1240} s={0.42} frame={t} n={30} />}><Fig who="karna" pose="turn" x={300} y={1256} h={820} shadow /><Fig who="brahmin" pose="side" flip x={interpolate(t, [0, 24], [900, 800], held)} y={1256} h={740} tilt={-3} shadow /></Pic>],
    [67, (t, n) => <Pic back={<><Sky fill="p-dusk" /><Beams x={540} y={700} frame={t} o={0.35} /><Cloud x={160} y={620} s={1.1} /><Cloud x={930} y={520} s={0.9} /></>}><Close who="indra" pose="face4" t={t} n={n} bank={EVE} h={960} /></Pic>],
    [160, (t) => { const u = ramp(t, 10, 36); return <Pic back={<><Hall frame={t} hour="day" /><circle cx={540} cy={820} r={interpolate(u, [0, 0.5, 1], [200, 620, 260])} fill="url(#p-glow)" opacity={1 - Math.abs(u - 0.5)} /></>}><Fig who="indra" pose="front" x={540} y={1256} h={860} o={1 - u} /><Fig who="brahmin" pose="front" x={540} y={1256} h={740} o={u} shadow /></Pic>; }],
  ),
  // I want fame
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="p-dawn" /><Sun x={820} y={620} r={110} frame={t} /></>}><Close who="karna" pose="face1" t={t} n={n} x={500} bank={EVE} /></Pic>],
    [73, (t, n) => <Pic back={<><Sky fill="p-dawn" /><Beams x={540} y={700} frame={t * 1.6} o={0.8} /><Turf hour="eve" y={1080} path={false} /><Host x={540} y={1160} n={11} rows={4} gap={104} frame={t * 1.6} c="#7a3350" /></>}><Fig who="karna" pose="back" x={540} y={1440} h={interpolate(t, [0, n], [900, 940], held)} /><Petals frame={t} n={34} /></Pic>],
  ),
  // Flowers on a corpse
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="p-dawn" /><Beams x={540} y={800} frame={t} o={0.8} /><circle cx={540} cy={860} r={560} fill="url(#p-glow)" /></>}><Close who="surya" pose="face3" t={t} n={n} bank={["#5b3320", "#ffdf95"]} /></Pic>],
    [83, (t, n) => <Pic back={<><Sky fill="q-eve" /><circle cx={540} cy={820} r={150} fill="#ffcf8a" stroke={INK} strokeWidth={4} /><Turf hour="eve" /><g transform={`translate(540 1200) scale(${interpolate(t, [0, n], [1, 1.06], held)}) translate(-540 -1200)`}><Bier f={t} /></g></>}><Petals frame={t} n={26} /></Pic>],
  ),
  // The stranger wants none of it
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Hall frame={t} hour="day" />}><Fig who="brahmin" pose="side" flip x={interpolate(t, [0, n], [1000, 800], held)} y={1256 + step(t, 0).dy} h={760} tilt={step(t, 0).tilt} shadow /><Fig who="karna" pose="turn" x={270} y={1256} h={820} shadow /></Pic>],
    [42, (t, n) => <Pic back={<><Sky fill="q-day" /><circle cx={540} cy={800} r={620} fill="url(#p-glow)" /><Turf y={1050} path={false} />{[0, 1, 2, 3].map((i) => <Cow key={i} x={780 + (i % 2) * 180 + (1 - ramp(t, 24, 44)) * 600} y={1090 + 46 * Math.floor(i / 2)} s={0.62} frame={t} />)}<g opacity={ramp(t, 60, 74)} transform="translate(540 560)" stroke={INK} strokeWidth={6} strokeLinejoin="round"><circle r={330} fill="url(#p-glow)" stroke="none" /><path d="M-150 60 C-70 30 70 30 150 60 L176 -90 L98 -34 L62 -146 L0 -56 L-62 -146 L-98 -34 L-176 -90 Z" fill="url(#p-gold)" /><path d="M-150 40 C-70 10 70 10 150 40" fill="none" stroke="#c8372f" strokeWidth={13} strokeDasharray="1 28" strokeLinecap="round" /></g></>} front={<Coins x={250} y={1230} s={0.95 * ramp(t, 0, 14) + 0.01} frame={t} />}><Fig who="karna" pose="front" x={540} y={1256} h={interpolate(t, [0, n], [700, 730], held)} shadow /></Pic>],
    [143, (t, n) => <Pic back={<Hall frame={t} hour="day" />}><Close who="brahmin" pose="face4" t={t} n={n} bank={EVE} x={540 + 16 * Math.sin(t / 3) * (1 - ramp(t, 18, 26))} /></Pic>],
    [179, (t) => <Pic back={<><Hall frame={t} hour="eve" /><circle cx={540} cy={700} r={560} fill="url(#p-glow)" opacity={0.6 + 0.35 * Math.sin(t / 4)} /></>} front={<g opacity={0.9}><Rings x={528} y={640} frame={t * 1.4} r={420} /></g>}><Fig who="karna" pose="front" x={540} y={1300} h={980} tone={GLOW} /></Pic>],
  ),
  // I knew who you were
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Hall frame={t} hour="eve" />}><Close who="karna" pose="face1" t={t} n={n} bank={EVE} /></Pic>],
    [87, (t, n) => <Pic back={<><Hall frame={t} hour="eve" /><circle cx={770} cy={760} r={520} fill="url(#p-glow)" opacity={ramp(t, 0, 20)} /></>}><Fig who="indra" pose="turn" flip x={780} y={1250} h={960} o={0.55 * ramp(t, 4, 30)} tone={GLOW} /><Fig who="brahmin" pose="side" flip x={770} y={1256} h={740} o={1 - 0.35 * ramp(t, 10, 40)} shadow /><Fig who="karna" pose="side" x={interpolate(t, [0, n], [260, 280], held)} y={1256} h={820} shadow /></Pic>],
  ),
  // One spear, one enemy
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="q-night" /><Beams x={540} y={760} frame={t * 1.4} o={0.4} /><path d="M-60 1190 C240 1160 760 1210 1140 1176 V1980 H-60 Z" fill="#1b2350" stroke={INK} strokeWidth={5} /></>} front={<Spear x={540} y={920} s={interpolate(t, [0, n], [0.95, 1.05], held)} frame={t} />}><Fig who="indra" pose="turn" flip x={840} y={1256} h={840} tone={GLOW} shadow /><Fig who="karna" pose="side" x={230} y={1256} h={820} shadow /></Pic>],
    [100, (t, n) => <Pic back={<><Sky fill="h-war" /><path d="M-60 1150 C260 1120 760 1170 1140 1130 V1980 H-60 Z" fill="#3a1d28" stroke={INK} strokeWidth={5} /><circle cx={540} cy={820} r={430} fill="url(#q-blue)" opacity={ramp(t, 16, 34)} /></>} front={<Spear x={interpolate(t, [10, 34], [-300, 260], held)} y={860} s={0.8} turn={90} frame={t} />}>{[["son1", 130], ["son2", 330], ["son3", 760], ["son1", 950]].map(([w, x], i) => <Fig key={i} who={String(w)} pose="front" x={Number(x)} y={1200} h={620} tone={BLACK} o={1 - 0.75 * ramp(t, 14, 34)} />)}<Fig who="son3" pose="front" x={620} y={1250} h={interpolate(t, [0, n], [740, 770], held)} tone={BLACK} /></Pic>],
  ),
  // He takes it off, smiling
  ({ frame: f, length }) => cut(f, length,
    [0, (t) => { const u = ramp(t, 12, 34); return <Pic back={<><Hall frame={t} hour="eve" /><circle cx={540} cy={720} r={300 + 420 * Math.sin(Math.PI * u)} fill="url(#p-glow)" /></>} front={<Armour x={540} y={interpolate(u, [0, 1], [690, 560])} s={interpolate(u, [0, 1], [0.6, 0.9])} o={ramp(t, 10, 22)} frame={t} />}><Fig who="karna" pose="front" x={550} y={1300} h={980} o={1 - u} tone={GLOW} /><Fig who="karna2" pose="front" x={550} y={1300} h={980} o={u} /></Pic>; }],
    [56, (t, n) => <Pic back={<Hall frame={t} hour="eve" />} front={<Armour x={interpolate(t, [0, n], [860, 900], held)} y={620} s={0.5} frame={t} />}><Close who="karna2" pose="face1" t={t} n={n} x={450} bank={EVE} /></Pic>],
  ),
  // Generosity, or pride?
  ({ frame: f }) => <Pic back={<><Sky fill="p-dawn" /><Beams x={820} y={620} frame={f} o={0.6} /><path d="M-60 1190 C240 1160 760 1210 1140 1176 V1980 H-60 Z" fill="url(#p-earth)" stroke={INK} strokeWidth={5} /></>} front={<><Armour x={800} y={600 - 8 * Math.sin(f / 9)} s={0.72} frame={f} /></>}><Fig who="karna2" pose="turn" x={330} y={1256} h={820} shadow /><Petals frame={f} n={34} /></Pic>,
  // Teaser: his enemies' mother
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="p-dawn" /><Sun x={560} y={760} r={110} frame={t} /><Turf hour="eve" y={1180} /></>}><Fig who="karna2" pose="back" x={320} y={1262} h={840} shadow /><Fig who="kunti" pose="side" flip x={interpolate(t, [0, 60], [980, 760], held)} y={1262 + (t < 60 ? step(t, 1).dy : 0)} h={740} shadow /></Pic>],
    [84, (t, n) => <Pic back={<><Sky fill="p-dawn" /><Sun x={860} y={620} r={110} frame={t} /></>}><Fig who="kunti" pose="face3" x={540} y={1330} h={interpolate(t, [0, n], [800, 850], held)} /><Svg><path d="M-60 1270 H1140 V1980 H-60 Z" fill={NIGHT[0]} stroke={INK} strokeWidth={5} /></Svg></Pic>],
  ),
];
