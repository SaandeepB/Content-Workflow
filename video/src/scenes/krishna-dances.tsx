// Episode 27 in the painted look. Krishna, Karna, Ghatotkacha and the brothers are made from SB's own sheets by engine/wardrobe.py.
import { interpolate } from "remotion";
import { Beams, Cam, Fig, INK, Svg, Vision } from "./painted-parts";
import { Bolt, Camp, Close, cut, Dust, Front, Horse, Host, Lamp, Petals, Pic, Rear, Rings, Sky, Spear, Turf } from "./painted-places";
import { held, type P, ramp } from "./parts";

const NIGHT: [string, string] = ["#141c40", "#54659c"], RED: [string, string] = ["#3a1a28", "#c8764a"];
const DIM = "brightness(.55) saturate(.7)", BLUE = "#33508c", FOE = "#8a3a34";
// Krishna dancing: up on the beat, turning from side to side
const Dancer: React.FC<{ t: number; x: number; y: number; h: number }> = ({ t, x, y, h }) => { const b = t / 5.2; return <Fig who="krishna" pose={Math.floor(b / Math.PI) % 2 ? "turn" : "front"} flip={Math.floor(b / Math.PI) % 4 > 1} x={x + 34 * Math.sin(b / 2)} y={y - 46 * Math.abs(Math.sin(b))} h={h} tilt={11 * Math.sin(b / 2 + 0.8)} tone="drop-shadow(0 0 22px #ffe9a8)" shadow />; };
const Fallen: React.FC<{ x: number; y: number; h: number; o?: number }> = ({ x, y, h, o }) => <Fig who="ghatotkacha" pose="side" x={x} y={y} h={h} tilt={-86} o={o} tone="saturate(.55) brightness(.8)" />;
const Field: React.FC<{ t: number; red?: boolean }> = ({ t, red }) => <><Camp frame={t} torches={!red} />{red ? <rect x={-60} y={-60} width={1200} height={2040} fill="#7a1620" opacity={0.28} /> : null}</>;

export const krishnaDances: ((p: P) => React.ReactNode)[] = [
  // He dances; they weep
  ({ frame: f, length }) => cut(f, length,
    [0, (t) => <Pic back={<><g transform="translate(0 340)"><Camp frame={t} moon={[200, 330, 70]} /></g><rect x={-60} y={-60} width={1200} height={600} fill="#080d28" opacity={0.6} /><circle cx={540} cy={1120} r={620} fill="url(#h-calm)" opacity={0.7} /></>}><Fig who="bhima2" pose="turn" flip x={930} y={1580} h={820} tilt={-5 + Math.sin(t / 8)} tone={DIM} /><Fig who="yudhishthira2" pose="turn" flip x={130} y={1580} h={770} tilt={5 + Math.sin(t / 9)} tone={DIM} /><Dancer t={t + 6} x={540} y={1610} h={880} /><Petals frame={t * 1.6} n={36} /></Pic>],
    [48, (t, n) => <Pic back={<><Sky fill="q-night" /><circle cx={540} cy={900} r={760} fill="url(#h-calm)" opacity={0.5} /></>}><Fig who="bhima2" pose="face3" x={790} y={1420} h={700} tone="brightness(.6)" /><Fig who="yudhishthira2" pose="face3" x={280} y={1400} h={680} tone="brightness(.6)" /><Close who="arjuna2" pose="face3" t={t} n={n} h={900} y={1660} by={1530} bank={NIGHT} /></Pic>],
  ),
  // Bhima's son, a giant
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Field t={t} />}><Fig who="ghatotkacha" pose="front" x={650} y={1240} h={interpolate(t, [0, n], [960, 980], held)} shadow /><Fig who="bhima2" pose="turn" x={240} y={1262} h={700} shadow /></Pic>],
    [60, (t) => <Pic back={<><Field t={t} /><circle cx={560} cy={1180} r={480} fill="url(#q-red)" opacity={0.25} /></>} front={<Dust x={420} y={1240} frame={t + 20} s={1.2} c="#6a6f98" />}><Fallen x={1010} y={1190} h={940} /><Fig who="bhima2" pose="side" x={interpolate(t, [0, 20], [60, 130], held)} y={1262} h={680} tilt={10 * ramp(t, 10, 26)} shadow /></Pic>],
    [111, (t, n) => <Pic back={<Field t={t} />} front={<Host x={540} y={1262} n={10} rows={2} gap={110} s={0.95} frame={t} c={BLUE} />}><Fig who="ghatotkacha" pose="front" x={540} y={1250} h={interpolate(t, [0, n], [1010, 1040], held)} /></Pic>],
    [190, (t, n) => <Pic back={<Field t={t} />}><Fig who="ghatotkacha" pose="turn" x={300} y={1250} h={900} shadow />{[["yudhishthira2", 590, 640], ["arjuna2", 940, 650], ["bhima2", 760, 680]].map(([w, x, h], i) => <Fig key={i} who={String(w)} pose="turn" flip x={Number(x) - 10 * ramp(t, 0, n)} y={1240 + 12 * (i % 2)} h={Number(h)} shadow />)}</Pic>],
  ),
  // The spear he was saving
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="q-night" /><Beams x={700} y={760} frame={t * 1.3} o={0.35} /><Turf hour="night" path={false} /></>} front={<Spear x={720} y={910} s={interpolate(t, [0, n], [0.94, 1], held)} frame={t} />}><Fig who="karna2" pose="turn" x={320} y={1256} h={820} shadow /></Pic>],
    [54, (t, n) => <Pic back={<><Sky fill="p-dusk" /><Beams x={540} y={700} frame={t * 1.4} o={0.5} /><path d="M-60 1190 C240 1160 760 1210 1140 1176 V1980 H-60 Z" fill="#33305c" stroke={INK} strokeWidth={5} /></>} front={<Spear x={interpolate(t, [0, n], [560, 500], held)} y={930} s={0.8} frame={t} />}><Fig who="indra" pose="side" flip x={820} y={1250} h={820} shadow /><Fig who="karna2" pose="side" x={200} y={1256} h={800} shadow /></Pic>],
    [108, (t) => <Pic back={<><Sky fill="h-war" /><circle cx={540} cy={820} r={300} fill="#ffb35a" stroke={INK} strokeWidth={5} /><path d="M-60 1150 C260 1120 760 1170 1140 1130 V1980 H-60 Z" fill="#3a1d28" stroke={INK} strokeWidth={5} /></>} front={<Spear x={interpolate(t, [4, 22], [-300, 210], held)} y={860} s={0.8} turn={90} frame={t} />}><Fig who="son3" pose="front" x={600} y={1250} h={760} tone="brightness(.12)" tilt={9 * ramp(t, 20, 28)} /></Pic>],
    [161, (t, n) => <Pic back={<><Sky fill="h-war" /><circle cx={540} cy={820} r={620} fill="url(#q-red)" /></>}><Close who="arjuna2" pose="face4" t={t} n={n} bank={RED} /></Pic>],
  ),
  // Krishna keeps Arjuna away and sends the giant
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Camp frame={t} torches={false} moon={[230, 470, 80]} /><Horse x={870} y={1236} s={0.98} run={t / 3.2} /><Horse x={960} y={1226} s={0.94} run={t / 3.2 + 1} c="#d9c6a0" /><Rear x={interpolate(t, [0, n], [380, 420], held)} y={1250} s={1} /></>} front={<><Front x={interpolate(t, [0, n], [380, 420], held)} y={1250} s={1} roll={t / 8} c="#2f5a8c" /><Dust x={220} y={1262} frame={t} c="#6a6f98" /></>}><Fig who="karna2" pose="side" x={-10} y={1200} h={520} tone="brightness(.2)" o={1 - 0.8 * ramp(t, 10, n)} /><Fig who="arjuna2" pose="turn" flip x={interpolate(t, [0, n], [300, 340], held)} y={1140} h={620} /><Fig who="krishna" pose="side" x={interpolate(t, [0, n], [440, 480], held)} y={1136} h={620} /></Pic>],
    [86, (t, n) => <Pic back={<><Camp frame={t} torches={false} /><circle cx={540} cy={760} r={620} fill="url(#q-red)" opacity={0.35} /></>}><Close who="ghatotkacha" pose="face2" t={t} n={n} h={1000} y={1500} bank={NIGHT} /></Pic>],
  ),
  // In the dead of night he breaks them
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Field t={t} red />} front={<Host x={interpolate(t, [0, n], [540, 620], held)} y={1262} n={9} rows={2} gap={122} s={0.95} frame={t * 2.4} c={FOE} />}><Fig who="ghatotkacha" pose="front" x={interpolate(t, [0, n], [400, 470], held)} y={1250 - 10 * Math.abs(Math.sin(t / 5))} h={1040} tilt={2.5 * Math.sin(t / 5)} /></Pic>],
    [47, (t, n) => <Pic back={<><Field t={t} red /><Bolt x={880} y={560} s={0.8} o={t % 22 < 7 ? 1 : 0} /></>} front={<><g transform={`rotate(${10 * ramp(t, 4, 24)} 800 1200) translate(${140 * ramp(t, 4, 40)} ${-60 * Math.sin(Math.PI * ramp(t, 4, 40))})`}><Host x={760} y={1250} n={6} rows={3} gap={96} s={0.95} frame={t * 2.6} c={FOE} flip /></g><Dust x={640} y={1262} frame={t} s={1.5} c="#8a6a78" /></>}><Fig who="ghatotkacha" pose="turn" x={interpolate(t, [0, 10, n], [200, 330, 380], held)} y={1262 - 14 * Math.abs(Math.sin(t / 5))} h={1020} tilt={5 + 3 * Math.sin(t / 5)} /></Pic>],
    [113, (t, n) => <Pic back={<><Field t={t} red /><Host x={540} y={1190} n={9} rows={3} gap={120} s={1} frame={t * 2} c={FOE} /><Rings x={540} y={900} frame={t * 1.5} r={620} c="#ffcf9a" /></>}><Close who="karna2" pose="face3" t={t} n={n} bank={RED} /></Pic>],
    [169, (t, n) => <Pic back={<><Field t={t} red /></>} front={<Spear x={690} y={900} s={0.95} glow={ramp(t, 0, 16)} frame={t} />}><Fig who="karna2" pose="side" x={interpolate(t, [0, n], [360, 390], held)} y={1256} h={840} shadow /></Pic>],
  ),
  // The throw; the fall
  ({ frame: f, length }) => cut(f, length,
    [0, (t) => <Pic back={<Field t={t} />} front={<><path d={`M260 760 H${interpolate(t, [6, 34], [280, 1100], held)}`} stroke="#c9f4ff" strokeWidth={26} strokeLinecap="round" opacity={0.6 * ramp(t, 6, 14)} /><Spear x={interpolate(t, [6, 34], [420, 1500], held)} y={760} s={0.9} turn={90} frame={t} /></>}><Fig who="karna2" pose="side" x={interpolate(t, [0, 8], [200, 250], held)} y={1256} h={840} tilt={interpolate(t, [0, 6, 14], [-7, -7, 9], held)} shadow /></Pic>],
    [53, (t) => <Pic back={<><Field t={t} /><circle cx={600} cy={700} r={interpolate(t, [4, 14, 40], [40, 620, 420], held)} fill="url(#q-blue)" /></>} front={<Spear x={interpolate(t, [0, 7], [-260, 290], held)} y={690} s={0.85} turn={90} frame={t} glow={1 - 0.6 * ramp(t, 10, 40)} />}><Fig who="ghatotkacha" pose="front" x={640 + (t < 16 ? 8 * Math.sin(t * 2) : 0)} y={1250} h={1040} tilt={14 * ramp(t, 8, 50)} /></Pic>],
    [105, (t) => { const d = ramp(t, 4, 26); return <Pic back={<Field t={t} red />} front={<><Host x={620} y={1262} n={9} rows={2} gap={112} s={0.92} frame={t * 2.5} c={FOE} /><Dust x={700} y={1262} frame={t} s={0.2 + 1.6 * d} c="#8a6a78" /></>}><Fig who="ghatotkacha" pose="side" flip x={interpolate(d, [0, 1], [170, 130])} y={1230} h={1050} tilt={74 * d * d} /></Pic>; }],
    [153, (t) => <Pic back={<Field t={t} red />} front={<><Dust x={860} y={1240} frame={t + 30} s={1.7} c="#8a6a78" /><Dust x={500} y={1262} frame={t + 10} s={1.3} c="#8a6a78" /><g stroke={INK} strokeWidth={5}>{[[170, -40], [360, 30], [820, -24], [960, 46], [640, 12]].map(([x, a], i) => <path key={i} transform={`translate(${x} 1262) rotate(${a})`} d="M-5 0 V-190 H5 V0 Z M0 -240 l14 44 h-28 Z" fill="#b58a5c" />)}</g></>}><Fallen x={1020} y={1180} h={980} /></Pic>],
  ),
  // He shouts for joy
  ({ frame: f, length }) => cut(f, length,
    [0, (t) => <Pic back={<><Camp frame={t} moon={[200, 460, 70]} /><Beams x={540} y={760} frame={t * 2} o={0.35} /></>}><Dancer t={t} x={540} y={1262} h={860} /><Petals frame={t * 1.5} n={40} /></Pic>],
    [70, (t, n) => <Pic back={<><Camp frame={t} moon={[200, 460, 70]} /><circle cx={540} cy={860} r={560} fill="url(#h-calm)" opacity={0.7} /></>}><Cam s={interpolate(t, [0, n], [1.06, 1.12], held)} cx={540}><Fig who="arjuna2" pose="side" flip x={650} y={1256} h={800} shadow /><Fig who="krishna" pose="side" x={interpolate(t, [0, 9], [250, 455], held)} y={1262} h={810} tilt={3} shadow /></Cam></Pic>],
    [110, (t, n) => <Pic back={<Camp frame={t} />}><Close who="arjuna2" pose="face3" t={t} n={n} bank={NIGHT} /></Pic>],
  ),
  // The spear is gone
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Camp frame={t} /><circle cx={540} cy={900} r={560} fill="url(#h-calm)" opacity={0.4} /></>}><Close who="krishna" pose="face1" t={t} n={n} bank={NIGHT} /></Pic>],
    [72, (t, n) => <Pic back={<><Sky fill="q-night" /><Turf hour="night" path={false} /></>} front={<g opacity={1 - ramp(t, 24, 50)}><Spear x={810} y={920} s={0.86} glow={1 - ramp(t, 4, 26)} turn={14 * ramp(t, 14, 40)} frame={t} /></g>}><Fig who="karna2" pose="front" x={interpolate(t, [0, n], [470, 510], held)} y={1256} h={interpolate(t, [0, n], [800, 780], held)} tone={`brightness(${1 - 0.3 * ramp(t, 10, 40)})`} shadow /></Pic>],
  ),
  // The plan
  ({ frame: f, length }) => <Pic back={<><Sky fill="q-night" /><circle cx={540} cy={800} r={760} fill="url(#h-calm)" opacity={0.35} /><path d="M430 560 C470 530 500 540 530 570" fill="none" stroke="#ffe9a8" strokeWidth={9} strokeDasharray="4 22" strokeLinecap="round" opacity={ramp(f, 66, 74)} /></>}>
    <Vision x={250} y={640} r={190} o={ramp(f, 40, 50)}><Svg><Sky fill="h-war" /></Svg><Fig who="ghatotkacha" pose="face4" x={250} y={850} h={420} /></Vision>
    <Vision x={730} y={640} r={185} o={ramp(f, 74, 84)}><Svg><Sky fill="q-night" /><Spear x={730} y={690} s={0.46} glow={1 - ramp(f, 96, 112)} frame={f} /></Svg></Vision>
    <Vision x={800} y={1060} r={185} o={ramp(f, 112, 122)}><Svg><Sky fill="p-dawn" /></Svg><Fig who="arjuna2" pose="face1" x={800} y={1280} h={420} /></Vision>
    <Fig who="krishna" pose="face1" x={interpolate(f, [0, 34, 44, length], [540, 540, 330, 330], held)} y={1370} h={interpolate(f, [0, 34, 44], [900, 900, 520], held)} />
    <Svg><path d="M-60 1290 H1140 V1980 H-60 Z" fill={NIGHT[0]} stroke={INK} strokeWidth={5} /></Svg></Pic>,
  // Can a death be good news?
  ({ frame: f }) => <Pic back={<Field t={f} />}><Fallen x={900} y={1170} h={760} /><Fig who="bhima2" pose="back" x={210} y={1262} h={700} tilt={3} tone={DIM} /><div style={{ position: "absolute", inset: 0, clipPath: "polygon(1080px 0, 700px 0, 480px 1920px, 1080px 1920px)" }}><Svg><Sky fill="p-dawn" /><Beams x={820} y={820} frame={f * 1.4} o={0.6} /><path d="M-60 1190 C240 1160 760 1210 1140 1176 V1980 H-60 Z" fill="url(#p-earth)" stroke={INK} strokeWidth={5} /></Svg><Fig who="arjuna2" pose="front" x={945} y={1250} h={680} /><Dancer t={f} x={740} y={1262} h={680} /></div><Svg><path d="M700 -10 L480 1930" stroke="#ffe9a8" strokeWidth={9} /></Svg></Pic>,
  // Teaser: Draupadi
  ({ frame: f, length }) => cut(f, length,
    [0, (t) => <Pic back={<><Sky fill="q-night" /><circle cx={540} cy={860} r={600} fill="url(#h-calm)" opacity={0.4} /></>} front={<><path d="M-60 1180 H1140 V1980 H-60 Z" fill="#1a1430" stroke={INK} strokeWidth={5} />{[0, 1, 2, 3, 4].map((i) => <Lamp key={i} x={140 + i * 200} y={1170} s={1} lit={1 - ramp(t, 24 + i * 11, 32 + i * 11)} frame={t + i * 7} />)}</>}><Fig who="draupadi2" pose="face3" x={540} y={1190} h={680} tone="brightness(.88)" /></Pic>],
    [98, (t, n) => <Pic back={<><Camp frame={t} /><circle cx={540} cy={800} r={620} fill="url(#q-red)" opacity={0.5} /></>}><Fig who="draupadi2" pose="face2" x={540} y={1370} h={interpolate(t, [0, n], [800, 850], held)} /><Svg><path d="M-60 1270 H1140 V1980 H-60 Z" fill={NIGHT[0]} stroke={INK} strokeWidth={5} /></Svg></Pic>],
  ),
];
