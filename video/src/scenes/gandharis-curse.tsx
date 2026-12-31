// Episode 29 in the painted look. Gandhari, Krishna and the rest are made from SB's own sheets by engine/wardrobe.py.
// Krishna's end is only "in the wilderness", as in the script. He is calm: neither cruel nor sorry.
import { interpolate } from "remotion";
import { Beams, Bank, Cam, Cloud, Fig, GOLD, INK, Palace, step, Svg } from "./painted-parts";
import { Bolt, Close, cut, Host, Lamp, Petals, Pic, Rings, Seated, Shore, Sky, Stars, Turf, War, Woods } from "./painted-places";
import { held, type P, ramp } from "./parts";

const RED: [string, string] = ["#3a1a28", "#c8764a"], NIGHT: [string, string] = ["#141c40", "#54659c"], PLUM: [string, string] = ["#241432", "#8a5a80"];
const BLACK = "brightness(.12)", GLOW = "drop-shadow(0 0 24px #ffe9a8)";
const Dusk: React.FC<{ t: number; move?: number }> = ({ t, move = 0 }) => <><Sky fill="h-war" /><circle cx={540} cy={820} r={240} fill="#ffc56b" stroke={INK} strokeWidth={5} /><War frame={t} move={move} /></>;
// The curse: dark air turning round her, with gold in it
const Swirl: React.FC<{ t: number; x: number; y: number; o: number; gold?: number }> = ({ t, x, y, o, gold = 0 }) => <g transform={`translate(${x} ${y})`} fill="none" strokeLinecap="round" opacity={o}>{Array.from({ length: 9 }, (_, i) => { const a = t * 0.07 + i * 0.7, r = 230 + 46 * i; return <path key={i} d={`M${r * Math.cos(a)} ${0.8 * r * Math.sin(a)} A${r} ${0.8 * r} 0 0 1 ${r * Math.cos(a + 1.5)} ${0.8 * r * Math.sin(a + 1.5)}`} stroke={i % 3 === 0 && gold ? "#ffd98a" : i % 2 ? "#3a1a4a" : "#160a24"} strokeWidth={30 - 2 * i} opacity={i % 3 === 0 && gold ? gold : 0.8} />; })}</g>;
// A wheel of days: the sun and the moon chasing each other
const Years: React.FC<{ t: number; x: number; y: number; r: number; o?: number }> = ({ t, x, y, r, o = 1 }) => <g transform={`translate(${x} ${y})`} opacity={o} stroke={INK} strokeWidth={5}><circle r={r} fill="none" stroke={GOLD} strokeWidth={9} strokeDasharray={`${(2 * Math.PI * r) / 72} ${(2 * Math.PI * r) / 72}`} transform={`rotate(${t * 3})`} /><circle r={r * 0.8} fill="none" stroke={GOLD} strokeWidth={4} opacity={0.7} />{[0, 180].map((d, i) => <g key={d} transform={`rotate(${t * 5 + d}) translate(0 ${-r}) rotate(${-t * 5 - d})`}><circle r={r * 0.62} fill={i ? "#dfe8ff" : "url(#p-glow)"} opacity={i ? 0.18 : 0.9} stroke="none" /><circle r={r * 0.24} fill={i ? "#f7f1da" : "#ffcf6a"} />{i ? <circle cx={r * 0.09} cy={-r * 0.04} r={r * 0.2} fill="#1c2a5c" stroke="none" /> : null}</g>)}</g>;
// His own people, fighting on the shore with staffs: only shapes
const Melee: React.FC<{ t: number; h?: number }> = ({ t, h = 660 }) => <>{[["nakula2", 130, 0], ["bhima2", 330, 1], ["sahadeva2", 520, 0], ["yudhishthira2", 700, 1], ["nakula2", 870, 0], ["sahadeva2", 1010, 1]].map(([w, x, k], i) => <Fig key={i} who={String(w)} pose="side" flip={(k === 1) !== (w === "yudhishthira2")} x={Number(x) + (k ? -1 : 1) * 24 * Math.sin(t / 5 + i)} y={1236 + 16 * (i % 2)} h={h + 20 * (i % 3)} tilt={(k ? -1 : 1) * (6 + 9 * Math.sin(t / 4 + i * 1.3))} tone={BLACK} />)}</>;

export const gandharisCurse: ((p: P) => React.ReactNode)[] = [
  // Face to face
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<g transform="translate(0 330)"><Dusk t={t} move={t * 1.5} /></g>}><Fig who="gandhari" pose="side" x={interpolate(t, [0, 8, n], [250, 310, 325], held)} y={1610} h={880} tilt={2} shadow /><Fig who="krishna" pose="side" flip x={interpolate(t, [0, n], [820, 805], held)} y={1610} h={920} shadow /></Pic>],
    [42, (t, n) => <Pic back={<><Sky fill="h-war" /><circle cx={540} cy={1000} r={760} fill="url(#q-red)" opacity={0.6} /></>}><Close who="gandhari" pose="face2" t={t} n={n} h={980} y={1660} by={1520} bank={RED} shake={3} /></Pic>],
  ),
  // The war is over, and her sons are dead
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Dusk t={t} />}><Fig who="gandhari" pose="front" x={540} y={1262} h={interpolate(t, [0, n], [800, 830], held)} shadow /></Pic>],
    [44, (t) => <Pic back={<Dusk t={t} move={t * 3} />} />],
    [95, (t) => <Pic back={<><Sky fill="h-dark" /><circle cx={540} cy={900} r={640} fill="url(#h-calm)" opacity={0.35} /><path d="M-60 1090 C260 1070 760 1110 1140 1080 V1980 H-60 Z" fill="#1d1430" stroke={INK} strokeWidth={5} /></>} front={<>{Array.from({ length: 9 }, (_, i) => <Lamp key={i} x={70 + i * 118} y={1236 + 18 * (i % 2)} s={0.62} lit={1 - ramp(t, 4 + i * 4, 12 + i * 4)} frame={t + i * 5} />)}</>}><Seated who="gandhari" x={540} y={1160} h={820} c="#6b3f66" hem="#b8975c" /></Pic>],
  ),
  // The peace that failed
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="p-dawn" /><Beams x={540} y={800} frame={t} o={0.5} /><path d="M-60 1080 C260 1060 760 1100 1140 1070 V1980 H-60 Z" fill="url(#p-earth)" stroke={INK} strokeWidth={5} /><Host x={120} y={1220} n={4} rows={4} gap={92} s={1} frame={t} c="#33508c" /><Host x={960} y={1220} n={4} rows={4} gap={92} s={1} frame={t} c="#8a3a34" flip /></>}><Fig who="krishna" pose="front" x={540} y={1256} h={interpolate(t, [0, n], [800, 820], held)} tone={GLOW} shadow /></Pic>],
    [68, (t, n) => <Pic back={<><Sky fill="h-war" /><War frame={t} /></>}><Close who="krishna" pose="face3" t={t} n={n} bank={RED} /></Pic>],
  ),
  // An army, the words, the power
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="p-dusk" /><path d="M-60 1040 C260 1020 760 1060 1140 1030 V1980 H-60 Z" fill="#3b3058" stroke={INK} strokeWidth={5} /><Host x={540} y={1200} n={10} rows={5} gap={106} s={1} frame={t} c="#b5842c" edge="#ffe9a6" /></>}><Fig who="krishna" pose="front" x={540} y={1262} h={interpolate(t, [0, n], [820, 850], held)} shadow /></Pic>],
    [73, (t, n) => <Pic back={<><Sky fill="p-dusk" /><Rings x={540} y={960} frame={t * 1.3} r={760} /></>}><Close who="krishna" pose="face1" t={t} n={n} bank={PLUM} /></Pic>],
    [118, (t) => <Pic back={<><Sky fill="q-night" /><Beams x={540} y={800} frame={t * 3} o={ramp(t, 0, 14)} /><circle cx={540} cy={800} r={interpolate(t, [0, 30], [300, 700], held)} fill="url(#p-glow)" /></>}><Fig who="krishna" pose="front" x={540} y={1300} h={960} tone={GLOW} /></Pic>],
    [156, (t) => { const c = ramp(t, 0, 20); return <Pic back={<><Sky fill="h-war" /><circle cx={540} cy={820} r={200} fill="#ffc56b" stroke={INK} strokeWidth={5} /><path d="M-60 1040 C260 1020 760 1060 1140 1030 V1980 H-60 Z" fill="#4a2430" stroke={INK} strokeWidth={5} />{Array.from({ length: 14 }, (_, i) => { const u = ((t * 0.035 + i * 0.13) % 1), k = i % 2 ? 1 : -1; return <path key={i} transform={`translate(${540 - k * (560 - 1120 * u)} ${900 - 420 * Math.sin(Math.PI * u) - 14 * (i % 4)}) rotate(${k * (90 + 60 * (u - 0.5))})`} d="M-3 60 V-60 H3 V60 Z M0 -86 l11 28 h-22 Z" fill="#e9d2a8" stroke={INK} strokeWidth={3} />; })}</>} front={<><Host x={90 + 210 * c} y={1240} n={6} rows={4} gap={90} s={1.05} frame={t * 2.6} c="#33508c" /><Host x={990 - 210 * c} y={1246} n={6} rows={4} gap={90} s={1.05} frame={t * 2.6} c="#8a3a34" flip /></>} />; }],
  ),
  // She curses him
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="h-dark" /><Swirl t={t} x={540} y={820} o={1} /></>}><Close who="gandhari" pose="face4" t={t} n={n} bank={PLUM} /></Pic>],
    [53, (t, n) => <Pic back={<><Sky fill="h-dark" /><Swirl t={t} x={540} y={760} o={1} gold={ramp(t, 4, 24)} /><circle cx={540} cy={820} r={560} fill="url(#h-calm)" opacity={0.7 * ramp(t, 0, 24)} /><path d="M-60 1190 C260 1160 760 1210 1140 1176 V1980 H-60 Z" fill="#140c22" stroke={INK} strokeWidth={5} /></>} front={<><Lamp x={180} y={1220} s={0.8} frame={t} /><Lamp x={900} y={1220} s={0.8} frame={t + 8} /></>}><Fig who="gandhari" pose="front" x={540} y={1262} h={interpolate(t, [0, n], [820, 880], held)} tone={GLOW} /></Pic>],
  ),
  // Thirty-six years
  ({ frame: f, length }) => cut(f, length,
    [0, (t) => <Pic back={<><Sky fill="q-night" /><Stars frame={t} /><Years t={t} x={540} y={800} r={330} /></>}><Fig who="krishna" pose="back" x={540} y={1262} h={620} tone="brightness(.7)" /></Pic>],
    [46, (t) => <Pic back={<Shore frame={t} />}><Melee t={t} /></Pic>],
    [109, (t, n) => <Pic back={<Woods frame={t} hour="eve" move={120} glow={[540, 840]} />}><Fig who="krishna" pose="back" x={interpolate(t, [0, n], [520, 560], held)} y={1236 + step(t, 0).dy} h={interpolate(t, [0, n], [700, 560], held)} tilt={step(t, 0).tilt} tone="brightness(.85)" /></Pic>],
    [170, (t) => <Pic back={<Shore frame={t} hour="night" sun={null} />}><Fig who="youngkunti" pose="side" x={230} y={1256} h={700} tilt={5 + Math.sin(t / 7)} tone="brightness(.75)" shadow /><Fig who="mother" pose="side" flip x={840} y={1262} h={710} tilt={-5 + Math.sin(t / 8)} tone="brightness(.75)" shadow /><Fig who="sita" pose="back" x={540} y={1240} h={680} tilt={3 * Math.sin(t / 9)} tone="brightness(.7)" shadow /></Pic>],
    [221, (t, n) => <Pic back={<Dusk t={t} move={40} />}><Close who="gandhari" pose="face3" t={t} n={n} bank={RED} /></Pic>],
  ),
  // A faint smile
  ({ frame: f, length }) => <Pic back={<><Dusk t={f} move={80} /></>}><Close who="krishna" pose="face1" t={f} n={length} h={960} bank={RED} /></Pic>,
  // I was already bringing it about
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Dusk t={t} move={80} /><circle cx={540} cy={820} r={620} fill="url(#p-glow)" opacity={0.5} /></>}><Fig who="krishna" pose="front" x={540} y={1262} h={interpolate(t, [0, n], [840, 900], held)} tone={GLOW} shadow /></Pic>],
    [103, (t) => <Pic back={<><Sky fill="q-night" /><Stars frame={t} /><Years t={t * 1.6} x={540} y={760} r={350} /></>}><Fig who="krishna" pose="face1" x={540} y={1400} h={640} /><Bank y={1300} frame={t} fill={NIGHT[0]} edge={NIGHT[1]} /></Pic>],
    [170, (t, n) => <Pic back={<Dusk t={t} move={80} />}><Cam s={interpolate(t, [0, n], [1.03, 1.1], held)} cx={540}><Fig who="gandhari" pose="side" x={300} y={1256} h={770} shadow /><Fig who="krishna" pose="turn" flip x={780} y={1256} h={820} shadow /></Cam></Pic>],
  ),
  // By each other's hands
  ({ frame: f }) => <Pic back={<><Shore frame={f} /><Bolt x={880} y={430} s={0.6} o={f % 34 < 7 ? 0.9 : 0} /></>}><Melee t={f + 40} h={720} /></Pic>,
  // Are you guilty of what you didn't stop?
  ({ frame: f }) => <Pic back={<Dusk t={f} move={60} />}><Fig who="gandhari" pose="front" x={210} y={1236} h={620} tone="brightness(.8)" shadow /><Fig who="krishna" pose="back" x={600} y={1320} h={interpolate(f, [0, 91], [860, 880], held)} tilt={1.2 * Math.sin(f / 16)} shadow /></Pic>,
  // Teaser: heaven, refused
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="p-dawn" /><Beams x={540} y={800} frame={t} o={0.7} /><Palace x={540} y={880} s={interpolate(t, [0, n], [0.76, 0.82], held)} frame={t} /></>} front={<>{[[90, 1230, 1.15], [540, 1246, 1.25], [990, 1230, 1.15]].map(([x, y, s], i) => <Cloud key={i} x={x + 14 * Math.sin(t / 24 + i)} y={y} s={s} />)}</>}><Fig who="yudhishthira" pose="back" x={540} y={1262} h={620} /></Pic>],
    [86, (t, n) => <Pic back={<><Sky fill="p-dawn" /><Beams x={800} y={700} frame={t} o={0.6} /><Palace x={800} y={760} s={0.46} frame={t} /><Turf hour="eve" y={1180} path={false} /></>}><Fig who="yudhishthira" pose="side" x={interpolate(t, [0, n], [480, 300], held)} y={1256 + step(t, 0).dy} h={800} tilt={step(t, 0).tilt} shadow /><Petals frame={t} n={20} o={0.7} /></Pic>],
  ),
];
