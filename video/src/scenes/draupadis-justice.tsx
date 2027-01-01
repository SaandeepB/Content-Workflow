// Episode 28 in the painted look. Everyone is made from SB's own sheets by engine/wardrobe.py.
// Her sons are not shown; the weapon aimed at the unborn child is left out.
import { interpolate } from "remotion";
import { Bank, Beams, Cam, Fig, INK, step, Svg, Vision } from "./painted-parts";
import { Bolt, Bowl, Camp, Close, cut, Dust, Front, Gem, Hall, Horse, Knees, Lamp, Pic, Rear, Sky, Stars, Tent, Turf, War, Woods } from "./painted-places";
import { held, type P, ramp } from "./parts";

const NIGHT: [string, string] = ["#141c40", "#54659c"], RED: [string, string] = ["#3a1a28", "#c8764a"], EVE: [string, string] = ["#33243a", "#d9945a"];
// Draupadi sitting on the ground, not eating
const Fast: React.FC<{ t: number; x?: number; y?: number; h?: number }> = ({ t, x = 540, y = 1230, h = 860 }) => <><div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: y - h * 0.1, overflow: "hidden" }}><Fig who="draupadi2" pose="front" x={x} y={y + h * 0.36 + 3 * Math.sin(t / 14)} h={h} /></div><Svg><Knees x={x - h * 0.02} y={y} s={h / 900} c="#7a5236" hem="#a83a52" /></Svg></>;
const Desert: React.FC<{ t: number; years?: number }> = ({ t, years = 0 }) => { const a = years * 0.09; return <><Sky fill={Math.sin(a) >= 0 ? "q-eve" : "q-night"} />{Math.sin(a) < 0 ? <Stars frame={t} /> : null}<circle cx={540 - 460 * Math.cos(a)} cy={980 - 560 * Math.abs(Math.sin(a))} r={90} fill={Math.sin(a) >= 0 ? "#ffcf8a" : "#f7f1da"} stroke={INK} strokeWidth={5} /><path d="M-60 1080 C140 980 300 1010 460 1070 C640 990 860 960 1140 1080 V1980 H-60 Z" fill="#b5744c" stroke={INK} strokeWidth={5} /><path d="M-60 1190 C200 1130 460 1200 700 1170 C880 1150 1000 1180 1140 1160 V1980 H-60 Z" fill="url(#p-earth)" stroke={INK} strokeWidth={5} /></>; };

export const draupadisJustice: ((p: P) => React.ReactNode)[] = [
  // She will not eat
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="q-night" /><circle cx={540} cy={1050} r={760} fill="url(#h-calm)" opacity={0.45 + 0.1 * Math.sin(t / 5)} /></>}><Close who="draupadi2" pose="face4" t={t} n={n} h={960} y={1680} by={1540} bank={NIGHT} /></Pic>],
    [54, (t, n) => <Pic back={<><g transform="translate(0 280)"><Camp frame={t} torches={false} moon={[850, 330, 70]} /></g><rect x={-60} y={-60} width={1200} height={600} fill="#080d28" opacity={0.6} /></>} front={<><Bowl x={interpolate(t, [0, n], [560, 540], held)} y={1610} s={1.1} /><Lamp x={880} y={1560} s={0.9} frame={t} /></>}><Fast t={t} y={1500} h={880} /></Pic>],
  ),
  // The killer
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Camp frame={t} />}><Fig who="ashwatthama" pose="front" x={540} y={1262} h={interpolate(t, [0, n], [840, 880], held)} shadow /></Pic>],
    [55, (t) => <Pic back={<><Camp frame={t} torches={false} /><circle cx={540} cy={900} r={760} fill="url(#q-red)" opacity={0.6} /></>}><Close who="ashwatthama" pose="face2" t={t} n={40} bank={RED} /></Pic>],
    [92, (t) => <Pic back={<><Camp frame={t} torches={false} /><rect x={-60} y={-60} width={1200} height={2040} fill="#9c1c20" opacity={0.42} /></>} front={<g><Tent x={250} y={1270} s={0.9} c="#7a2430" lit={0} /><Tent x={860} y={1280} s={0.96} c="#6a1f2c" lit={0} /></g>}><Fig who="ashwatthama2" pose="back" x={interpolate(t, [0, 50], [540, 552], held)} y={1262} h={800} tone="brightness(.12)" /></Pic>],
  ),
  // The far forest; the king
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Woods frame={t} hour="night" move={120} glow={[540, 800]} />}><Fig who="ashwatthama" pose="back" x={interpolate(t, [0, n], [500, 560], held)} y={1230 + step(t, 0).dy} h={interpolate(t, [0, n], [640, 520], held)} tilt={step(t, 0).tilt} tone="brightness(.8)" /></Pic>],
    [74, (t, n) => <Pic back={<Camp frame={t} />}><Close who="yudhishthira2" pose="face3" t={t} n={n} bank={NIGHT} /></Pic>],
  ),
  // The jewel; the order
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="q-night" /><circle cx={540} cy={760} r={700} fill="url(#q-blue)" opacity={0.35} /></>}><Fig who="ashwatthama" pose="face4" x={540} y={1690} h={interpolate(t, [0, n], [1180, 1260], held)} /><Bank y={1500} frame={t} fill={NIGHT[0]} edge={NIGHT[1]} /></Pic>],
    [34, (t, n) => <Pic back={<><Sky fill="q-night" /><Beams x={540} y={800} frame={t * 1.6} o={0.3} /><Gem x={540} y={800} s={interpolate(t, [0, n], [1.4, 1.7], held)} frame={t} /></>} />],
    [89, (t, n) => <Pic back={<><Camp frame={t} /><circle cx={540} cy={900} r={760} fill="url(#q-red)" opacity={0.5} /></>}><Close who="draupadi2" pose="face2" t={t} n={n} shake={3} bank={RED} /></Pic>],
  ),
  // Bhima drives out
  ({ frame: f, length }) => cut(f, length,
    [0, (t) => <Pic back={<><Woods frame={t} hour="eve" move={t * 14} glow={[860, 820]} /><Horse x={850} y={1236} s={1.02} run={t / 2.6} /><Horse x={950} y={1222} s={0.98} run={t / 2.6 + 1.1} c="#c98a5a" mane="#2a1c20" /><Rear x={350} y={1250} s={1.02} c="#d9772e" /></>} front={<><Front x={350} y={1250} s={1.02} roll={t / 4} c="#2c6a6a" /><Dust x={180} y={1262} frame={t * 1.6} s={1.2} /></>}><Fig who="bhima2" pose="side" x={370} y={1140 + 4 * Math.sin(t / 2)} h={700} tilt={4} /></Pic>],
    [58, (t, n) => <Pic back={<><Sky fill="h-war" /><g stroke="#ffd9a0" strokeWidth={8} strokeLinecap="round" opacity={0.6}>{Array.from({ length: 14 }, (_, i) => <path key={i} d={`M${((i * 173 - t * 46) % 1500 + 1500) % 1500 - 200} ${340 + i * 66} h${150 + 40 * (i % 3)}`} />)}</g></>}><Close who="bhima2" pose="face2" t={t} n={n} shake={4} bank={RED} /></Pic>],
  ),
  // The jewel comes back, without a death
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Camp frame={t} moon={[540, 470, 70]} />} front={<Gem x={interpolate(t, [0, 26], [430, 520], held)} y={860} s={0.42} frame={t} />}><Fig who="bhima2" pose="turn" x={260} y={1262} h={800} shadow /><Fig who="draupadi2" pose="side" flip x={interpolate(t, [0, n], [810, 795], held)} y={1256} h={720} shadow /></Pic>],
    [71, (t) => <Pic back={<><Woods frame={t} hour="night" glow={null} /><circle cx={540} cy={800} r={420 + 60 * Math.sin(t)} fill="url(#q-red)" opacity={0.7} /><Bolt x={560} y={520} s={0.7} o={t % 18 < 6 ? 1 : 0} /></>}><Fig who="ashwatthama" pose="side" flip x={interpolate(t, [6, 16], [760, 850], held)} y={1256} h={780} tilt={16 * ramp(t, 8, 20)} shadow /><Fig who="bhima2" pose="side" x={interpolate(t, [0, 8], [120, 370], held)} y={1262} h={840} tilt={interpolate(t, [0, 8, 24], [-6, 12, 5], held)} shadow /></Pic>],
    [132, (t, n) => <Pic back={<Woods frame={t} hour="eve" open glow={[540, 860]} />}><Fig who="ashwatthama2" pose="back" x={interpolate(t, [0, n], [600, 660], held)} y={1230 + step(t, 0).dy} h={interpolate(t, [0, n], [680, 620], held)} tilt={step(t, 0).tilt} shadow /><Fig who="bhima2" pose="back" x={190} y={1400} h={900} /></Pic>],
  ),
  // Whose son he is
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Woods frame={t} hour="eve" open glow={[540, 860]} />}><Close who="ashwatthama2" pose="face3" t={t} n={n} bank={EVE} /></Pic>],
    [45, (t, n) => <Pic back={<Hall frame={t} hour="day" />}><Fig who="drona" pose="turn" flip x={interpolate(t, [0, n], [800, 790], held)} y={1250} h={800} shadow />{[["eldest", 110, 560], ["boy", 280, 540], ["youngest", 440, 500]].map(([w, x, h], i) => <Fig key={i} who={String(w)} pose="side" x={Number(x)} y={1262} h={Number(h)} shadow />)}</Pic>],
  ),
  // She only wanted the debt paid
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Camp frame={t} /></>} front={<Gem x={860} y={700} s={0.5} frame={t} />}><Close who="draupadi2" pose="face4" t={t} n={n} x={450} bank={NIGHT} /></Pic>],
    [71, (t, n) => <Pic back={<Camp frame={t} />} front={<Gem x={540} y={830} s={0.44} frame={t} />}><Fig who="draupadi2" pose="front" x={540} y={1256} h={interpolate(t, [0, n], [780, 800], held)} shadow /></Pic>],
    [140, (t) => <Pic back={<><Sky fill="q-night" /><circle cx={540} cy={800} r={700} fill="url(#h-calm)" opacity={0.4} /></>}><Vision x={740} y={620} r={230} o={ramp(t, 0, 10)}><Svg><Sky fill="p-dawn" /></Svg><Fig who="drona" pose="face1" x={740} y={870} h={500} /></Vision><Fig who="draupadi2" pose="face1" x={360} y={1420} h={720} /><Svg><path d="M-60 1310 H1140 V1980 H-60 Z" fill={NIGHT[0]} stroke={INK} strokeWidth={5} /></Svg></Pic>],
  ),
  // The king wears it; she eats
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="p-dawn" /><Beams x={540} y={640} frame={t * 1.4} o={0.7} /></>} front={<Gem x={540} y={interpolate(t, [0, 20], [420, 650], held)} s={0.24} frame={t} />}><Close who="yudhishthira2" pose="face1" t={t} n={n} bank={EVE} /></Pic>],
    [59, (t) => <Pic back={<><Sky fill="p-dawn" /><circle cx={540} cy={860} r={640} fill="url(#p-glow)" /><Turf hour="eve" y={1130} path={false} /></>} front={<><Bowl x={540} y={1190 - 30 * ramp(t, 6, 22)} s={0.8} /><Lamp x={900} y={1200} s={0.8} frame={t} /></>}><Fast t={t} y={1190} h={840} /></Pic>],
  ),
  // Krishna's curse on him
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="q-night" /><Beams x={540} y={860} frame={t * 1.4} o={0.3} /><Bolt x={860} y={520} s={0.8} o={t % 30 < 7 ? 1 : 0} /></>}><Close who="krishna" pose="face2" t={t} n={n} bank={NIGHT} /></Pic>],
    [72, (t, n) => <Pic back={<Desert t={t} years={8} />}><Fig who="ashwatthama2" pose="side" x={interpolate(t, [0, n], [380, 470], held)} y={1256 + step(t, 0).dy} h={700} tilt={3 + step(t, 0).tilt} shadow /></Pic>],
    [122, (t, n) => <Pic back={<Desert t={t} years={t * 6} />}><Fig who="ashwatthama2" pose="side" x={interpolate(t, [0, n], [470, 640], held)} y={1250 + step(t, 0).dy} h={interpolate(t, [0, n], [700, 520], held)} tilt={5 + step(t, 0).tilt} tone="brightness(.5)" /></Pic>],
  ),
  // Mercy, or injustice?
  ({ frame: f }) => <Pic back={<><Desert t={f} years={17.45} /></>} front={<Gem x={540} y={760} s={0.55} frame={f} />}><Fig who="draupadi2" pose="turn" x={230} y={1256} h={760} shadow /><Fig who="ashwatthama2" pose="back" x={interpolate(f, [0, 98], [800, 830], held)} y={1236} h={660} shadow /></Pic>,
  // Teaser: another mother
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="h-war" /><circle cx={540} cy={820} r={260} fill="#ffc56b" stroke={INK} strokeWidth={5} /><War frame={t} move={t} /></>}><Fig who="gandhari" pose="front" x={540} y={1262} h={interpolate(t, [0, n], [780, 820], held)} shadow /></Pic>],
    [98, (t, n) => <Pic back={<><Sky fill="h-war" /><War frame={t} move={100} /></>}><Cam s={1} cx={540}><Fig who="gandhari" pose="side" x={interpolate(t, [0, n], [280, 310], held)} y={1262} h={780} shadow /><Fig who="krishna" pose="side" flip x={800} y={1262} h={820} shadow /></Cam></Pic>],
  ),
];
