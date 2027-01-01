// Episode 20, in the paper-cut look. Frame numbers follow the narration.
import { PAPER, Sheet } from "../Paper";
import { Arrow, BigArm, BigHand, Bow, Cloud, ease, Elephant, Figure, Fire, Floor, Hill, mix, pop, PRAY, ramp, Rama, Ravana, Shape, Sita, SKIN, smooth, Throne, to, Tower, Vanara, Vibhishana, Vista, Wall, Waves, type XY } from "./paper-parts";
import type { P } from "./parts";

const { cream, coral, blush, brick, gold, plum, sea, teal, night, deep, bark } = PAPER;

const BEAT = 20; // frames between two blows by the same guard
// Club angle: 0 is raised high, 1 is the blow. The blow lands when (f - at) is a multiple of BEAT.
const swing = (f: number, at: number) => { const t = ((((f - at) % BEAT) + BEAT) % BEAT) / BEAT; return t < 0.12 ? 1 - 0.12 * (t / 0.12) : t < 0.68 ? 0.88 * (1 - smooth((t - 0.12) / 0.56)) : t < 0.8 ? 0 : ((t - 0.8) / 0.2) ** 2; };
const since = (f: number, at: number) => ((((f - at) % BEAT) + BEAT) % BEAT);

const Burst: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => t > 7 ? null : (
  <g transform={`translate(${x} ${y}) rotate(${t * 6}) scale(${s * (0.75 + 0.5 * ramp(t, 0, 3)) * (1 - ramp(t, 4, 8))})`}>
    {[[cream, 92, 40], [gold, 62, 26]].map(([c, a, b], k) => <path key={k} d={Array.from({ length: 18 }, (_, i) => { const r = i % 2 ? (b as number) : (a as number), g = (i * Math.PI) / 9; return `${i ? "L" : "M"}${r * Math.cos(g)} ${r * Math.sin(g)}`; }).join(" ") + "Z"} fill={c as string} />)}
  </g>
);

// A guard about 220 high, feet at (x, y), facing right.
const Guard: React.FC<{ x: number; y: number; s?: number; flip?: boolean; blow?: number; coat: string; cap: string; skin?: string; lean?: number; hat?: number; hold?: "club" | "sticks" | "horn" }> = ({ x, y, s = 1, flip, blow = 0, coat, cap, skin = "#a4602f", lean = 0, hat = 0, hold = "club" }) => (
  <Sheet transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${lean})`}>
    <path d="M-30 -62 L-40 0 H-8 L0 -50 L10 0 H42 L30 -62 Z" fill={plum} />
    <path d="M-34 -150 C-20 -164 20 -164 34 -150 L46 -46 C20 -34 -20 -34 -46 -46 Z" fill={coat} /><path d="M-41 -92 L41 -92 L43 -74 L-43 -74 Z" fill={cream} />
    <g transform={`translate(${-18 * hat} ${-70 * hat}) rotate(${-34 * hat} 0 -215)`}><path d="M-34 -204 C-40 -250 38 -254 34 -204 Z" fill={cap} /><circle cx={2} cy={-238} r={8} fill={cream} /></g>
    <circle cy={-184} r={30} fill={skin} /><path d="M-31 -196 C-20 -206 20 -206 31 -196 L29 -186 C18 -194 -18 -194 -29 -186 Z" fill={cap} opacity={1 - hat} />
    <circle cx={14} cy={-184} r={5} fill={cream} /><path d="M6 -168 C14 -174 24 -172 32 -178 C30 -164 16 -158 6 -168 Z" fill={plum} />
    {hold === "club" ? <g transform={`translate(8 -138) rotate(${-128 + 122 * blow})`}><path d="M0 -10 L74 -10 L74 12 L0 14 Z" fill={skin} /><path d="M58 -7 L96 -8 L186 -27 C206 -26 206 28 186 29 L96 10 L58 9 Z" fill={gold} /><path d="M128 -15 L140 -17 L140 19 L128 17 Z M160 -21 L172 -24 L172 26 L160 23 Z" fill={brick} /></g> : null}
    {hold === "sticks" ? [0, 1].map((k) => <g key={k} transform={`translate(${-6 + 22 * k} -138) rotate(${18 + 26 * (k ? blow : 1 - blow)})`}><path d="M0 -9 H58 V11 H0 Z" fill={skin} /><path d="M50 -4 H110 V6 H50 Z" fill={cream} /><circle cx={112} cy={1} r={10} fill={cream} /></g>) : null}
    {hold === "horn" ? <g transform={`translate(26 -170) rotate(${-26 - 8 * blow})`}><path d="M0 -6 C60 -8 100 -14 150 -52 C176 -20 178 26 156 52 C110 16 60 8 0 8 Z" fill={gold} /><path d="M150 -52 C176 -20 178 26 156 52 C146 24 144 -22 150 -52 Z" fill={brick} /><path d="M-22 34 L36 4 L44 18 L-12 52 Z" fill={skin} /></g> : null}
  </Sheet>
);

// The giant's face, 760 high, centre at (0, 0). breath: 0 in, 1 out. open: eyes. look: where they point. brow: -1 sad, 1 angry. laugh: mouth.
type Look = { breath?: number; blown?: number; open?: number; look?: XY; brow?: number; laugh?: number };
const Face: React.FC<Look> = ({ breath = 0, blown = 0, open = 0, look = [0, 0], brow = 0, laugh = 0 }) => {
  const curls = Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (0.94 + (1.12 * i) / 12); return [345 * Math.cos(a), 60 + 440 * Math.sin(a)]; });
  return (
    <>
      <Sheet>{curls.map(([a, b], i) => <circle key={i} cx={a} cy={b} r={96} fill={plum} />)}<rect x={-330} y={-250} width={660} height={420} rx={150} fill={plum} /></Sheet>
      {[-1, 1].map((k) => <Sheet key={k} transform={`scale(${k} 1)`}><path d="M286 -70 C372 -130 408 -20 372 70 C352 122 310 120 288 84 Z" fill={coral} /><path d="M312 -38 C358 -66 368 6 346 54 C334 78 316 72 308 54 Z" fill={brick} /><g transform={`rotate(${3 * Math.sin(breath * 3)} 344 104)`}><circle cx={346} cy={156} r={48} fill="none" stroke={gold} strokeWidth={22} /><circle cx={346} cy={206} r={17} fill={sea} /></g></Sheet>)}
      <Sheet><path d="M-300 -110 C-316 -330 -170 -384 0 -384 C170 -384 316 -330 300 -110 C306 40 296 160 236 252 C166 346 76 374 0 374 C-76 374 -166 346 -236 252 C-296 160 -306 40 -300 -110 Z" fill={coral} /></Sheet>
      {[-1, 1].map((k) => <path key={k} transform={`scale(${k} 1)`} d="M120 96 C190 60 262 74 284 110 C276 186 236 240 176 244 C124 226 104 150 120 96 Z" fill={blush} opacity={0.75} />)}
      <Sheet><path d="M-292 -196 C-190 -262 190 -262 292 -196 L284 -276 L226 -318 L196 -286 L132 -356 L96 -308 L0 -428 L-96 -308 L-132 -356 L-196 -286 L-226 -318 L-284 -276 Z" fill={gold} /><path d="M-286 -214 C-190 -276 190 -276 286 -214" fill="none" stroke={brick} strokeWidth={10} strokeDasharray="1 24" strokeLinecap="round" /><path d="M0 -368 L34 -312 L0 -262 L-34 -312 Z" fill={sea} /></Sheet>
      {[-1, 1].map((k) => (
        <g key={k} transform={`scale(${k} 1)`}>
          <Sheet><path d="M62 -22 C72 -96 236 -104 252 -14 C232 54 92 58 62 -22 Z" fill={blush} /></Sheet>
          {open < 0.08 ? <><path d="M66 -8 C104 58 208 60 248 -4" fill="none" stroke={plum} strokeWidth={17} strokeLinecap="round" />
          <path d="M92 34 L76 62 M132 52 L124 84 M178 54 L184 86 M220 32 L238 58" stroke={plum} strokeWidth={13} strokeLinecap="round" /></> : (
            <g transform={`translate(157 -14) scale(1 ${open})`}><path d="M-90 6 C-50 -66 50 -66 90 2 C50 58 -50 58 -90 6 Z" fill={cream} /><circle cx={34 * look[0] * k} cy={14 * look[1]} r={41} fill={gold} /><circle cx={34 * look[0] * k} cy={14 * look[1]} r={22} fill={plum} /><circle cx={34 * look[0] * k - 9 * k} cy={14 * look[1] - 11} r={8} fill={cream} /><path d="M-94 8 C-50 -72 50 -72 94 2" fill="none" stroke={plum} strokeWidth={17} strokeLinecap="round" /></g>
          )}
          <Sheet transform={`rotate(${-15 * brow} 160 -120) translate(0 ${-22 * Math.max(0, open - 0.6) - 14 * laugh})`}><path d={`M44 -104 C100 -${170 + 6 * breath} 220 -172 282 -112 C262 -98 250 -104 236 -90 C222 -108 206 -106 196 -92 C180 -112 160 -110 150 -96 C132 -114 112 -110 102 -92 C84 -106 60 -96 44 -104 Z`} fill={plum} /></Sheet>
        </g>
      ))}
      <Sheet transform={`translate(0 262) scale(${1 + 0.12 * blown + 0.28 * laugh} ${0.8 + 0.25 * breath + 0.75 * blown + 0.95 * laugh})`}><path d="M-104 -34 C-60 -62 60 -62 104 -34 C100 46 48 78 0 78 C-48 78 -100 46 -104 -34 Z" fill={night} /><path d="M-62 38 C-30 14 30 14 62 38 C40 72 -40 72 -62 38 Z" fill={brick} /><path d="M-86 -10 L-72 -58 L-52 -14 Z M86 -10 L72 -58 L52 -14 Z" fill={cream} transform="scale(1 -1) translate(0 -12)" /></Sheet>
      {[-1, 1].map((k) => <Sheet key={k} transform={`scale(${k} 1) rotate(${-4 * breath - 11 * blown - 15 * laugh} 0 196)`}><path d="M0 172 C70 146 150 160 212 206 C262 244 312 212 308 150 C352 238 292 318 196 304 C120 292 50 254 0 226 Z" fill={plum} /></Sheet>)}
      <Sheet><path d="M-44 -72 C-50 6 -122 56 -116 118 C-110 172 -52 160 0 172 C52 160 110 172 116 118 C122 56 50 6 44 -72 C20 -88 -20 -88 -44 -72 Z" fill={blush} /></Sheet>
      {[-1, 1].map((k) => <ellipse key={k} cx={50 * k} cy={136} rx={23 + 6 * breath + 5 * blown} ry={14 + 5 * breath} fill={plum} />)}
    </>
  );
};

// A curl of paper breath, unrolling as t goes from 0 to 1.
const Breath: React.FC<{ x: number; y: number; s: number; t: number; turn: number; c: string }> = ({ x, y, s, t, turn, c }) => t <= 0 ? null : (
  <Sheet transform={`translate(${x} ${y}) rotate(${turn}) translate(${120 * t} 0) scale(${s})`} o={1 - ramp(t, 0.82, 1)}><path d="M0 0 C70 -40 150 -34 200 0 C240 30 230 84 188 84 C156 84 148 44 178 42" fill="none" stroke={c} strokeWidth={12} strokeLinecap="round" strokeDasharray="460" strokeDashoffset={460 * (1 - ramp(t, 0, 0.6))} /></Sheet>
);

// The giant on his feet at (x, y), about 1000 high. hands: where each goes, counted from the feet.
const Giant: React.FC<{ x: number; y: number; s?: number; flip?: boolean; lean?: number; tilt?: number; face?: Look; hands?: [XY, XY]; kinds?: ["open" | "point" | "fist", "open" | "point" | "fist"]; hold?: [React.ReactNode, React.ReactNode]; walk?: number; garland?: boolean }> = ({ x, y, s = 1, flip, lean = 0, tilt = 0, face = {}, hands = [[-330, -290], [330, -290]], kinds = ["fist", "fist"], hold = [], walk = 0, garland }) => {
  const st = 34 * Math.sin(walk), arm = (i: 0 | 1) => <BigArm from={[i ? 226 : -226, -610]} hand={hands[i]} len={[196, 186]} w={92} skin={coral} side={i ? 1 : -1} kind={kinds[i]} hold={hold[i]} />;
  return (
    <g transform={`translate(${x} ${y - Math.abs(st) * 0.35 * s}) scale(${flip ? -s : s} ${s}) rotate(${lean})`}>
      <Sheet>{[-1, 1].map((k) => <g key={k} transform={`translate(${st * k} 0)`}><path d={`M${136 * k - 78} -330 H${136 * k + 78} L${146 * k + 62} -40 H${146 * k - 62} Z`} fill={teal} /><ellipse cx={156 * k} cy={-32} rx={100} ry={40} fill={coral} /><path d={`M${146 * k - 66} -84 H${146 * k + 66}`} stroke={gold} strokeWidth={24} /></g>)}<path d="M-216 -350 L-170 -190 H170 L216 -350 Z" fill={teal} /><path d="M-54 -330 L-66 -130 L0 -96 L66 -130 L54 -330 Z" fill={brick} /></Sheet>
      <Sheet><path d="M-250 -640 C-200 -724 200 -724 250 -640 C296 -520 286 -400 220 -318 C120 -276 -120 -276 -220 -318 C-286 -400 -296 -520 -250 -640 Z" fill={gold} />{[-560, -506, -452, -398].map((v, i) => <path key={v} d={`M${-226 - (i % 2) * 14} ${v} Q0 ${v + 50} ${226 + (i % 2) * 14} ${v}`} fill="none" stroke={brick} strokeWidth={12} strokeDasharray="1 34" strokeLinecap="round" />)}</Sheet>
      <Sheet><path d="M-232 -352 C-120 -304 120 -304 232 -352 L222 -298 C120 -252 -120 -252 -222 -298 Z" fill={brick} /><circle cy={-296} r={38} fill={gold} /><circle cy={-296} r={18} fill={sea} /></Sheet>
      {garland ? <Sheet>{Array.from({ length: 15 }, (_, i) => { const a = (Math.PI * i) / 14; return <circle key={i} cx={-196 * Math.cos(a)} cy={-640 + 250 * Math.sin(a)} r={24} fill={i % 2 ? cream : blush} />; })}</Sheet> : null}
      {arm(0)}
      <g transform={`translate(0 -790) rotate(${tilt} 0 120) scale(.46)`}><Face {...face} /></g>
      {arm(1)}
    </g>
  );
};
// His spear: all black iron, held at (0, 0).
const Spear: React.FC<{ turn?: number; s?: number }> = ({ turn = 0, s = 1 }) => <g transform={`rotate(${turn}) scale(${s})`}><path d="M-15 520 L-15 -470 H15 L15 520 Z" fill="#170a16" /><path d="M0 -690 C70 -590 66 -520 20 -458 H-20 C-66 -520 -70 -590 0 -690 Z" fill="#170a16" /><path d="M0 -650 V-480" stroke={gold} strokeWidth={8} strokeLinecap="round" /><path d="M-28 -440 H28 V-412 H-28 Z M-22 -396 H22 V-380 H-22 Z" fill={gold} /></g>;

// The giant asleep on his golden bed, feet on the left. breath: 0 in, 1 out. press: how far the belly is pushed in.
const Sleeper: React.FC<{ breath: number; press?: number }> = ({ breath, press = 0 }) => {
  const h = 330 + 26 * breath - 60 * press;
  return (
    <>
      <Sheet><path d="M30 1500 H1050 V1580 H30 Z" fill={gold} /><path d="M70 1580 h70 l-14 120 h-42 Z M940 1580 h70 l-14 120 h-42 Z" fill={gold} /><path d="M60 1540 H1020" stroke={brick} strokeWidth={13} strokeDasharray="1 34" strokeLinecap="round" /><path d="M640 1504 C640 1420 1060 1400 1066 1504 Z" fill={cream} /></Sheet>
      <Sheet><path d="M92 1504 C60 1470 62 1376 104 1330 C132 1306 160 1330 158 1372 L176 1504 Z" fill={blush} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={82 + 15 * i} cy={1352 - 17 * i + (i === 3 ? 6 : 0)} r={16 + 2 * i} fill={blush} />)}</Sheet>
      <Sheet><path d="M150 1504 C140 1420 220 1372 330 1380 L460 1504 Z" fill={teal} /></Sheet>
      <Sheet><path d={`M250 1504 C250 ${1504 - h * 0.7} 330 ${1504 - h} 470 ${1504 - h} C610 ${1504 - h} 700 ${1504 - h * 0.72} 716 1504 Z`} fill={gold} />{[0.78, 0.55, 0.32].map((k, i) => <path key={k} d={`M${300 - 14 * i} ${1504 - h * k + 20} Q470 ${1504 - h * k - 64 * k} ${650 + 16 * i} ${1504 - h * k + 20}`} fill="none" stroke={brick} strokeWidth={12} strokeDasharray="1 34" strokeLinecap="round" />)}</Sheet>
      <g transform={`translate(806 ${1326 - 6 * breath}) rotate(76) scale(.46)`}><Face breath={breath} /></g>
      <Sheet><path d={`M676 1440 Q676 ${1504 - h * 0.86} 540 ${1504 - h * 0.93}`} fill="none" stroke={coral} strokeWidth={74} strokeLinecap="round" /><path d={`M600 ${1504 - h * 0.905} L566 ${1504 - h * 0.92}`} stroke={gold} strokeWidth={84} /><g transform={`translate(530 ${1504 - h * 0.93}) rotate(186)`}><BigHand w={72} kind="open" skin={coral} side={1} /></g></Sheet>
    </>
  );
};
const BED = <Sheet><path d="M36 1270 C30 1180 150 1150 250 1180 L830 1180 C930 1150 1050 1180 1044 1270 L1052 1560 H28 Z" fill={gold} /><path d="M70 1300 V1540 M1010 1300 V1540" stroke={brick} strokeWidth={14} strokeDasharray="1 34" strokeLinecap="round" /></Sheet>;
const BLANKET = <Sheet><path d="M-60 1960 V1600 C60 1500 240 1508 330 1536 C450 1572 630 1572 750 1536 C840 1508 1020 1500 1140 1600 V1960 Z" fill={brick} /><path d="M-60 1640 C60 1540 240 1548 330 1576 C450 1612 630 1612 750 1576 C840 1548 1020 1540 1140 1640" fill="none" stroke={gold} strokeWidth={12} /><path d="M-60 1690 C60 1590 240 1598 330 1626 C450 1662 630 1662 750 1626 C840 1598 1020 1590 1140 1690" fill="none" stroke={cream} strokeWidth={11} strokeDasharray="1 32" strokeLinecap="round" /></Sheet>;
// A round window cut in the paper, showing someone who is elsewhere.
const Medal: React.FC<{ x: number; y: number; r: number; t: number; c?: string; children: React.ReactNode }> = ({ x, y, r, t, c = sea, children }) => t <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${t})`}><Sheet><circle r={r + 18} fill={gold} /><circle r={r} fill={c} /></Sheet><clipPath id="medal"><circle r={r} /></clipPath><g clipPath="url(#medal)">{children}</g></g>;

const FUR = [bark, "#94532c", "#5f2d1c"], CLOTH = [coral, sea, gold];

export const kumbhakarnaFights: ((p: P) => React.ReactNode)[] = [
  // Hook: they club him, drum at him and blow horns; one snore sends them flying. "He sleeps on." begins at QUIET.
  (p) => {
    const f = p.frame, QUIET = 50, out = smooth(ramp(f, QUIET + 2, QUIET + 14)), still = Math.min(f, QUIET - 6);
    const breath = 0.5 - 0.5 * Math.cos((2 * Math.PI * f) / 50), k = (at: number) => (f < QUIET ? swing(f, at) : swing(QUIET - 6, at) * (1 - out));
    const jolt = f < QUIET ? 9 * Math.exp(-since(f, 0) / 3) - 9 * Math.exp(-since(f, 10) / 3) : 0, press = f < QUIET ? 0.018 * Math.exp(-since(f, 5) / 3) : 0;
    const zoom = 1.0 + 0.0009 * f + 0.05 * Math.exp(-f / 4), fly = smooth(ramp(f, QUIET + 6, QUIET + 34));
    return (
      <g transform={`translate(540 1200) scale(${zoom}) translate(-540 -1200)`}>
        {BED}
        <g transform={`translate(${540 + jolt} ${1168 + 8 * breath}) scale(${1 + 0.012 * breath + press * 0.4} ${1 + 0.014 * breath - press})`}><Face breath={breath} blown={out * (0.75 + 0.25 * Math.sin(f / 1.5))} /></g>
        <Guard x={286 - 250 * fly} y={876 - 60 * Math.sin(Math.PI * fly) + 40 * fly} s={0.86} coat={cream} cap={brick} skin="#c4824c" blow={k(5)} lean={-26 * fly} hat={fly} />
        {f < QUIET ? <Burst x={452} y={862} t={since(f, 5)} s={0.8} /> : null}
        {BLANKET}
        <Guard x={112 - 150 * fly} y={1484 - 60 * Math.sin(Math.PI * fly)} s={1.3} coat={teal} cap={gold} blow={k(0)} lean={-30 * fly} hat={0.8 * fly} />
        <Guard x={968 + 150 * fly} y={1484 - 60 * Math.sin(Math.PI * fly)} s={1.3} flip coat={brick} cap={sea} skin="#8a4a2a" blow={k(10)} lean={-30 * fly} hat={0.8 * fly} />
        {f < QUIET ? <><Burst x={326} y={1290} t={since(f, 0)} /><Burst x={754} y={1290} t={since(f, 10)} /></> : null}
        <Guard x={232 - 50 * fly} y={1850} s={1.35} coat={sea} cap={cream} skin="#8a4a2a" hold="horn" blow={Math.abs(Math.sin(still / 4))} lean={-14 * fly} />
        <Sheet transform="translate(742 1760)"><path d="M-104 -60 L104 -60 L82 90 L-82 90 Z" fill={teal} /><path d="M-100 -34 L-60 84 L-24 -34 L16 84 L52 -34 L84 74" fill="none" stroke={gold} strokeWidth={9} /><ellipse cy={-60} rx={108} ry={30} fill={cream} /></Sheet>
        <Guard x={894 + 40 * fly} y={1850} s={1.35} flip coat={gold} cap={teal} skin="#c4824c" hold="sticks" blow={f < QUIET ? swing(f, 0) : 0.4} lean={-12 * fly} />
        {[-1, 1].map((k) => <g key={k} transform={`translate(540 0) scale(${k} 1)`}>{([[1336, -30, 3, cream, 1], [1386, -16, 0, cream, 1.35], [1428, -8, 5, cream, 0.95], [1474, 4, 2, cream, 1.2]] as const).map(([y, turn, late, c, s]) => <Breath key={y} x={262} y={y} s={s} turn={turn} c={c} t={ramp(f, QUIET + 3 + late, QUIET + 26 + late)} />)}</g>)}
      </g>
    );
  },
  // A city ringed by fires; a king on his tower; a giant asleep in his cave.
  (p) => {
    const f = p.frame, king = pop(f, 50), cave = ease(f, 88, 100), br = 0.5 - 0.5 * Math.cos(f / 8), puff = ((f + 6) % 50) / 50;
    const fires: [number, number, number][] = [[540, 1700, 1.15], [330, 1680, 1.1], [750, 1680, 1.1], [130, 1630, 1], [950, 1630, 1], [440, 1845, 1.3], [660, 1845, 1.3], [210, 1810, 1.25], [880, 1810, 1.25]];
    return (
      <g transform={`translate(540 1300) scale(${1.02 + 0.0005 * f}) translate(-540 -1300)`}>
        <Vista sky={teal}><circle cx={250} cy={800} r={92} fill={cream} /><circle cx={286} cy={778} r={84} fill={teal} /></Vista>
        <Hill d="M250 1500 C330 1050 480 730 720 690 C960 700 1080 960 1160 1220 V1500 Z" c="#4d2338" />
        <g opacity={cave}><Sheet><path d="M500 1180 C500 840 610 780 745 780 C890 780 1000 850 1000 1180 Z" fill="#ffd98c" /></Sheet><g transform="translate(750 1000) rotate(76) scale(.42)"><Face breath={br} /></g>
          {[0, 1, 2].map((i) => <path key={i} d={`M${530 - 90 * puff} ${965 + 34 * i} q-40 -24 -80 0 t-80 0`} fill="none" stroke={cream} strokeWidth={9} strokeLinecap="round" opacity={Math.sin(Math.PI * puff)} />)}</g>
        <Tower x={80} y={1420} w={104} h={210} c={plum} roof={coral} /><Tower x={960} y={1420} w={120} h={250} c={plum} roof={coral} /><Tower x={565} y={1420} w={110} h={200} c={brick} />
        {king > 0 ? <Ravana x={300} y={1220 + 60 * (1 - king)} s={0.72 * king} head={{ look: 1, brow: -0.4, mouth: "open", talk: Math.abs(Math.sin(f / 3)) }} hands={f > 86 ? [[-96, -238], [170, -440]] : [[-60, -330], [60, -330]]} kinds={["open", f > 86 ? "point" : "open"]} /> : null}
        <Tower x={300} y={1420} w={230} h={230} c={brick} roof={brick} flat lit={1} />
        <Wall x={-40} y={1520} w={1160} h={150} c={coral} /><Sheet><path d="M460 1520 V1430 C460 1370 620 1370 620 1430 V1520 Z" fill={plum} /></Sheet>
        <Hill d="M-60 1520 C200 1470 880 1470 1140 1520 V1990 H-60 Z" c={deep} />
        {fires.map(([x, y, k], i) => { const t = pop(f, 4 + 5 * i); return t > 0 ? <g key={i}><Vanara x={x + (i % 2 ? 92 : -92) * k} y={y + 14} s={0.5 * k * t} flip={i % 2 === 1} fur={FUR[i % 3]} cloth={CLOTH[i % 3]} /><Fire x={x} y={y} s={0.8 * k * t} frame={f + 7 * i} /></g> : null; })}
      </g>
    );
  },
  // Who he is: his size, his brother the king, his months of sleep.
  (p) => {
    const f = p.frame, br = 0.5 - 0.5 * Math.cos(f / 9), come = ease(f, 48, 72);
    return (
      <g transform={`translate(540 1300) scale(${1.0 + 0.0004 * f}) translate(-540 -1300)`}>
        {Array.from({ length: 6 }, (_, i) => { const t = pop(f, 92 + 9 * i), a = Math.PI * (0.9 - 0.16 * i), x = 540 + 372 * Math.cos(a), y = 1010 - 290 * Math.sin(a); return t > 0 ? <Sheet key={i} transform={`translate(${x} ${y}) scale(${t})`}><circle r={52} fill={cream} /><circle cx={[-30, 0, 0, 0, 0, 30][i]} r={[48, 0, 0, 0, 0, 48][i]} fill={night} /><circle cx={-12} cy={-10} r={9} fill="#f1d9a6" /><circle cx={14} cy={14} r={6} fill="#f1d9a6" /></Sheet> : null; })}
        <Floor y={1660} />
        <Sleeper breath={br} />
        <Guard x={960} y={1700} s={0.8} flip coat={sea} cap={cream} hold="horn" blow={Math.abs(Math.sin(f / 5))} />
        <Ravana x={mix(-260, 214, come)} y={1810} s={0.98} walk={come < 1 ? f / 3 : 0} head={{ look: 1, brow: 0.2 }} hands={come < 1 ? undefined : [[-96, -238], [150, -380]]} />
      </g>
    );
  },
  // Elephants walk on him; his eyes open; he looks at us.
  (p) => {
    const f = p.frame, CUT = 97, br = 0.5 - 0.5 * Math.cos(f / 9);
    if (f < CUT) {
      const a = ease(f, 4, 78), up = (t: number): [number, number, number] => { const x = mix(-260, 560, t), rise = smooth(ramp(x, 60, 400)); return [x, 1500 - 322 * rise, x > 60 && x < 400 ? -24 * Math.sin((Math.PI * (x - 60)) / 340) : 0]; };
      const stomp = ramp(f, 58, 62) * Math.abs(Math.sin(f / 4)), [x1, y1, r1] = up(a), [x2, y2, r2] = up(ease(f, 26, 118));
      return (
        <g transform={`translate(${540 + 4 * stomp} ${1300 + 8 * stomp}) scale(${1.02 + 0.0012 * f}) translate(-540 -1300)`}>
          <Floor y={1660} /><Sleeper breath={0.4 * br} press={stomp * 0.6} />
          <Elephant x={x2 - 40} y={y2 + 26 * stomp} s={0.86} walk={f / 4} turn={r2} cloth={teal} /><Elephant x={x1} y={y1 + 30 * stomp} s={0.98} walk={f / 4 + 1} turn={r1} trunk={ease(f, 60, 70)} />
          <Guard x={910} y={1790} s={1.2} flip coat={gold} cap={teal} skin="#c4824c" blow={swing(f, 0)} />
        </g>
      );
    }
    const t = f - CUT, open = t < 5 ? 0 : t < 9 ? 0.5 * ramp(t, 5, 9) : t < 12 ? 0.2 : 0.2 + 0.8 * ramp(t, 12, 16), side = ease(f, 126, 132) - 2 * ease(f, 146, 152), fall = ramp(t, 12, 34), jolt = t > 12 ? 14 * Math.exp(-(t - 12) / 4) * Math.sin(t * 2) : 0;
    return (
      <g transform={`translate(540 1200) scale(${1.08 + 0.0016 * t}) translate(-540 -1200)`}>
        {BED}<g transform={`translate(${540 + jolt} 1168)`}><Face breath={0.2} open={open} look={[side, 0]} brow={-0.5 * ramp(f, 128, 134)} /></g>{BLANKET}
        {fall < 1 ? <><Elephant x={mix(150, -260, fall)} y={1650 - 420 * Math.sin(Math.PI * Math.min(1, fall * 0.9))} s={0.8} flip walk={f / 2} turn={-70 * fall} trunk={1} cloth={teal} /><Elephant x={mix(930, 1340, fall)} y={1650 - 420 * Math.sin(Math.PI * Math.min(1, fall * 0.9))} s={0.8} walk={f / 2} turn={-70 * fall} trunk={1} /></> : null}
      </g>
    );
  },
  // Ravana carries Sita off in his flying car; Rama's army is at the walls.
  (p) => {
    const f = p.frame, CUT = 108;
    if (f < CUT) {
      const go = ramp(f, 0, CUT), near = ease(f, 82, 92), x = mix(330, 620, go), y = 1390 - 90 * go + 8 * Math.sin(f / 7), z = 1.12 + 0.62 * near, call = Math.sin(f / 5);
      return (
        <>
          <Vista sky="#f0a24c"><circle cx={760} cy={860} r={170} fill="#ffd98c" /></Vista>
          <Cloud x={200 - 0.8 * f} y={800} s={0.8} c="#ffe2ae" /><Cloud x={980 - 1.1 * f} y={1080} s={1} c="#ffe2ae" />
          <Hill d="M-60 1640 C160 1500 420 1560 600 1630 C800 1700 1000 1600 1140 1560 V1990 H-60 Z" c={sea} />
          <Sheet transform={`translate(${230 - 0.9 * f} 1775) scale(1.15)`}><path d="M-96 0 V-70 H96 V0 Z" fill={bark} /><path d="M-130 -60 L0 -170 L130 -60 Z" fill={gold} /><path d="M-24 0 V-46 H24 V0 Z" fill={night} /></Sheet>
          <Hill d="M-60 1800 C200 1680 480 1730 700 1790 C860 1830 1040 1760 1140 1740 V1990 H-60 Z" c={teal} />
          <g transform={`translate(540 ${mix(1100, 1230, near)}) scale(${z}) translate(${-mix(540, x - 120, near)} ${-mix(1100, y - 250, near)})`}>
            <g transform={`translate(${x} ${y}) rotate(-7)`}>
              <Ravana x={96} y={18} s={0.98} head={{ look: 1, brow: 1 }} hands={[[-150, -300], [150, -360]]} kinds={["fist", "point"]} />
              <Sita x={-138} y={26} s={0.86} lean={-7} head={{ look: -1, mouth: "open", talk: 0.6 + 0.4 * call }} hands={[[-196, -430 + 14 * call], [-150, -300 + 10 * call]]} />
              <Sheet><path d="M-330 -140 C-300 -40 -250 60 -100 74 H170 C300 66 350 -20 372 -170 C330 -110 280 -90 230 -92 H-230 C-280 -92 -310 -110 -330 -140 Z" fill={brick} /><path d="M-306 -86 C-280 -66 -250 -60 -220 -60 H230 C280 -62 320 -76 350 -106" stroke={gold} strokeWidth={16} fill="none" /><path d="M-240 -10 H280" stroke={gold} strokeWidth={13} strokeDasharray="1 34" strokeLinecap="round" /></Sheet>
            </g>
            {[0, 1, 2].map((i) => <Cloud key={i} x={x - 260 + 210 * i} y={y + 130 + 12 * Math.sin(f / 6 + i)} s={0.86} />)}
          </g>
        </>
      );
    }
    const t = f - CUT, march = f / 4;
    return (
      <g transform={`translate(540 1300) scale(${1.1 - 0.0009 * t}) translate(-540 -1300)`}>
        <Vista sky={brick}><circle cx={540} cy={1010} r={250} fill={coral} /></Vista>
        <Tower x={230} y={1300} w={130} h={330} c={plum} /><Tower x={540} y={1300} w={170} h={420} c={plum} lit={3} /><Tower x={850} y={1300} w={130} h={330} c={plum} /><Wall x={-40} y={1360} w={1160} h={170} c="#4d2338" />
        <Hill d="M-60 1370 C250 1330 830 1330 1140 1370 V1990 H-60 Z" c={teal} />
        {[[1490, 0.66, 7], [1590, 0.8, 6], [1720, 0.98, 6], [1880, 1.15, 5]].map(([y, k, n], row) => { const rise = pop(t, 1 + 5 * row); return Array.from({ length: n }, (_, i) => <Vanara key={`${row}${i}`} x={(1080 / (n - 1)) * (i + (row % 2 ? 0.5 : 0)) - (row % 2 ? 90 : 0)} y={y + 260 * (1 - rise) - 9 * Math.abs(Math.sin(march + i))} s={k} fur={FUR[(i + row) % 3]} cloth={CLOTH[(i * 2 + row) % 3]} hands={[[-74, -120], [86, -260]]} hold={[null, i % 2 ? <Sheet><path d="M-34 6 L-22 -38 L18 -44 L42 -10 L26 22 Z" fill="#9a8f86" /></Sheet> : <Sheet><path d="M-9 60 V-60 H9 V60 Z" fill={bark} /><path d="M-52 -46 C-60 -110 60 -110 52 -46 C30 -26 -30 -26 -52 -46 Z" fill={sea} /></Sheet>]} />); })}
        <Rama x={540} y={1880 + 300 * (1 - pop(t, 14))} s={1.42} head={{ look: 0, brow: 0.35 }} hands={[[-120, -330], [96, -250]]} kinds={["fist", "fist"]} hold={[<Bow key="b" s={1.05} turn={8} />, null]} />
      </g>
    );
  },
  // The giant laughs over the king's throne, scolds him, and points at Sita.
  (p) => {
    const f = p.frame, ha = 1 - ramp(f, 42, 50), shake = ha * Math.abs(Math.sin(f / 2.6)), wag = f > 48 && f < 100 ? Math.sin((f - 48) / 3.4) : 0, give = ease(f, 100, 110), talk = f > 48 ? 0.32 + 0.22 * Math.sin(f / 2.2) : 0;
    const reach = ease(f, 46, 54), hand: XY = to(to([1100, 1700], [640, 1440], reach), [962, 1470], give);
    return (
      <g transform={`translate(540 1250) scale(${1.0 + 0.0006 * f}) translate(-540 -1250)`}>
        <Sheet><path d="M170 1990 C150 1500 230 1340 420 1290 H820 C1010 1340 1090 1500 1110 1990 Z" fill={gold} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${230 - 14 * i} ${1500 + 74 * i} Q640 ${1580 + 74 * i} ${1050 + 14 * i} ${1500 + 74 * i}`} fill="none" stroke={brick} strokeWidth={15} strokeDasharray="1 42" strokeLinecap="round" />)}</Sheet>
        <g transform={`translate(${620 + 6 * wag} ${1010 - 26 * shake}) rotate(${-7 - 5 * shake * ha + 2 * wag}) scale(.88)`}><Face open={ha > 0.5 ? 0 : 1} look={[-0.9 + 1.5 * give, 0.9]} laugh={Math.max(ha * (0.65 + 0.35 * shake), talk * 0.55)} brow={0.45 * (1 - ha)} /></g>
        <Floor y={1720} />
        <Throne x={236} y={1760} s={0.92} /><Ravana x={236} y={1700} s={0.84} sit head={{ look: 0.9, down: -1, brow: ha > 0.5 ? 0.9 : 0.4, mouth: "sad" }} hands={[[-150, -190], [150, -190]]} tilt={4} />
        {reach > 0 ? <Sheet><path d={`M1010 1420 L1130 ${1560 - 40 * give} L${hand.join(" ")}`} fill="none" stroke={coral} strokeWidth={124} strokeLinejoin="round" strokeLinecap="round" /><g transform={`translate(${hand.join(" ")}) rotate(${mix(196 + 9 * wag, 158, give)})`}><path d="M-120 0 H-72" stroke={gold} strokeWidth={142} /><BigHand w={118} kind="point" skin={coral} side={1} /></g></Sheet> : null}
        <Medal x={600} y={1590} r={160} t={pop(f, 104)} c={teal}><Sita x={0} y={360} s={0.96} {...PRAY} head={{ eyes: f > 126 && f < 130 ? 0 : 1, look: 0 }} /></Medal>
      </g>
    );
  },
  // The other brother pleads, then flies across the sea to Rama.
  (p) => {
    const f = p.frame, GO = 64, fly = ease(f, GO, 106), at = (t: number): XY => [mix(400, 690, t), mix(1210, 1560, t) - 240 * Math.sin(Math.PI * t)], [x, y] = at(fly), air = Math.sin(Math.PI * fly);
    return (
      <g transform={`translate(540 1250) scale(${1.03 + 0.0004 * f}) translate(-540 -1250)`}>
        <Vista sky="#f0a24c"><circle cx={700} cy={1080} r={190} fill="#ffe2ae" /></Vista>
        <Cloud x={840 - 0.5 * f} y={830} s={0.8} c="#ffe2ae" /><Cloud x={420 - 0.4 * f} y={760} s={0.6} c="#ffe2ae" />
        <Waves y={1400} frame={f} c={sea} /><Waves y={1480} frame={-f} c={teal} w={190} />
        <Tower x={60} y={1230} w={130} h={330} c={plum} roof={coral} />
        <Hill d="M-60 1210 H470 C500 1300 440 1420 500 1580 H-60 Z" c={brick} /><path d="M-60 1236 H470" stroke={gold} strokeWidth={12} />
        <Ravana x={120} y={1216} s={0.78} head={{ look: f < 40 ? 0.9 : -0.9, brow: 1, mouth: f > 34 && f < 60 ? "open" : "calm", talk: Math.abs(Math.sin(f / 2.4)) }} hands={f > 38 ? [[-96, -238], [168, -400]] : [[-50, -300], [50, -300]]} kinds={["open", f > 38 ? "point" : "open"]} />
        <Waves y={1590} frame={f * 1.3} c={deep} w={230} />
        <Hill d="M480 1990 C500 1720 640 1600 800 1580 C940 1560 1060 1590 1140 1610 V1990 Z" c="#e9bd77" />
        <Vanara x={1040} y={1640} s={0.72} flip fur={FUR[1]} cloth={sea} /><Rama x={890} y={1660} s={0.92} flip head={{ look: 1, mouth: fly > 0.9 ? "smile" : "calm" }} hands={fly > 0.6 ? [[-96, -238], [150, -340]] : [[-96, -238], [90, -250]]} />
        <Vanara x={1010} y={1850} s={0.86} flip fur={FUR[0]} />
        {[[-120, 30], [-64, 104], [-190, 100], [-140, 172]].map(([a, b], i) => { const t = ease(f, GO + 3 + 2 * i, 110 + i), [u, v] = at(t); return <Figure key={i} x={u + a} y={v + b * Math.min(1, t * 3) + 4 * Math.sin(f / 5 + i)} s={0.42 * pop(f, GO - 4 + 2 * i)} skin={SKIN.mid} robe={cream} coat={[sea, teal][i % 2]} head={{ top: "band", tache: true, look: 1 }} lean={14 * air} hands={air > 0.1 ? [[-150, -280], [150, -400]] : [[-96, -238], [96, -238]]} />; })}
        <Vibhishana x={x} y={y} s={0.84 - 0.06 * fly} lean={16 * air} flip={fly === 0} {...(fly > 0.95 ? PRAY : { hands: (fly === 0 ? [[-60, -300], [120 + 14 * Math.sin(f / 4), -350]] : [[-160, -290], [160, -420]]) as [XY, XY] })} head={{ look: 0.9, brow: -0.6, mouth: fly === 0 ? "open" : "calm", talk: Math.abs(Math.sin(f / 2.7)) }} />
      </g>
    );
  },
  // The king, close: rage, then excuses, then an open hand.
  (p) => {
    const f = p.frame, mad = 1 - ease(f, 44, 54), beg = ease(f, 116, 126), rage = mad * 7 * Math.sin(f * 1.7), talk = f > 48 && f < 114 ? Math.abs(Math.sin(f / 2.7)) : f > 122 && f < 144 ? 0.5 : 0.2;
    return (
      <g transform={`translate(540 1200) scale(${1 + 0.0009 * f + 0.05 * beg}) translate(-540 -1200)`}>
        <Vista sky={mad > 0.5 ? brick : teal}>{Array.from({ length: 18 }, (_, i) => <path key={i} d="M540 1240 L2100 1130 V1350 Z" fill={mad > 0.5 ? coral : sea} opacity={0.45} transform={`rotate(${20 * i + f * 0.25} 540 1240)`} />)}</Vista>
        <Ravana x={540 + rage} y={2330} s={2.35} sash={teal} hands={beg > 0 ? [[-110, -300], to([110, -300], [10, -262], beg)] : mad > 0.5 ? [[-58, -300], [58, -300]] : [[-150, -330 - 16 * Math.sin(f / 6)], [150, -330 + 16 * Math.sin(f / 6)]]} kinds={mad > 0.5 ? ["fist", "fist"] : ["open", "open"]} head={{ look: 0.2, brow: mix(mix(-0.1, 1.2, mad), -1.3, beg), mouth: talk > 0.25 ? "open" : mad > 0.5 ? "sad" : "calm", talk: mad > 0.5 ? 0.9 : talk, eyes: 1 }} />
        {beg > 0 ? <Sheet transform={`translate(${mix(700, 560, beg)} ${mix(1700, 1690, beg)}) rotate(-86) scale(${mix(0.5, 1.15, beg)})`}><path d="M-120 0 H-60" stroke={gold} strokeWidth={196} /><BigHand w={190} kind="open" skin="#e2734f" side={-1} /><path d="M30 -62 C70 -30 78 26 40 74 M92 -70 C104 -30 104 26 92 66" fill="none" stroke={brick} strokeWidth={8} strokeLinecap="round" opacity={0.6} /></Sheet> : null}
      </g>
    );
  },
  // The reversal: he softens, takes his brother's hand, and lifts his spear at the sky.
  (p) => {
    const f = p.frame, A = 60, B = 108;
    if (f < A) { const soft = ease(f, 16, 40), blink = f > 26 && f < 31 ? 0.1 : 1; return (
      <g transform={`translate(540 1150) scale(${1.02 + 0.0016 * f}) translate(-540 -1150)`}>
        <Sheet><path d="M-40 1990 C-20 1620 120 1500 330 1460 H750 C960 1500 1100 1620 1120 1990 Z" fill={gold} />{[0, 1, 2].map((i) => <path key={i} d={`M${40 - 14 * i} ${1650 + 80 * i} Q540 ${1740 + 80 * i} ${1040 + 14 * i} ${1650 + 80 * i}`} fill="none" stroke={brick} strokeWidth={16} strokeDasharray="1 44" strokeLinecap="round" />)}</Sheet>
        <g transform={`translate(540 1140) rotate(${5 * soft})`}><Face open={blink * mix(1, 0.78, soft)} look={[-0.5, 1]} brow={mix(0.5, -0.9, soft)} breath={0.3 * soft} /></g>
      </g>); }
    if (f < B) { const t = f - A, meet = ease(t, 0, 13), sq = t > 13 ? Math.exp(-(t - 13) / 5) : 0; return (
      <g transform={`translate(540 1230) scale(${1.02 + 0.0016 * t + 0.03 * sq}) translate(-540 -1230)`}>
        {t > 12 ? Array.from({ length: 16 }, (_, i) => { const a = (Math.PI * 2 * i) / 16, d = 250 + 210 * (1 - Math.exp(-(t - 12) / 7)); return <Sheet key={i} transform={`translate(${540 + d * Math.cos(a)} ${1230 + d * Math.sin(a) + 1.2 * (t - 12)}) rotate(${a * 57 + 6 * t}) scale(1.7)`}><path d="M0 -30 C22 -12 22 12 0 30 C-22 12 -22 -12 0 -30 Z" fill={i % 2 ? cream : blush} /></Sheet>; }) : null}
        <g transform={`translate(${mix(-180, 440, meet)} 1250) rotate(4)`}><Sheet><path d="M0 0 H-900" stroke={coral} strokeWidth={236} strokeLinecap="round" /><path d="M-260 0 H-170" stroke={gold} strokeWidth={262} /><BigHand w={236} kind={t > 11 ? "fist" : "open"} skin={coral} side={-1} /></Sheet></g>
        <g transform={`translate(${mix(1200, 520, meet)} 1262) rotate(176)`}><Sheet><path d="M0 0 H-800" stroke={SKIN.ravana} strokeWidth={104} strokeLinecap="round" /><path d="M-240 0 H-180" stroke={gold} strokeWidth={122} /><BigHand w={112} kind="open" skin={SKIN.ravana} side={-1} /></Sheet></g>
        {t > 11 ? <g transform={`translate(440 1250) rotate(4)`}><Sheet>{[0, 1, 2, 3].map((i) => <path key={i} d={`M${120 + 4 * i} ${-84 + 56 * i} H${226 - 10 * Math.abs(i - 1.5)}`} stroke={i % 2 ? coral : blush} strokeWidth={60} strokeLinecap="round" />)}</Sheet></g> : null}
      </g>); }
    const t = f - B, lift = ease(t, 6, 24), bolt = t > 24 && (t % 21) < 5, gods: [number, number, number][] = [[170, 1130, 0], [250, 800, 1], [690, 760, 2]];
    return (
      <g transform={`translate(540 ${1300 + 90 * (1 - ease(t, 0, 30))}) scale(${1.16 - 0.1 * ease(t, 0, 40)}) translate(-540 -1300)`}>
        <Vista sky={bolt ? "#ffd98c" : coral} edge={540}><circle cx={540} cy={1060} r={330} fill="#f0a24c" /><circle cx={540} cy={1060} r={230} fill="#ffd98c" /></Vista>
        {gods.map(([x, y, i]) => { const d = pop(t, 4 + 5 * i), b = 7 * Math.sin(f / 9 + i); return d > 0 ? <g key={i} transform={`translate(${x} ${y + b}) scale(${d})`}><circle cy={-66} r={92} fill="#fff2c9" /><Figure x={0} y={150} s={0.52} flip={x > 540} skin={[SKIN.fair, SKIN.rama, SKIN.brown][i]} robe={cream} sash={[sea, gold, teal][i]} head={{ look: 0.9, brow: 0.5 }} hands={[[-90, -280], [130, -350]]} hold={[null, <Bow key="b" s={0.8} />]} /><Cloud x={0} y={110} s={0.95} /></g> : null; })}
        {bolt ? <Sheet><path d="M330 640 L250 860 L320 850 L240 1050 L420 800 L346 812 L420 640 Z M800 640 L740 800 L800 790 L720 980 L880 760 L812 772 L880 640 Z" fill={cream} /></Sheet> : null}
        <Hill d="M-60 1760 C250 1680 830 1680 1140 1760 V1990 H-60 Z" c={plum} />
        <Giant x={520} y={1830} s={0.98} garland face={{ open: 1, look: [0.5, -1], brow: 0.8, laugh: 0.25 + 0.2 * lift }} hands={[[-330, -300], to([330, -350], [372, -860], lift)]} hold={[null, <Spear key="s" turn={mix(60, 10, lift)} s={0.86} />]} tilt={-3} />
      </g>
    );
  },
  // The rout; he fights on; Rama's arrow.
  (p) => {
    const f = p.frame, A = 70, B = 110, sky = <Vista sky={f >= B + 19 && f < B + 22 ? cream : "#e98a4a"}><circle cx={300} cy={960} r={210} fill="#ffd98c" /></Vista>, land = <Hill d="M-60 1600 C240 1540 820 1540 1140 1600 V1990 H-60 Z" c={plum} />;
    if (f < A) return (
      <g transform={`translate(${540 + 6 * Math.sin(f * 1.3) * Math.abs(Math.sin(f / 7))} 1300) scale(1.02) translate(-540 -1300)`}>
        {sky}{land}
        <Giant x={mix(120, 400, ramp(f, 0, A))} y={1700} s={0.95} walk={f / 7} lean={4} garland face={{ open: 1, look: [0.6, 0.8], brow: 1.1, laugh: 0.7 }} hands={[[-300, -420], [350, -640]]} hold={[null, <Spear key="s" turn={62} s={0.8} />]} />
        {[[560, 1660, 0.8], [800, 1640, 0.74], [330, 1810, 1.05], [640, 1830, 1.1], [930, 1800, 1], [120, 1880, 1.15]].map(([x, y, k], i) => <Vanara key={i} x={x + (7 + i % 3) * f * 0.85 - 60} y={y} s={k * 0.95} run={f / 2.6 + i * 1.7} lean={14} fear={1} fur={FUR[i % 3]} cloth={CLOTH[(i + 1) % 3]} hands={[[-70, -300 + 12 * Math.sin(f / 2 + i)], [84, -310 + 12 * Math.cos(f / 2 + i)]]} />)}
      </g>);
    if (f < B) { const t = f - A, hit = Math.sin((t / 40) * Math.PI * 2); return (
      <g transform={`translate(540 1250) scale(1.14) translate(-540 -1250)`}>
        {sky}{land}
        <Giant x={540} y={1880} s={1.06} lean={5 * hit} garland face={{ open: 1, look: [hit, 0.4], brow: 1.2, laugh: 0.5 }} hands={[[-300, -520 - 90 * hit], [380, -600 + 60 * hit]]} hold={[null, <Spear key="s" turn={34 + 26 * hit} s={0.82} />]} />
        {[[120, 900, 0], [980, 880, 1], [60, 1250, 2], [1020, 1240, 3]].map(([x, y, i]) => { const u = ((t + 9 * i) % 26) / 26, inn = Math.min(1, u / 0.55), out = Math.max(0, (u - 0.55) / 0.45), tx = x < 540 ? 330 : 750; return <g key={i}><Sheet transform={`translate(${mix(x, tx, inn) + (x < 540 ? -170 : 170) * out} ${mix(y, 1190, inn) + 260 * out * out - 130 * Math.sin(Math.PI * inn) * 0.6}) rotate(${300 * u * (i % 2 ? 1 : -1)})`}><path d="M-62 14 L-40 -52 L24 -62 L66 -12 L44 46 L-26 54 Z" fill="#9a8f86" /><path d="M-40 -52 L24 -62 L2 -8 Z" fill="#b8ada2" /></Sheet><Burst x={tx} y={1190} t={out > 0 ? out * 12 : 99} s={0.8} /></g>; })}
      </g>); }
    const t = f - B, SHOT = 13, HIT = 19, fly = ramp(t, SHOT, HIT), fall = ease(t, HIT + 3, 46);
    return (
      <g transform={`translate(540 1300) scale(${1.03 + 0.0008 * t}) translate(-540 -1300)`}>
        {sky}
        <g transform={`translate(0 ${1010 * fall * fall}) rotate(${-15 * ramp(t, HIT, 46)} 300 1690)`}><Giant x={300} y={1690} s={0.84} garland face={{ open: 1 - ramp(t, HIT + 6, HIT + 14), look: [0.8, 0.3], brow: mix(1, -0.8, ramp(t, HIT, HIT + 6)), laugh: t > HIT && t < HIT + 16 ? 0.6 : 0.1 }} hands={t < HIT ? [[-320, -420], [350, -700]] : [[-340, -760], [330, -800]]} hold={[null, t < HIT + 2 ? <Spear key="s" turn={48} s={0.8} /> : null]} kinds={t < HIT ? ["fist", "fist"] : ["open", "open"]} /></g>
        {land}
        {t >= HIT + 2 ? <g transform={`translate(${mix(590, 420, ease(t, HIT + 2, HIT + 12))} ${mix(1100, 1330, ramp(t, HIT + 2, HIT + 12) ** 2)}) rotate(${mix(48, 9, ease(t, HIT + 2, HIT + 12))})`}><Spear s={0.62} /></g> : null}
        {[90, 260, 430].map((x, i) => { const d = pop(t, 38 + 2 * i); return d > 0 ? <Cloud key={x} x={x} y={1650 + 20 * (i % 2)} s={0.85 * d} c="#c98a6a" /> : null; })}
        {t >= HIT ? <Burst x={372} y={1130} t={(t - HIT) * 0.9} s={1.9} /> : null}
        {t >= SHOT && t < HIT ? <Sheet transform={`translate(${mix(650, 380, fly)} ${mix(1390, 1150, fly)}) rotate(-137) scale(1.2) translate(-224 0)`}><Arrow /></Sheet> : null}
        <Rama x={812} y={1850} s={1.42} flip lean={-4} head={{ look: 1, brow: 0.8 }} hands={[t < SHOT ? [mix(20, -52, ease(t, 0, 10)), -372] : [-70, -380], [138, -428]]} kinds={["fist", "fist"]} hold={[null, <Bow key="b" s={1} turn={-22} pull={t < SHOT ? ease(t, 0, 10) * 0.9 : 0} arrow={t < SHOT} />]} />
      </g>
    );
  },
  // The question: two brothers, one torn page.
  (p) => {
    const f = p.frame, left = ease(f, 48, 56) * (1 - ease(f, 80, 88)), stay = ease(f, 86, 94), tear = "L" + Array.from({ length: 15 }, (_, i) => `${540 + (i % 2 ? 22 : -16) + ((i * 37) % 17)} ${640 + 92 * i}`).join(" L"), open = ease(f, 2, 16);
    return (
      <>
        <Vista sky={brick}>
          {Array.from({ length: 9 }, (_, i) => <path key={i} d="M800 1250 L2200 1160 V1340 Z" fill={coral} opacity={0.35 + 0.5 * stay} transform={`rotate(${40 * i + f * 0.2} 800 1250)`} />)}
          <g transform={`translate(${60 * (1 - open)} 0)`}><Giant x={802} y={1800} s={0.7 + 0.05 * stay} garland face={{ open: f > 40 && f < 44 ? 0.1 : 1, look: [-0.7, 0.2], brow: -0.4 }} hands={[[-290, -330], [292, -560]]} hold={[null, <Spear key="s" s={0.8} turn={2} />]} /></g>
          <g transform={`translate(${-60 * (1 - open)} 0)`}>
            <Sheet><path d={`M-90 500 H540 ${tear} L540 1990 H-90 Z`} fill={cream} /></Sheet><path d={`M-90 500 H526 ${tear} L526 1990 H-90 Z`} fill={sea} transform="translate(-16 0)" />
            <clipPath id="tear"><path d={`M-90 500 H526 ${tear} L526 1990 H-90 Z`} transform="translate(-16 0)" /></clipPath>
            <g clipPath="url(#tear)">{Array.from({ length: 9 }, (_, i) => <path key={i} d="M260 1250 L1600 1165 V1335 Z" fill="#ffd98c" opacity={0.14 + 0.4 * left} transform={`rotate(${40 * i - f * 0.2} 260 1250)`} />)}<Waves y={1620} frame={f} c={teal} /></g>
            <Vibhishana x={262} y={1800} s={1.34 + 0.09 * left} {...PRAY} head={{ look: 0.9, brow: -0.5, eyes: f > 58 && f < 62 ? 0.1 : 1 }} />
          </g>
        </Vista>
      </>
    );
  },
  // Next: a throne, a crown held out, and the shape of the brother who should be there.
  (p) => {
    const f = p.frame, come = ease(f, 20, 62), offer = ease(f, 66, 84), glow = 0.5 + 0.5 * Math.sin(f / 10);
    return (
      <g transform={`translate(540 1250) scale(${1.0 + 0.0004 * f}) translate(-540 -1250)`}>
        <Floor y={1610} /><Hill d="M250 1700 V1620 H830 V1700 H930 V1780 H150 V1700 Z" c={gold} />
        <Throne x={540} y={1630} s={1.22} c={teal} />
        <circle cx={540} cy={1180} r={200 + 14 * glow} fill="#ffd98c" opacity={0.28 + 0.2 * glow} />
        <Shape><Rama x={540} y={1610} s={1.16} sit head={{ top: "band" }} hands={[[-96, -190], [96, -190]]} /></Shape>
        <Figure x={mix(-140, 226, come)} y={1810} s={1.22} walk={come > 0 && come < 1 ? f / 4 : 0} skin={SKIN.brown} robe={cream} coat={coral} sash={gold} head={{ top: "band", look: mix(0.9, -0.1, ease(f, 116, 124)), brow: -0.5 * offer - 0.5 * ease(f, 116, 124), eyes: f > 114 && f < 118 ? 0.1 : 1, down: mix(-0.6, 0, ease(f, 116, 124)) }} hands={offer > 0.6 ? [[-96, -238], [70, -330]] : undefined} />
        <Figure x={870} y={1810} s={1.18} flip woman skin={SKIN.fair} robe={brick} head={{ top: "veil", cloth: coral, lashes: true, look: 1, mouth: "smile", brow: 0.4 }} hands={[to([-60, -270], [96, -368 - 26 * ease(f, 96, 110)], offer), to([80, -270], [172, -372 - 26 * ease(f, 96, 110)], offer)]} hold={[null, <Sheet key="c" transform="translate(6 -16) scale(1.1)"><path d="M-47 0 C-24 -14 24 -14 47 0 L54 -46 L30 -32 L0 -86 L-30 -32 L-54 -46 Z" fill={gold} /><path d="M0 -62 L11 -44 L0 -28 L-11 -44 Z" fill={sea} /></Sheet>]} />
      </g>
    );
  },
];
