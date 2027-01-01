// Episode 22 in the painted look. Lakshmana, Sita and Ravana in disguise are made from SB's own sheets by engine/wardrobe.py.
// No line is drawn on the ground: this book has none.
import { interpolate } from "remotion";
import { Beams, Cam, Fig, GOLD, INK, step, Svg } from "./painted-parts";
import { Close, cut, Deer, Drops, Hut, Pic, Rings, Woods } from "./painted-places";
import { held, type P, ramp } from "./parts";

const EVE: [string, string] = ["#33243a", "#d9945a"];
// The king of the giants as a shadow: ten heads and many arms
const Ten: React.FC<{ x: number; y: number; s: number; o: number; frame: number; eyes?: boolean }> = ({ x, y, s, o, frame: f, eyes = true }) => o <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><g fill="#160a1c" stroke="#160a1c" strokeLinejoin="round" strokeLinecap="round"><path d="M-150 0 C-170 -260 -190 -420 -130 -500 H130 C190 -420 170 -260 150 0 Z" />
    {[-1, 1].flatMap((d) => [0, 1, 2, 3, 4].map((i) => <path key={`${d}${i}`} d={`M${d * 110} ${-450 + i * 44} Q${d * (300 - i * 10)} ${-520 + i * 96 + 10 * Math.sin(f / 11 + i)} ${d * (390 - i * 16)} ${-690 + i * 130 + 16 * Math.sin(f / 13 + i * d)}`} fill="none" strokeWidth={40 - i * 3} />))}
    {[-4, 4, -3, 3, -2, 2, -1, 1, 0].map((i) => <g key={i} transform={`translate(${i * 78} ${-560 + Math.abs(i) * 14}) scale(${i ? 0.92 : 1.2})`}><path d="M-40 -10 C-44 -70 44 -70 40 -10 C38 36 16 62 0 62 C-16 62 -38 36 -40 -10 Z M-44 -34 L-54 -96 L-24 -66 L0 -128 L24 -66 L54 -96 L44 -34 Z" /></g>)}</g>
    {eyes ? <g fill="#ff6a3a">{[-4, -3, -2, -1, 0, 1, 2, 3, 4].flatMap((i) => [-1, 1].map((d) => <path key={`${i}${d}`} transform={`translate(${i * 78 + d * 15 * (i ? 0.92 : 1.2)} ${-566 + Math.abs(i) * 14})`} d={`M${-9} ${-d * 3} L9 ${d * 3} L0 8 Z`} />))}</g> : null}</g>
);
// The holy man's umbrella and water pot
const Shade: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d="M-6 0 V430 H6 V0 Z" fill="#7a4a2a" /><path d="M-220 24 C-190 -90 -70 -140 0 -150 C70 -140 190 -90 220 24 C150 0 110 4 74 20 C40 0 -40 0 -74 20 C-110 4 -150 0 -220 24 Z" fill="#c9a35a" /><path d="M0 -150 C-40 -100 -66 -40 -74 20 M0 -150 C40 -100 66 -40 74 20 M0 -150 V8" fill="none" strokeWidth={3} /><circle cy={-154} r={9} fill={GOLD} /></g>;
const Home: React.FC<{ frame: number; hour?: "day" | "eve"; x?: number }> = ({ frame, hour = "day", x = 830 }) => <><Woods frame={frame} hour={hour} open glow={[420, 860]} /><Hut x={x} y={1200} s={1.05} hour={hour} /></>;

export const lakshmanaLeavesSita: ((p: P) => React.ReactNode)[] = [
  // Two duties pull him two ways
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Woods frame={t} hour="eve" glow={[160, 820]} move={30 + t * 2.4} /><Rings x={60} y={840} frame={t + 20} r={760} c="#ffd9a0" /></>}><Close who="lakshmana" pose={t < 20 ? "face4" : "face3"} t={t + 5} n={n} x={540} h={1000} y={1680} shake={t > 18 && t < 26 ? 9 : 0} bank={EVE} by={1540} /></Pic>],
    [38, (t, n) => <Pic back={<><g transform="translate(0 170)"><Home frame={t} hour="eve" x={880} /></g><Rings x={-20} y={840} frame={t} r={620} c="#ffd9a0" /></>}><Cam s={interpolate(t, [0, n], [1.08, 1.16], held)} cx={540}><Fig who="sita" pose="side" flip x={860} y={1420} h={700} tilt={-1.5 + Math.sin(t / 3)} shadow /><Fig who="lakshmana" pose="turn" flip={t < 16} x={440} y={1500} h={790} tilt={t < 16 ? -2 : 1.5} shadow /></Cam></Pic>],
  ),
  // Rama goes after the deer; Lakshmana is left on guard
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Woods frame={t} move={360 + t * 7} glow={[760, 820]} open />} front={<Deer x={interpolate(t, [0, n], [690, 900], held)} y={1236} s={1.05} run={t / 3.2} />}><Fig who="rama" pose="side" x={interpolate(t, [0, n], [270, 330], held)} y={1262 + step(t * 1.6, 0).dy} h={820} tilt={3 + step(t * 1.6, 0).tilt} shadow /></Pic>],
    [86, (t, n) => <Pic back={<Home frame={t} />}><Cam s={interpolate(t, [0, n], [1, 1.07], held)} cx={540}><Fig who="sita" pose="front" x={830} y={1236} h={610} shadow /><Fig who="lakshmana" pose="front" x={interpolate(t, [0, 14], [330, 470], held)} y={1262} h={800} shadow /></Cam></Pic>],
  ),
  // The cry; she wants him to run
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Woods frame={t} move={300 + t * 0.6} hour="eve" glow={[540, 900]} /><Rings x={540} y={900} frame={t * 1.4} r={900} c="#ffcf9a" n={5} /></>}><Fig who="sita" pose="back" x={760} y={1500} h={880} tilt={1.5 * Math.sin(t / 4)} /><Fig who="lakshmana" pose="back" x={interpolate(t, [0, n], [280, 300], held)} y={1540} h={980} /></Pic>],
    [98, (t, n) => <Pic back={<Home frame={t} hour="eve" x={900} />}><Close who="sita" pose="face3" t={t} n={n} shake={5} h={940} bank={EVE} /></Pic>],
    [150, (t, n) => <Pic back={<Home frame={t} hour="eve" />}><Fig who="sita" pose="side" flip x={interpolate(t, [0, 8], [840, 760], held)} y={1262} h={700} tilt={-3} shadow /><Fig who="lakshmana" pose="turn" x={300} y={1270} h={800} shadow /></Pic>],
  ),
  // He stays. No one can beat Rama
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Home frame={t} hour="eve" x={900} />}><Cam s={interpolate(t, [0, n], [1.02, 1.12], held)} cx={480}><Fig who="lakshmana" pose="front" x={480} y={1262} h={860} shadow /></Cam></Pic>],
    [55, (t, n) => <Pic back={<><Woods frame={t} hour="night" glow={null} open /><g opacity={0.95}><Beams x={540} y={860} frame={t * 2} o={0.7} /></g></>}><Fig who="ghatotkacha" pose="turn" x={interpolate(t, [0, 40], [190, 60], held)} y={1250} h={860} tilt={interpolate(t, [18, 46], [0, -28], held)} tone="brightness(.16)" /><Fig who="ghatotkacha" pose="turn" flip x={interpolate(t, [0, 40], [900, 1030], held)} y={1250} h={880} tilt={interpolate(t, [24, 52], [0, 28], held)} tone="brightness(.16)" /><Fig who="rama" pose="front" x={540} y={1262} h={interpolate(t, [0, n], [840, 900], held)} tone="drop-shadow(0 0 26px #ffe9a8)" /></Pic>],
    [151, (t, n) => <Pic back={<Home frame={t} hour="eve" x={900} />}><Close who="lakshmana" pose="face4" t={t} n={n} tilt={2.4 * Math.sin(t / 5)} bank={EVE} /></Pic>],
  ),
  // The trick; the promise
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Woods frame={t} hour="eve" move={120} glow={[600, 880]} /><Rings x={690} y={720} frame={t * 1.5} r={620} c="#ff9a6a" /></>} front={<g fill="#ff6a3a"><path d="M566 440 l32 8 l-22 8 Z M650 440 l-32 8 l22 8 Z" opacity={ramp(t, 8, 16)} /></g>}><Fig who="ghatotkacha" pose="front" x={interpolate(t, [0, n], [600, 612], held)} y={1300} h={960} tone="brightness(.1)" /></Pic>],
    [56, (t, n) => <Pic back={<Home frame={t} hour="eve" />}><Fig who="sita" pose="turn" flip x={800} y={1256} h={680} shadow /><Fig who="lakshmana" pose="turn" x={interpolate(t, [0, 12], [280, 340], held)} y={1266} h={800} shadow /></Pic>],
  ),
  // Her fear turns on him
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Home frame={t} hour="eve" x={900} />}><Close who="sita" pose="face3" t={t} n={n} shake={8} h={960} bank={EVE} /></Pic>],
    [58, (t, n) => <Pic back={<><Home frame={t} hour="eve" /><rect x={-60} y={-60} width={1200} height={2040} fill="#7a1620" opacity={0.3 * ramp(t, 0, 20)} /></>}><Fig who="sita" pose="side" flip x={interpolate(t, [0, 8, n], [860, 740, 720], held)} y={1262} h={740} tilt={-4 + Math.sin(t / 2)} shadow /><Fig who="lakshmana" pose="turn" x={interpolate(t, [4, 14], [360, 260], held)} y={1270} h={800} tilt={-3 * ramp(t, 4, 14)} shadow /></Pic>],
    [118, (t, n) => <Pic back={<><Woods frame={t} hour="eve" glow={null} /><rect x={-60} y={-60} width={1200} height={2040} fill="#7a1620" opacity={0.42} /></>}><Close who="lakshmana" pose="face3" t={t} n={n} shake={t < 10 ? 10 : 0} h={960} bank={EVE} /></Pic>],
  ),
  // Like boiling water; then a prayer to the forest
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Woods frame={t} hour="eve" glow={null} /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#h-ember)" opacity={0.9} /><circle cx={540} cy={1000} r={900} fill="url(#q-red)" opacity={0.65 + 0.2 * Math.sin(t / 3)} /></>} front={<Drops frame={t * 1.6} x={90} y={420} w={900} h={860} n={22} c="#ffb38a" up />}><Close who="lakshmana" pose="face2" t={t} n={n} shake={7} h={960} bank={EVE} tone="saturate(1.15)" /></Pic>],
    [86, (t, n) => <Pic back={<><Woods frame={t} hour="night" glow={[540, 700]} />{[[150, 760], [330, 560], [540, 440], [760, 580], [930, 780]].map(([x, y], i) => { const o = ramp(t, 14 + i * 8, 34 + i * 8); return <g key={i} opacity={o}><circle cx={x} cy={y + 10 * Math.sin(t / 12 + i)} r={210} fill="url(#h-calm)" /><path transform={`translate(${x} ${y + 10 * Math.sin(t / 12 + i)})`} d="M-64 60 C-60 0 -36 -14 -22 -24 C-44 -70 -20 -100 0 -100 C20 -100 44 -70 22 -24 C36 -14 60 0 64 60 Z" fill="#fff0c0" opacity={0.85} filter="url(#p-paint)" /></g>; })}</>}><Fig who="lakshmana" pose="back" x={540} y={1380} h={interpolate(t, [0, n], [820, 860], held)} tone="brightness(.95)" /></Pic>],
  ),
  // He bows, and goes
  ({ frame: f }) => <Pic back={<Home frame={f} hour="eve" x={860} />}><Fig who="sita" pose="turn" flip x={860} y={1240} h={640} shadow /><Fig who="lakshmana" pose={f < 34 ? "side" : "back"} x={interpolate(f, [34, 74], [470, 190], held)} y={1264 + (f > 34 ? step(f, 0).dy : 0)} h={interpolate(f, [34, 74], [800, 700], held)} tilt={f < 34 ? 15 * Math.sin(Math.PI * ramp(f, 6, 32)) : step(f, 0).tilt} shadow /></Pic>,
  // He was right. And someone comes to the door
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Woods frame={t} move={500 - t * 2} hour="eve" glow={[540, 860]} />}><Close who="lakshmana" pose="face4" t={t} n={n} bank={EVE} /></Pic>],
    [39, (t) => <Pic back={<><Woods frame={t} hour="eve" move={200} glow={[540, 860]} /><Deer x={520} y={1230} s={1.3} o={1 - ramp(t, 8, 20)} /></>} front={<g opacity={ramp(t, 14, 24)} fill="#ff6a3a"><path d="M484 440 l30 8 l-20 8 Z M564 440 l-30 8 l20 8 Z" /></g>}><Fig who="ghatotkacha" pose="front" x={520} y={1250} h={900} o={ramp(t, 8, 20)} tone="brightness(.12)" /></Pic>],
    [73, (t, n) => <Pic back={<Home frame={t} hour="eve" x={880} />}><Svg><Shade x={interpolate(t, [0, n], [40, 340], held) + 10} y={420 + step(t, 0).dy} s={1.05} /></Svg><Fig who="holyman" pose="side" flip x={interpolate(t, [0, n], [50, 350], held)} y={1264 + step(t, 0).dy} h={800} tilt={step(t, 0).tilt} shadow /><Fig who="sita" pose="side" flip x={870} y={1250} h={660} shadow /></Pic>],
    [160, (t, n) => <Pic back={<><Woods frame={t} hour="night" glow={null} /><circle cx={540} cy={820} r={820} fill="url(#q-red)" opacity={0.8 * ramp(t, 0, 30)} /><Ten x={540} y={1300} s={interpolate(t, [0, n], [1.02, 1.2], held)} o={ramp(t, 4, 26)} frame={t} /></>}><Svg><Shade x={560} y={610} s={0.82} /></Svg><Fig who="holyman" pose="front" x={540} y={1262} h={interpolate(t, [0, n], [600, 620], held)} shadow /></Pic>],
    [238, (t, n) => <Pic back={<><Woods frame={t} hour="night" glow={null} /><circle cx={540} cy={900} r={760} fill="url(#q-red)" /><Ten x={540} y={1360} s={1.5} o={1} frame={t} /></>}><Close who="holyman" pose="face1" t={t} n={n + 20} h={820} bank={["#1c1030", "#7a2a34"]} /></Pic>],
  ),
  // Would you have gone?
  ({ frame: f }) => <Pic back={<><Home frame={f} hour="eve" x={900} /><Rings x={-20} y={840} frame={f} r={520} c="#ffd9a0" n={3} /></>}><Fig who="sita" pose="front" x={880} y={1236} h={560} shadow /><Fig who="lakshmana" pose="back" x={interpolate(f, [0, 55], [500, 480], held)} y={1300} h={820} tilt={2.4 * Math.sin(f / 10)} shadow /></Pic>,
  // Teaser: a king, his gold, and one son
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Woods frame={t} glow={[300, 860]} open />}><Fig who="king" pose="turn" x={interpolate(t, [0, n], [290, 330], held)} y={1240} h={800} shadow /><Fig who="eldest" pose="front" x={640} y={1226} h={620} shadow /><Fig who="boy" pose="front" x={810} y={1236} h={560} shadow /><Fig who="youngest" pose="front" x={960} y={1230} h={480} shadow /></Pic>],
    [96, (t, n) => <Pic back={<Woods frame={t} glow={[540, 800]} open />}><Fig who="king" pose="side" x={interpolate(t, [0, 20], [120, 160], held)} y={1250} h={820} o={0.95} shadow /><Fig who="boy" pose="front" x={interpolate(t, [0, 16], [700, 580], held)} y={1262} h={interpolate(t, [0, 16, n], [600, 760, 800], held)} shadow /></Pic>],
  ),
];
