// Episode 24 in the painted look. Karna the student, Parashurama and Drona are made from SB's own sheets by engine/wardrobe.py.
// The worm is shown, never a wound.
import { interpolate } from "remotion";
import { Cam, Field, Fig, Flakes, GOLD, INK, Range, step, Svg } from "./painted-parts";
import { Armour, Astra, Bolt, Close, cut, Drops, Hall, Hut, Pic, Seated, Sky, Woods, Worm } from "./painted-places";
import { held, type P, ramp } from "./parts";

const EVE: [string, string] = ["#33243a", "#d9945a"], NIGHT: [string, string] = ["#141c40", "#54659c"];
// Karna sits still; his teacher sleeps with his head on Karna's lap. `worm` is how far it has come.
const Lap: React.FC<{ t: number; worm?: number; shake?: number; red?: number }> = ({ t, worm = 0, shake = 0, red = 0 }) => <><Seated who="rest" x={390} y={1160} h={880} dx={shake * Math.sin(t * 2.1)} /><Fig who="asleep" pose="side" x={1010} y={1186} h={690} tilt={-86} /><Svg>{red ? <circle cx={250} cy={1080} r={240} fill="url(#q-red)" opacity={red} /> : null}<Worm x={interpolate(worm, [0, 1], [20, 150])} y={interpolate(worm, [0, 1], [1145, 1092])} s={0.42} turn={-14} frame={t} /></Svg></>;

export const karnasLie: ((p: P) => React.ReactNode)[] = [
  // The worm; then the man who will not move
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="q-eve" /><circle cx={540} cy={900} r={760} fill="url(#p-glow)" opacity={0.5} /><g stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M-60 1250 C160 1080 420 1010 700 1060 C900 1090 1040 1180 1140 1300 V1980 H-60 Z" fill="#a5482c" filter="url(#h-form)" /><path d="M-60 1250 C160 1080 420 1010 700 1060 C900 1090 1040 1180 1140 1300" fill="none" /><path d="M-60 1370 C180 1180 420 1120 700 1170 C900 1200 1040 1300 1140 1420" fill="none" strokeWidth={46} /><path d="M-60 1370 C180 1180 420 1120 700 1170 C900 1200 1040 1300 1140 1420" fill="none" stroke={GOLD} strokeWidth={32} /><path d="M60 1560 C260 1380 480 1330 700 1360 M340 1700 C480 1560 700 1500 940 1560" fill="none" strokeWidth={6} opacity={0.5} /></g><circle cx={820} cy={1030} r={330} fill="url(#q-red)" opacity={0.4 + 0.3 * Math.sin(t / 4)} /></>} front={<Worm x={interpolate(t, [0, n], [470, 590], held)} y={interpolate(t, [0, n], [1010, 985], held)} s={interpolate(t, [0, n], [1.35, 1.6], held)} frame={t * 1.4} turn={-6} />} />],
    [50, (t, n) => <Pic back={<><Woods frame={t} hour="eve" glow={null} move={60} /><circle cx={540} cy={1000} r={900} fill="url(#q-red)" opacity={0.45 + 0.15 * Math.sin(t / 3)} /></>} front={<Drops frame={t} x={270} y={760} w={540} h={420} n={7} />}><Close who="student" pose="face2" t={t} n={n} shake={5} h={980} y={1660} by={1520} bank={EVE} /></Pic>],
  ),
  // Why he must not move
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Woods frame={t} hour="day" glow={[640, 820]} move={60} />}><Cam s={interpolate(t, [0, n], [1, 1.05], held)} cx={540}><Lap t={t} worm={ramp(t, 0, n)} /></Cam></Pic>],
    [97, (t, n) => <Pic back={<><Woods frame={t} hour="day" open glow={[540, 820]} /><Hut x={880} y={1195} s={0.9} /></>}><Fig who="parashurama" pose="front" x={440} y={1262} h={interpolate(t, [0, n], [840, 890], held)} shadow /></Pic>],
  ),
  // The weapon he wants, and the man he wants to beat
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Woods frame={t} hour="night" glow={null} open /><Astra x={620} y={690} s={interpolate(t, [0, n], [0.85, 1.05], held)} frame={t} /></>}><Fig who="student" pose="back" x={300} y={1420} h={880} /></Pic>],
    [75, (t, n) => <Pic back={<><Woods frame={t} hour="eve" glow={[540, 800]} open /></>}><Fig who="arjuna2" pose="turn" flip x={interpolate(t, [0, 16], [900, 800], held)} y={1262} h={820} shadow /><Fig who="student" pose="side" x={interpolate(t, [0, 16], [180, 280], held)} y={1262} h={830} shadow /></Pic>],
  ),
  // His first teacher said no
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Hall frame={t} hour="day" />}><Fig who="student" pose="side" x={270} y={1256} h={800} shadow /><Fig who="drona" pose="turn" x={780} y={1262} h={820} tilt={1.6 * Math.sin(t / 5)} shadow /></Pic>],
    [71, (t, n) => <Pic back={<Hall frame={t} hour="day" />}><Close who="drona" pose="face4" t={t} n={n} bank={EVE} /></Pic>],
    [105, (t, n) => <Pic back={<><Sky fill="p-cold" /><Range top={420} /><Field fill="p-snow" /></>}><Fig who="sage" pose="front" x={540} y={1256} h={interpolate(t, [0, n], [780, 830], held)} tone="saturate(.7) brightness(.95)" shadow /><Flakes frame={t} n={110} /></Pic>],
    [182, (t, n) => <Pic back={<Hall frame={t} hour="day" />}><Fig who="drona" pose="back" x={800} y={1240} h={760} shadow /><Fig who="student" pose="side" flip x={interpolate(t, [0, n], [430, 260], held)} y={1262 + step(t, 0).dy} h={820} tilt={step(t, 0).tilt} shadow /></Pic>],
  ),
  // So he came here, and lied
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Sky fill="p-dusk" /><Range top={440} warm move={t * 1.2} /><Field fill="p-earth" move={t * 5} /></>}><Fig who="student" pose="side" x={interpolate(t, [0, n], [380, 560], held)} y={1256 + step(t * 1.4, 0).dy} h={820} tilt={2 + step(t * 1.4, 0).tilt} shadow /></Pic>],
    [71, (t, n) => <Pic back={<><Woods frame={t} hour="eve" open glow={[300, 860]} /><Hut x={860} y={1195} s={0.95} hour="eve" /></>} front={<rect x={540} y={-60} width={640} height={1360} fill="#160a1c" opacity={0.5 * ramp(t, 4, 24)} />}><Close who="student" pose="face1" t={t} n={n} bank={EVE} /></Pic>],
  ),
  // The teacher grows fond of him
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Woods frame={t} open glow={[540, 820]} /><Hut x={880} y={1195} s={0.9} /></>}><Fig who="parashurama" pose="turn" x={330} y={1262} h={820} shadow /><Fig who="student" pose="turn" flip x={740} y={1262} h={800} shadow /></Pic>],
    [57, (t, n) => <Pic back={<><Woods frame={t} hour="night" glow={null} open /><Astra x={540} y={720} s={0.72} frame={t} lit={ramp(t, 0, 10)} /></>}><Fig who="parashurama" pose="side" x={170} y={1262} h={820} shadow /><Fig who="student" pose="side" flip x={880} y={1262} h={800} tone="drop-shadow(0 0 20px #ffb35a)" shadow /></Pic>],
  ),
  // He wakes
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Woods frame={t} hour="eve" glow={[640, 820]} move={60} />}><Cam s={interpolate(t, [0, n], [1.15, 1.4], held)} cx={330}><Lap t={t} worm={1} shake={3} red={0.5 + 0.4 * ramp(t, 0, 50)} /></Cam></Pic>],
    [73, (t, n) => <Pic back={<><Woods frame={t} hour="eve" glow={null} move={60} /><circle cx={540} cy={900} r={760} fill="url(#q-red)" opacity={0.5} /></>}><Close who="parashurama" pose="face4" t={t} n={n} shake={t < 10 ? 12 : 0} h={960} bank={EVE} /></Pic>],
  ),
  // Tell me the truth
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Woods frame={t} hour="night" glow={null} move={60} /><Bolt x={860} y={560} s={0.9} o={t % 26 < 8 ? 1 : 0.12} /></>}><Close who="parashurama" pose="face2" t={t} n={n} shake={5} h={960} bank={NIGHT} /></Pic>],
    [72, (t, n) => <Pic back={<Woods frame={t} hour="night" glow={[540, 700]} move={60} />}><Fig who="parashurama" pose="side" flip x={770} y={1262} h={900} shadow /><Seated who="rest" x={300} y={1240} h={760} /></Pic>],
  ),
  // On the ground, shaking
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Woods frame={t} hour="night" glow={null} move={60} /><ellipse cx={560} cy={1262} rx={430} ry={26} fill="#060a1e" opacity={0.6} /></>}><Fig who="parashurama" pose="front" x={620} y={1190} h={960} tone="brightness(.14)" /><Fig who="rest" pose="side" x={190 + 5 * Math.sin(t * 2.2)} y={1212} h={760} tilt={84 + Math.sin(t * 1.7)} /></Pic>],
    [77, (t, n) => <Pic back={<><Woods frame={t} hour="night" glow={null} move={60} /><Astra x={860} y={620} s={0.42} frame={t} lit={0.9} /></>}><Close who="student" pose="face3" t={t} n={n} shake={6} h={940} bank={NIGHT} /></Pic>],
  ),
  // You will forget it. Go
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<><Woods frame={t} hour="night" glow={null} open /><Astra x={760} y={760} s={0.7} frame={t} lit={1 - ramp(t, 14, 60)} /></>}><Fig who="parashurama" pose="face2" x={330} y={1360} h={interpolate(t, [0, n], [760, 800], held)} /><Svg><path d="M-60 1290 H1140 V1980 H-60 Z" fill={NIGHT[0]} stroke={INK} strokeWidth={5} /></Svg></Pic>],
    [87, (t, n) => <Pic back={<><Sky fill="h-war" /><circle cx={540} cy={820} r={300} fill="#ffc56b" /><path d="M-60 1180 C260 1150 760 1200 1140 1160 V1980 H-60 Z" fill="#3a1d28" stroke={INK} strokeWidth={5} /></>}><Fig who="arjuna2" pose="side" flip x={820} y={1250} h={800} tone="brightness(.12)" /><Fig who="karna" pose="side" x={260} y={1250} h={820} tone="brightness(.12)" /></Pic>],
    [138, (t, n) => <Pic back={<><Woods frame={t} hour="eve" open glow={[240, 820]} /><Hut x={900} y={1195} s={0.9} hour="eve" /></>}><Fig who="parashurama" pose="back" x={800} y={1230} h={760} shadow /><Fig who="student" pose="back" x={interpolate(t, [0, n], [420, 260], held)} y={1262 + step(t, 0).dy} h={interpolate(t, [0, n], [800, 700], held)} tilt={step(t, 0).tilt} shadow /></Pic>],
  ),
  // Does one lie cancel everything?
  ({ frame: f }) => <Pic back={<><Woods frame={f} hour="night" glow={null} open /><g opacity={0.9}><Astra x={540} y={640} s={0.95} frame={f} lit={0.55 + 0.4 * Math.sin(f / 6)} /></g></>}><Fig who="student" pose="front" x={540} y={1262} h={interpolate(f, [0, 108], [700, 740], held)} tone="brightness(.85)" shadow /></Pic>,
  // Teaser: a god in disguise, and the golden armour
  ({ frame: f, length }) => cut(f, length,
    [0, (t, n) => <Pic back={<Hall frame={t} hour="eve" />}><Fig who="indra" pose="front" x={interpolate(t, [0, n], [540, 552], held)} y={1262} h={860} o={0.5 * ramp(t, 20, 50)} tone="brightness(.15)" /><Fig who="brahmin" pose="front" x={540} y={1262} h={740} shadow /></Pic>],
    [92, (t, n) => <Pic back={<><Hall frame={t} hour="eve" /><Armour x={640} y={860} s={interpolate(t, [0, n], [1.1, 1.3], held)} frame={t} /></>}><Fig who="brahmin" pose="side" x={170} y={1262} h={740} shadow /></Pic>],
  ),
];
