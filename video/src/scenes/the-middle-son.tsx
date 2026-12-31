// Episode 23 in the painted look. The family, the king and the sage are made from SB's own sheets by engine/wardrobe.py.
// No knife and no fire near the boy.
import { interpolate } from "remotion";
import { Beams, Cam, Cloud, Fig, INK, step, Svg } from "./painted-parts";
import { Bolt, Canopy, Close, Coins, Cow, cut, Dust, Front, Horse, Hut, LIGHT, Pic, Petals, Post, Rear, Rings, Sky, Turf, Woods, Astra } from "./painted-places";
import { held, type P, ramp } from "./parts";

const EVE: [string, string] = ["#33243a", "#d9945a"], DAY: [string, string] = ["#1f4038", "#c9b268"], NIGHT: [string, string] = ["#141c40", "#54659c"];
const Yard: React.FC<{ frame: number; hour?: "day" | "eve" }> = ({ frame, hour = "day" }) => <><Woods frame={frame} hour={hour} open glow={[540, 860]} /><Hut x={150} y={1195} s={0.95} hour={hour} /></>;
// Cows to the horizon
const Herd: React.FC<{ frame: number; from?: number }> = ({ frame: f, from = 0 }) => <g>{[0, 1, 2, 3, 4].flatMap((r) => Array.from({ length: 9 - r }, (_, i) => { const s = 0.34 + r * 0.15, gap = 330 * s; return <Cow key={`${r}${i}`} x={540 + (i - (8 - r) / 2) * gap + (r % 2) * gap * 0.4 + (1 - ramp(f, from + r * 5, from + 14 + r * 5)) * 700} y={985 + r * 58} s={s} frame={f + i * 5} c={i % 3 === 1 ? "#c98a5a" : "url(#q-hide)"} flip={i % 4 === 2} />; }))}</g>;
const Meadow: React.FC<{ children?: React.ReactNode; hour?: "day" | "eve" }> = ({ children, hour = "day" }) => <><Sky fill={hour === "day" ? "q-day" : "q-eve"} /><circle cx={540} cy={860} r={600} fill="url(#p-glow)" opacity={0.8} /><Turf y={930} hour={hour} path={false} />{children}</>;
const Yajna: React.FC<{ frame: number }> = ({ frame }) => <><Sky fill="p-dawn" /><circle cx={540} cy={820} r={640} fill="url(#p-glow)" opacity={0.8} /><path d="M-60 1160 C240 1130 760 1180 1140 1146 V1980 H-60 Z" fill="url(#p-earth)" stroke={INK} strokeWidth={5} /><Canopy frame={frame} /></>;
const Rope: React.FC<{ x: number; y: number; drop: number }> = ({ x, y, drop }) => <g transform={`translate(${x} ${y + 260 * drop * drop}) rotate(${14 * drop})`} opacity={1 - 0.7 * drop} fill="none" strokeLinecap="round">{[0, 26, 52].map((d) => <g key={d}><path d={`M-128 ${d} C-60 ${d + 34} 60 ${d + 34} 128 ${d}`} stroke={INK} strokeWidth={19} /><path d={`M-128 ${d} C-60 ${d + 34} 60 ${d + 34} 128 ${d}`} stroke="#d9b478" strokeWidth={11} /></g>)}</g>;

export const theMiddleSon: ((p: P) => React.ReactNode)[] = [
  // Three children, and a heap of gold
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<g transform="translate(0 210)"><Meadow><Herd frame={t} from={-60} /></Meadow><Coins x={860} y={1330} s={interpolate(t, [0, n], [1.05, 1.2], held)} frame={t} /></g>}><Cam s={interpolate(t, [0, n], [1, 1.07], held)} cx={400}><Fig who="eldest" pose="front" x={150} y={1500} h={800} shadow tilt={0.8 * Math.sin(t / 7)} /><Fig who="youngest" pose="front" x={630} y={1510} h={600} shadow tilt={0.8 * Math.sin(t / 6 + 2)} /><Fig who="boy" pose="front" x={interpolate(t, [0, 40], [395, 400], held)} y={1530} h={720} shadow tilt={0.8 * Math.sin(t / 7 + 1)} /></Cam></Pic>],
    [42, (t, n) => <Pic back={<Meadow><Herd frame={90} from={-60} /></Meadow>}><Close who="boy" pose="face3" t={t} n={n} h={940} y={1640} by={1500} bank={DAY} /></Pic>],
  ),
  // The stolen horse; the empty post; the priest
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => { const u = ramp(t, 20, n); return <Pic back={<><Sky fill="p-dawn" /><Beams x={620} y={420} frame={t * 2} o={0.8} /><Turf y={1180} /><Cloud x={300} y={560} s={1.1} /><Cloud x={900} y={760} s={0.9} /></>} front={<><Horse x={interpolate(u, [0, 1], [420, 560])} y={interpolate(u, [0, 1], [1180, 760])} s={1.5} run={t / 3} cloth="#e8622c" /><g fill="none" stroke="#fff3c4" strokeWidth={9} strokeLinecap="round" opacity={0.8}>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${200 + 60 * i} ${1220 - 120 * i - 200 * u} C${400 + 40 * Math.sin(t / 6 + i)} ${1290 - 130 * i - 200 * u} ${760} ${1260 - 130 * i - 220 * u} ${900 - 40 * i} ${1130 - 120 * i - 220 * u}`} />)}</g></>}><Fig who="indra" pose="side" x={interpolate(u, [0, 1], [790, 860])} y={interpolate(u, [0, 1], [1150, 760])} h={680} tone="drop-shadow(0 0 22px #fff2b0)" /></Pic>; }],
    [105, (t, n) => <Pic back={<><Yajna frame={t} /><Post x={640} y={1200} h={740} frame={t} /></>}><Fig who="king" pose="side" x={interpolate(t, [0, n], [250, 270], held)} y={1262} h={800} shadow /><Fig who="brahmin" pose="side" flip x={930} y={1256} h={730} shadow /></Pic>],
    [177, (t, n) => <Pic back={<><Yajna frame={t} /><Post x={200} y={1200} h={740} frame={t} /></>}><Close who="brahmin" pose="face4" t={t} n={n} x={590} bank={EVE} /></Pic>],
  ),
  // A hundred thousand cows for one son
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Yard frame={t} />}><Fig who="father" pose="side" flip x={330} y={1262} h={780} shadow /><Fig who="king" pose="side" flip x={interpolate(t, [0, 16], [860, 780], held)} y={1262} h={820} shadow /></Pic>],
    [57, (t, n) => <Pic back={<Meadow><Herd frame={t} /></Meadow>}><Fig who="king" pose="back" x={interpolate(t, [0, n], [800, 820], held)} y={1420} h={860} /><Fig who="father" pose="back" x={260} y={1420} h={820} /></Pic>],
  ),
  // Not the eldest. Not the youngest
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Yard frame={t} />}><Cam s={interpolate(t, [0, n], [1, 1.07], held)} cx={540}><Fig who="boy" pose="front" x={890} y={1226} h={560} tone="brightness(.7)" shadow /><Fig who="eldest" pose="front" x={590} y={1250} h={650} shadow /><Fig who="father" pose="front" x={interpolate(t, [0, 14], [250, 330], held)} y={1268} h={820} shadow /></Cam></Pic>],
    [86, (t, n) => <Pic back={<Yard frame={t} />}><Cam s={interpolate(t, [0, n], [1, 1.07], held)} cx={540}><Fig who="boy" pose="front" x={170} y={1226} h={560} tone="brightness(.7)" shadow /><Fig who="mother" pose="front" x={interpolate(t, [0, 14], [820, 740], held)} y={1262} h={760} shadow /><Fig who="youngest" pose="front" x={510} y={1262} h={520} shadow /></Cam></Pic>],
  ),
  // The middle son
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Yard frame={t} />}><Fig who="father" pose="back" x={170} y={1240} h={780} tone="brightness(.6)" /><Fig who="mother" pose="back" x={920} y={1240} h={740} tone="brightness(.6)" /><Fig who="boy" pose="front" x={540} y={interpolate(t, [0, 30], [1216, 1262], held)} h={interpolate(t, [0, 30, n], [560, 680, 710], held)} shadow /></Pic>],
    [59, (t, n) => <Pic back={<Yard frame={t} />}><Close who="boy" pose="face4" t={t} n={n} bank={DAY} /></Pic>],
    [118, (t, n) => <Pic back={<Yard frame={t} />}><Fig who="king" pose="side" flip x={780} y={1262} h={820} shadow /><Fig who="boy" pose="side" x={interpolate(t, [0, 20], [300, 470], held)} y={1262 + step(t, 0).dy} h={640} tilt={step(t, 0).tilt} shadow /></Pic>],
  ),
  // On the road: his uncle, the sage
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Woods frame={t} hour="eve" move={t * 5} glow={[820, 820]} /><Horse x={870} y={1236} s={0.98} run={t / 3.4} /><Rear x={340} y={1250} s={0.98} /></>} front={<><Front x={340} y={1250} s={0.98} roll={t / 9} /><Dust x={200} y={1262} frame={t} s={0.9} /></>}><Fig who="king" pose="side" x={410} y={1140} h={620} /><Fig who="boy" pose="side" x={250} y={1140} h={480} /></Pic>],
    [77, (t, n) => <Pic back={<Woods frame={t} hour="eve" move={240} glow={[760, 820]} />}><Fig who="sage" pose="side" flip x={790} y={1262} h={840} shadow /><Fig who="boy" pose="side" x={interpolate(t, [0, 40], [90, 440], held)} y={1262 + step(t * 2, 0).dy * (t < 40 ? 1 : 0)} h={620} tilt={t < 40 ? 7 + step(t * 2, 0).tilt : 3} shadow /></Pic>],
  ),
  // No father, no mother
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Woods frame={t} hour="eve" move={240} glow={[540, 860]} />}><Close who="boy" pose="face3" t={t} n={n} shake={4} h={940} bank={EVE} /></Pic>],
    [65, (t, n) => <Pic back={<Woods frame={t} hour="eve" move={240} glow={[600, 860]} />}><Cam s={interpolate(t, [0, n], [1.05, 1.16], held)} cx={560}><Fig who="sage" pose="turn" flip x={690} y={1262} h={840} tilt={-2 * ramp(t, 20, 40)} shadow /><Fig who="boy" pose="side" x={430} y={1262} h={620} tilt={5} shadow /></Cam></Pic>],
  ),
  // The sage asks his own sons; they laugh; he curses them
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Yard frame={t} hour="eve" />}><Fig who="son1" pose="turn" flip x={600} y={1236} h={740} shadow /><Fig who="son3" pose="turn" flip x={960} y={1236} h={770} shadow /><Fig who="son2" pose="turn" flip x={780} y={1262} h={750} shadow /><Fig who="sage" pose="side" x={250} y={1262} h={840} shadow /></Pic>],
    [62, (t, n) => <Pic back={<Yard frame={t} hour="eve" />}><Close who="sage" pose="face1" t={t} n={n} bank={EVE} /></Pic>],
    [119, (t) => <Pic back={<Yard frame={t} hour="eve" />}>{[["son1", 190, 700], ["son3", 890, 740], ["son2", 540, 780]].map(([w, x, h], i) => <Fig key={i} who={String(w)} pose="face1" x={Number(x)} y={1400 - 10 * Math.abs(Math.sin(t / 2.4 + i))} h={Number(h) * 0.86} tilt={5 * Math.sin(t / 3 + i * 2)} />)}<Svg><path d="M-60 1330 H1140 V1980 H-60 Z" fill="#33243a" stroke={INK} strokeWidth={5} /></Svg></Pic>],
    [149, (t, n) => <Pic back={<><Woods frame={t} hour="night" glow={null} /><Bolt x={820} y={560} s={1} o={t % 14 < 9 ? 1 : 0.2} /><circle cx={820} cy={700} r={520} fill="url(#q-red)" opacity={0.7} /></>}><Fig who="son1" pose="front" x={700} y={1236} h={680} tone="brightness(.12)" /><Fig who="son3" pose="front" x={1000} y={1236} h={700} tone="brightness(.12)" /><Fig who="son2" pose="front" x={850} y={1256} h={690} tone="brightness(.12)" /><Fig who="sage" pose="face2" x={300 + (t < 14 ? 7 * Math.sin(t * 2) : 0)} y={1400} h={760} /><Svg><path d="M-60 1330 H1140 V1980 H-60 Z" fill={NIGHT[0]} stroke={INK} strokeWidth={5} /></Svg></Pic>],
  ),
  // Two hymns
  ({ frame: f, length }) => <Pic back={<><Woods frame={f} hour="night" move={120} glow={[540, 700]} /><circle cx={540} cy={760} r={560} fill="url(#h-calm)" opacity={0.5} /></>} front={<g fill="none" strokeLinecap="round">{[0, 1].map((k) => { const d = `M${300} ${640 + 20 * k} C${400} ${430 + 210 * k + 20 * Math.sin(f / 9)} ${600} ${520 + 260 * k + 20 * Math.sin(f / 8 + 1)} ${760} ${790 + 10 * k}`; return <g key={k}><path d={d} stroke="#ffd98a" strokeWidth={30} opacity={0.3} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ramp(f, 6 + 26 * k, 40 + 26 * k)} /><path d={d} stroke="#fff6d8" strokeWidth={9} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ramp(f, 6 + 26 * k, 40 + 26 * k)} /></g>; })}</g>}><Fig who="sage" pose="side" x={240} y={1262} h={840} shadow /><Fig who="boy" pose="side" flip x={800} y={1262} h={interpolate(f, [0, length], [620, 640], held)} tone={`drop-shadow(0 0 ${20 * ramp(f, 40, 80)}px #ffd98a)`} shadow /></Pic>,
  // At the post he sings, and lives
  ({ frame: f }) => { const free = ramp(f, 72, 96); return <Pic back={<><Yajna frame={f} /><Beams x={540} y={560} frame={f * 1.4} o={free} /><Post x={540} y={1216} h={800} frame={f} />{f < 80 ? <Rings x={540} y={760} frame={f * 1.2} r={620} /> : null}</>} front={<><Rope x={540} y={985} drop={ramp(f, 76, 104)} /><g opacity={free}><Cloud x={250} y={600} s={1.1} /><Cloud x={540} y={510} s={1} /><Cloud x={830} y={600} s={1.1} /></g></>}>{[["indra", 250, 560], ["dharma", 540, 480], ["rama", 830, 560]].map(([w, x, y], i) => <Fig key={i} who={String(w)} pose="front" x={Number(x)} y={Number(y) + 30 * (1 - free)} h={380} o={free} tone={LIGHT} />)}<Fig who="redboy" pose="front" x={540} y={1262} h={interpolate(f, [0, 139], [640, 690], held)} tilt={1.2 * Math.sin(f / 9)} shadow /><Petals frame={f} o={free} /></Pic>; },
  // Who failed him more?
  ({ frame: f }) => <Pic back={<><Meadow hour="eve"><Herd frame={120} from={-60} /></Meadow><Coins x={150} y={1190} s={0.62} frame={f} /></>}><Fig who="father" pose="turn" flip={false} x={interpolate(f, [0, 125], [215, 205], held)} y={1256} h={740} shadow /><Fig who="mother" pose="turn" x={interpolate(f, [0, 125], [870, 880], held)} y={1256} h={700} shadow /><Fig who="youngest" pose="front" x={1010} y={1262} h={440} /><Fig who="redboy" pose="back" x={540} y={1290} h={640} tilt={1.6 * Math.sin(f / 18)} shadow /></Pic>,
  // Teaser: Karna and the forbidden weapon
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Woods frame={t} hour="eve" move={120} glow={[540, 820]} />}><Fig who="parashurama" pose="turn" flip x={800} y={1256} h={800} shadow /><Fig who="student" pose="side" x={interpolate(t, [0, 24], [200, 320], held)} y={1256} h={780} shadow /></Pic>],
    [94, (t, n) => <Pic back={<><Woods frame={t} hour="night" move={120} glow={null} /><Astra x={800} y={760} s={0.8} frame={t} /></>}><Fig who="student" pose="face4" x={350} y={1330} h={interpolate(t, [0, n], [700, 740], held)} /><Svg><path d="M-60 1270 H1140 V1980 H-60 Z" fill={NIGHT[0]} stroke={INK} strokeWidth={5} /></Svg></Pic>],
  ),
];
