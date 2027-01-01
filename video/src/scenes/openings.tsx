import { interpolate } from "remotion";
import { Crown, GOLD, Ground, held, INK, LIGHT, type P, Person, ramp, River, SHADE, Sky, Sun, Wheel } from "./parts";

// Close-ups for the first seconds. In the navy and gold look the words sit above, so keep the art below y = 480.
const CREAM = "#fff6dc", BROWN = "#9a5f38";

// A face from the front, 260 units tall, in warm brown. `look` moves the eyes, `brow` is anger above 0 and worry below, `grit` clenches the teeth.
// `hair` and `beard` for the old, `lady` for a veil in that colour, `smile` for the mouth, `tears` from 0 to 1, and `crownAt` moves the crown off the head.
export const Face: React.FC<{ x: number; y: number; s?: number; tilt?: number; skin?: string; edge?: string; look?: [number, number]; brow?: number; grit?: number; wide?: number; smile?: number; hair?: string; beard?: boolean; lady?: string; robe?: string; tears?: number; frame?: number; crown?: string; crownAt?: [number, number, number]; tache?: boolean; o?: number }> = ({ x, y, s = 1, tilt = 0, skin = BROWN, edge = LIGHT, look = [0, 0], brow = 0, grit = 0, wide = 0, smile = 0, hair = INK, beard, lady, robe, tears = 0, frame = 0, crown, crownAt = [0, 0, 0], tache, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`} stroke={edge} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" opacity={o}>
    {lady ? <path d="M0 -196 C-120 -196 -140 -80 -142 20 C-144 110 -166 190 -190 260 H190 C166 190 144 110 142 20 C140 -80 120 -196 0 -196 Z" fill={lady} strokeWidth={4} /> : <path d="M-98 -60 C-150 20 -140 110 -122 170 L122 170 C140 110 150 20 98 -60 Z" fill={hair} strokeWidth={4} />}
    {robe ? <path d="M-262 900 L-250 420 C-250 230 -170 170 -56 150 H56 C170 170 250 230 250 420 L262 900 Z" fill={robe} /> : null}
    <path d="M-44 70 L-52 170 H52 L44 70" fill={skin} />
    {robe ? <path d="M-60 152 C-30 206 30 206 60 152" fill="none" stroke={GOLD} strokeWidth={12} /> : null}
    <path d="M-94 -44 C-98 -150 98 -150 94 -44 C94 32 56 100 0 116 C-56 100 -94 32 -94 -44 Z" fill={skin} />
    {beard ? <path d="M-92 -20 C-84 34 -50 40 0 40 C50 40 84 34 92 -20 C100 70 60 176 0 214 C-60 176 -100 70 -92 -20 Z" fill={hair} strokeWidth={4} /> : null}
    <path d="M-95 -40 C-92 -96 -52 -112 0 -112 C52 -112 92 -96 95 -40 C104 -150 60 -172 0 -172 C-60 -172 -104 -150 -95 -40 Z" fill={hair} strokeWidth={4} />
    {lady ? <><path d="M0 -168 V-112" stroke={GOLD} strokeWidth={5} /><circle cx={0} cy={-88} r={9} fill="#d8342c" stroke="none" />{[-1, 1].map((k) => <circle key={k} cx={k * 99} cy={26} r={12} fill={GOLD} strokeWidth={3} />)}</> : null}
    {[-1, 1].map((k) => (
      <g key={k}>
        <ellipse cx={k * 41} cy={-26} rx={27} ry={15 + 6 * wide - 3 * brow} fill={CREAM} stroke={INK} strokeWidth={lady ? 7 : 5} />
        <circle cx={k * 41 + 13 * look[0]} cy={-26 + 6 * look[1]} r={10.5} fill="#1a0d06" stroke="none" />
        <circle cx={k * 41 + 13 * look[0] + 3} cy={-30 + 6 * look[1]} r={3} fill="#fff" stroke="none" />
        <path d={`M${k * 13} ${-58 + 15 * brow - 8 * wide} Q${k * 42} ${-74 - 2 * brow - 8 * wide} ${k * 76} ${-54 - 9 * brow - 6 * wide}`} fill="none" stroke={beard ? hair : INK} strokeWidth={lady ? 8 : 13} />
        {tears > 0 ? [0, 1].map((i) => { const t = ((frame + i * 17 + (k + 1) * 6) % 34) / 34; return <path key={i} transform={`translate(${k * 45} ${-2 + 104 * t})`} opacity={tears * Math.min(1, 4 * (1 - t))} d="M0 -14 C9 0 8 11 0 11 C-8 11 -9 0 0 -14 Z" fill="#cfe4ff" stroke="#2b57a8" strokeWidth={3} />; }) : null}
      </g>
    ))}
    <path d="M-3 -22 C-6 4 -20 20 -12 28 C-4 34 8 33 14 27" fill="none" stroke="#5f3519" strokeWidth={6} />
    {tache || beard ? <path d="M0 40 C-14 34 -38 36 -54 52 C-36 50 -16 52 0 47 C16 52 36 50 54 52 C38 36 14 34 0 40 Z" fill={beard ? hair : INK} stroke={beard ? INK : "none"} strokeWidth={2} /> : null}
    {grit > 0.05 ? <g stroke={INK}><path d={`M-27 ${74 + 6 * grit} Q0 ${50 - 2 * grit} 27 ${74 + 6 * grit} Q0 ${72 + 14 * grit} -27 ${74 + 6 * grit} Z`} fill={CREAM} strokeWidth={5} /><path d="M-11 64 v10 M0 61 v14 M11 64 v10" strokeWidth={2.5} /></g>
      : <path d={`M${-26 - 6 * smile} ${72 - 9 * smile} Q0 ${60 + 34 * smile} ${26 + 6 * smile} ${72 - 9 * smile}`} fill="none" stroke={lady ? "#8f2430" : INK} strokeWidth={lady ? 10 : 7} />}
    {crown ? <g transform={`translate(${crownAt[0]} ${-112 + crownAt[1]}) rotate(${crownAt[2]}) scale(13.5)`}><Crown fill={crown} /></g> : null}
  </g>
);

const Limb: React.FC<{ d: string; w?: number; skin?: string }> = ({ d, w = 78, skin = BROWN }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={LIGHT} strokeWidth={w + 11} /><path d={d} stroke={skin} strokeWidth={w} /></g>;
const Fist: React.FC<{ x: number; y: number; angle: number }> = ({ x, y, angle }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`} fill={BROWN} stroke={LIGHT} strokeWidth={5}>
    <rect x={-54} y={-40} width={108} height={64} rx={26} />
    {[-39, -13, 13, 39].map((k) => <rect key={k} x={k - 13} y={-14} width={26} height={60} rx={13} />)}
  </g>
);

// Episode 6. He heaves at the wheel, it drops back, and an arrow comes in beside his face.
export const wheelStuck = ({ frame: f }: P) => {
  const lift = interpolate(f, [0, 9, 15, 20, 31, 38, 44, 60, 68, 76, 90], [0.35, 1, 0.9, 0, 0.95, 0.85, 0, 0, 0.5, 0.4, 0], held), shake = lift > 0.4 ? Math.sin(f * 1.9) * 3 : 0;
  const up = 46 * lift, aim = ramp(f, 41, 50), hold = f > 50 ? Math.sin(f * 1.3) * 3 : 0;
  return (
    <g transform="translate(0 70)">
      <Sun x={600} y={720} r={345} frame={f} red={0.55} />
      <g transform={`translate(${shake} ${-up * 0.35})`}>
        <path d="M430 1290 C400 1090 480 1010 590 1000 H740 C880 1010 960 1100 960 1290 Z" fill={BROWN} stroke={LIGHT} strokeWidth={6} />
        <path d="M500 1040 C560 1010 600 1000 640 1002 C720 1090 860 1190 952 1220 L956 1290 H800 C680 1230 560 1140 500 1040 Z" fill="#a63a24" stroke={LIGHT} strokeWidth={5} />
        <path d="M530 1006 C590 1084 752 1084 806 1006" fill="none" stroke={GOLD} strokeWidth={15} />
        <Face x={666} y={820} s={1.3} tilt={-7 + 6 * lift + 5 * aim} look={[interpolate(f, [0, 42, 48], [-1, -1, 1], held), 0.35 - 0.35 * aim]} brow={0.75 - 1.5 * aim} wide={aim} grit={aim > 0.5 ? 0 : 0.35 + 0.65 * lift} crown="#e8893a" tache />
        <g fill="#cfe4ff" stroke="#2b57a8" strokeWidth={3}>{[0, 1].map((i) => { const t = ((f + i * 15) % 30) / 30; return <path key={i} transform={`translate(${566 - 44 * t + i * 214 * 0.96} ${742 + 150 * t * t}) scale(1.7)`} opacity={1 - t} d="M0 -13 C8 0 7 10 0 10 C-7 10 -8 0 0 -13 Z" />; })}</g>
      </g>
      <g transform={`translate(0 ${-up})`}><Wheel x={280} y={1150} r={352} turn={9 + 3 * lift} /></g>
      <Limb d={`M505 1110 Q${440 + shake} ${1010 - up} 352 ${822 - up}`} />
      <Limb d={`M868 1130 Q${862 + shake} ${1310 - up} 626 ${1090 - up}`} />
      <path d={`M414 ${956 - up * 0.8} l70 -36 M806 ${1212 - up * 0.8} l54 -52`} stroke={GOLD} strokeWidth={26} />
      <Fist x={342} y={806 - up} angle={8} /><Fist x={620} y={1080 - up} angle={74} />
      <path d="M0 1262 C120 1236 190 1206 300 1212 C430 1204 520 1250 640 1284 C800 1310 960 1282 1080 1290 V1920 H0 Z" fill="url(#ground)" stroke={GOLD} strokeOpacity={0.7} strokeWidth={4} />
      <g fill="none" stroke={GOLD} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" opacity={0.85}><path d={`M150 1262 l${-40 - 24 * lift} 56 l34 44 l-50 62 M300 1238 l-18 74 l44 52 l-26 70 M470 1262 l${44 + 24 * lift} 58 l-22 52 l58 48`} /></g>
      <g fill="#8f86a0">{[0, 1, 2, 3, 4, 5, 6].map((i) => { const t = ((f + 4) % 23) / 23; return <circle key={i} cx={60 + i * 82 + (i - 3) * 36 * t} cy={1240 - 90 * t * (1 + (i % 3) * 0.4)} r={16 + 30 * t} opacity={0.5 * (1 - t)} />; })}</g>
      <g transform={`translate(${1500 - 655 * aim + hold} ${800 + hold * 0.6}) rotate(-5) scale(-1.35 1.35)`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
        <rect x={-700} y={-12} width={620} height={24} fill="#c99a4a" /><path d="M0 0 L-140 -62 L-104 0 L-140 62 Z" fill={LIGHT} /><path d="M0 0 L-104 0" stroke="#b98a3c" strokeWidth={6} />
      </g>
    </g>
  );
};

// Sunbeams from one point.
const Rays: React.FC<{ x: number; y: number; r: number; frame: number; o: number; fill?: string }> = ({ x, y, r, frame, o, fill = "#ffe9a8" }) => (
  <g transform={`translate(${x} ${y}) rotate(${frame * 0.35})`} fill={fill} opacity={o}>{Array.from({ length: 14 }, (_, i) => <path key={i} transform={`rotate(${(i * 360) / 14})`} d={`M-9 -60 L${-r * 0.1} ${-r} H${r * 0.1} L9 -60 Z`} opacity={i % 2 ? 0.5 : 0.85} />)}</g>
);

// The dog's head from the front. `droop` lowers the ears and brows, `look` moves the eyes.
const DogFace: React.FC<{ x: number; y: number; s: number; tilt?: number; look: [number, number]; droop: number; frame: number }> = ({ x, y, s, tilt = 0, look, droop, frame }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-86 60 C-150 150 -178 260 -182 420 L-190 900 H190 L182 420 C178 260 150 150 86 60 Z" fill="#b07f48" /><path d="M-44 130 C-76 230 -80 420 -70 900 H70 C80 420 76 230 44 130 Z" fill="#f0dcb4" stroke="none" />
    <path d="M-96 -70 C-104 -150 104 -150 96 -70 C104 0 78 40 62 76 C44 122 -44 122 -62 76 C-78 40 -104 0 -96 -70 Z" fill="#c0925a" />
    {[-1, 1].map((k) => <g key={k} transform={`translate(${k * 80} -108) rotate(${k * (-26 + 40 * droop + 2 * Math.sin(frame / 7))})`}><path d={`M${-k * 26} 4 C${k * 10} -34 ${k * 66} -22 ${k * 78} 34 C${k * 88} 84 ${k * 66} 128 ${k * 46} 136 C${k * 22} 112 ${-k * 6} 70 ${-k * 26} 4 Z`} fill="#7a5230" /></g>)}
    <path d="M0 -122 C-22 -80 -20 -40 -34 -6 C-74 26 -62 88 -34 104 C-14 114 14 114 34 104 C62 88 74 26 34 -6 C20 -40 22 -80 0 -122 Z" fill="#f0dcb4" stroke="none" />
    {[-1, 1].map((k) => (
      <g key={k}>
        <ellipse cx={k * 47} cy={-42} rx={25} ry={26} fill="#fff6dc" strokeWidth={5} /><circle cx={k * 47 + 7 * look[0]} cy={-42 + 8 * look[1]} r={19} fill="#2a1408" stroke="none" /><circle cx={k * 47 + 7 * look[0] + 7} cy={-51 + 8 * look[1]} r={6.5} fill="#fff" stroke="none" /><circle cx={k * 47 + 7 * look[0] - 6} cy={-34 + 8 * look[1]} r={3.5} fill="#fff" stroke="none" />
        <path d={`M${k * 20} ${-82 - 14 * droop} Q${k * 48} ${-92 + 2 * droop} ${k * 76} ${-74 + 14 * droop}`} fill="none" stroke="#5f3a1c" strokeWidth={11} />
      </g>
    ))}
    <path d="M-29 14 C-29 -6 29 -6 29 14 C29 34 10 44 0 48 C-10 44 -29 34 -29 14 Z" fill="#1c1210" /><path d="M-14 9 q8 -7 16 -3" fill="none" stroke="#8d8078" strokeWidth={5} />
    <path d={`M0 48 V64 M0 64 C-10 ${82 - 10 * droop} -32 ${82 - 8 * droop} -42 ${66 + 14 * droop} M0 64 C10 ${82 - 10 * droop} 32 ${82 - 8 * droop} 42 ${66 + 14 * droop}`} fill="none" strokeWidth={6} />
  </g>
);

// Episode 7. The two of them before heaven's open doors; then the doors shut.
export const heavenOrDog = ({ frame: f }: P) => {
  const shut = interpolate(f, [55, 66, 69, 72], [0, 1, 0.95, 1], held), turn = ramp(f, 18, 26), sad = ramp(f, 58, 72), jolt = f > 65 && f < 74 ? Math.sin(f * 2.6) * 6 * (1 - (f - 65) / 9) : 0;
  const Door = ({ k }: { k: number }) => (
    <g transform={`translate(${540 + k * (430 * (1 - shut)) + jolt} 0) scale(${k} 1)`} stroke={GOLD} strokeWidth={7}>
      <path d="M0 430 H520 V1320 H0 Z" fill="#7d5116" /><path d="M46 500 H474 V850 H46 Z M46 900 H474 V1300 H46 Z" fill="#9a6a20" strokeWidth={5} />
      {[590, 675, 760].map((y) => [130, 260, 390].map((x) => <circle key={`${x}${y}`} cx={x} cy={y} r={19} fill={GOLD} stroke="#6b430f" strokeWidth={4} />))}<circle cx={52} cy={875} r={34} fill="none" strokeWidth={13} />
    </g>
  );
  return (
    <>
      <rect x={-60} y={-200} width={1200} height={2100} fill="#ffd977" /><circle cx={540} cy={760} r={620} fill="#fff3c4" /><Rays x={540} y={760} r={1100} frame={f} o={0.55} fill="#fff" />
      <g fill="#fff" opacity={0.95}>{[[120, 1090, 1.25], [960, 1070, 1.3], [540, 1130, 1.5]].map(([x, y, k], i) => <path key={i} transform={`translate(${x + 14 * Math.sin(f / 20 + i)} ${y}) scale(${k})`} d="M-190 60 C-230 0 -160 -46 -110 -26 C-90 -90 10 -96 40 -40 C90 -80 170 -40 150 10 C210 20 200 70 170 70 H-170 Z" />)}</g>
      <Door k={-1} /><Door k={1} />
      <rect x={-60} y={-200} width={1200} height={650} fill={SHADE} /><path d="M-60 450 H1140" stroke={GOLD} strokeWidth={12} />
      <rect x={-60} y={-200} width={1200} height={2100} fill="#0b1230" opacity={0.42 * shut} />
      <Face x={318} y={862} s={1.42} tilt={-3 + 9 * turn} robe="#dfe6ee" look={[interpolate(f, [0, 14, 22, 58, 66], [0.5, 0.5, 1, 1, 0.2], held), interpolate(f, [0, 14, 22], [-1, -1, 0.5], held)]} brow={-0.35 - 0.7 * sad} smile={0.75 * (1 - sad)} wide={0.7 * (1 - turn)} crown={GOLD} tache />
      <g transform={`translate(0 ${6 * Math.sin(f / 6) * (1 - sad)})`}><DogFace x={770} y={935} s={1.5} tilt={-5 - 5 * sad} look={[-0.8, -0.5 + 0.9 * sad]} droop={sad} frame={f} /></g>
    </>
  );
};

// Episode 8. The crown comes down to his head, is snatched aside, and the forest closes in.
export const crownGone = ({ frame: f }: P) => {
  const down = interpolate(f, [0, 40, 62], [1, 0.05, 0], held), off = ramp(f, 66, 80), t = off * off, wood = ramp(f, 72, 92), k = wood * (2 - wood);
  return (
    <>
      <rect x={-60} y={-200} width={1200} height={2100} fill="#8c4a1c" /><Rays x={540} y={760} r={1200} frame={f} o={0.4 * (1 - off)} /><circle cx={540} cy={760} r={470} fill="#ffcf5c" opacity={0.85} />
      <rect x={-60} y={-200} width={1200} height={2100} fill="#07132a" opacity={0.93 * off} /><circle cx={540} cy={800} r={520} fill="url(#halo)" opacity={0.6 * off} />
      <Face x={540} y={1010} s={1.62} skin="#3d8fae" robe={off > 0.5 ? "#7a5a34" : "#e8893a"} tilt={4 * ramp(f, 78, 92)} look={[0.9 * ramp(f, 66, 74) * (1 - ramp(f, 82, 90)), interpolate(f, [0, 40, 82, 92], [-0.9, 0, 0, 1], held)]} brow={-0.15 - 0.8 * off} smile={0.9 * (1 - ramp(f, 64, 72))} wide={0.6 * ramp(f, 66, 70) * (1 - ramp(f, 84, 92))} />
      <g transform={`translate(${540 + 900 * t} ${836 - 74 * down - 70 * off}) rotate(${40 * t}) scale(22)`}><Crown /></g>
      {[-1, 1].map((d) => <g key={d} transform={`translate(${d * 620 * (1 - k)} 0)`}>{[[430, 150, "#0c2230"], [545, 180, "#050d18"]].map(([x, w, c], i) => <g key={i}><path d={`M${540 + d * (x as number) - (w as number) / 2} 380 C${540 + d * (x as number) - (w as number) * 0.3} 800 ${540 + d * (x as number) - (w as number) * 0.4} 1100 ${540 + d * (x as number) - (w as number) * 0.75} 1500 H${540 + d * (x as number) + (w as number) * 0.75} C${540 + d * (x as number) + (w as number) * 0.4} 1100 ${540 + d * (x as number) + (w as number) * 0.3} 800 ${540 + d * (x as number) + (w as number) / 2} 380 Z`} fill={c as string} stroke={GOLD} strokeOpacity={0.5} strokeWidth={4} /><path d={`M${540 + d * (x as number)} ${640 + i * 120} q${-d * 90} -40 ${-d * 170} -120 m${d * 60} 50 q${-d * 50} 10 ${-d * 90} 50`} fill="none" stroke={c as string} strokeWidth={26} strokeLinecap="round" /></g>)}</g>)}
    </>
  );
};

// One of the forest people, close up: Vali, with his crown.
const VanaraFace: React.FC<{ x: number; y: number; s: number; tilt: number; look: [number, number]; pain: number; children?: React.ReactNode }> = ({ x, y, s, tilt, look, pain, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`} stroke={LIGHT} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-280 900 L-270 440 C-270 230 -180 160 -60 130 H60 C180 160 270 230 270 440 L280 900 Z" fill="#8a5a2c" /><path d="M-110 150 C-60 260 60 260 110 150" fill="none" stroke={GOLD} strokeWidth={16} strokeDasharray="1 25" />
    {children}
    {[-1, 1].map((k) => <g key={k}><circle cx={k * 112} cy={-40} r={40} fill="#8a5a2c" /><circle cx={k * 112} cy={-40} r={20} fill="#d8a878" stroke="none" /></g>)}
    <path d="M-108 -40 C-118 -160 118 -160 108 -40 C116 40 78 122 0 128 C-78 122 -116 40 -108 -40 Z" fill="#8a5a2c" />
    <path d="M0 -72 C-34 -104 -92 -84 -84 -22 C-80 16 -76 30 -80 58 C-70 108 -34 118 0 118 C34 118 70 108 80 58 C76 30 80 16 84 -22 C92 -84 34 -104 0 -72 Z" fill="#d8a878" stroke="none" />
    {[-1, 1].map((k) => (
      <g key={k}>
        <ellipse cx={k * 42} cy={-26} rx={27} ry={17 + 5 * (1 - pain)} fill={CREAM} stroke={INK} strokeWidth={5} /><circle cx={k * 42 + 13 * look[0]} cy={-26 + 6 * look[1]} r={12} fill="#1a0d06" stroke="none" /><circle cx={k * 42 + 13 * look[0] + 3} cy={-31 + 6 * look[1]} r={3.5} fill="#fff" stroke="none" />
        <path d={`M${k * 10} ${-66 + 4 * pain} Q${k * 44} ${-84 + 6 * pain} ${k * 84} ${-50 - 2 * pain}`} fill="none" stroke="#3a2010" strokeWidth={15} />
      </g>
    ))}
    <path d="M-16 20 q6 10 13 2 M16 20 q-6 10 -13 2" fill="none" stroke="#5f3519" strokeWidth={7} />
    <path d={`M-44 ${74 + 8 * pain} Q0 ${58 - 8 * pain} 44 ${74 + 8 * pain} Q0 ${86 + 18 * pain} -44 ${74 + 8 * pain} Z`} fill="#4a1712" stroke={INK} strokeWidth={6} />
    <g transform="translate(0 -116) scale(13.5)"><Crown /></g>
  </g>
);

// Episode 9. The arrow lands, and he looks round to see who is behind the tree.
export const shotFromHiding = ({ frame: f }: P) => {
  const fly = ramp(f, 0, 6), hit = f < 6 ? 0 : 1, fall = ramp(f, 6, 18), see = ramp(f, 28, 36), peek = ramp(f, 30, 44), shake = f > 5 && f < 18 ? Math.sin(f * 2.4) * 12 * (1 - (f - 5) / 13) : 0;
  return (
    <>
      <Sun x={350} y={760} r={350} frame={f} red={0.5} /><Ground y={1230} />
      <g transform={`translate(${70 - 70 * peek} ${20 * (1 - peek)})`}>
        <Face x={800} y={760} s={0.86} skin="#3d8fae" tilt={7} robe="#e8893a" look={[-1, 0.5]} brow={-0.25} />
        <path d="M690 560 C590 700 590 960 690 1100" fill="none" stroke="#e2b04a" strokeWidth={17} strokeLinecap="round" /><path d="M690 560 L690 1100" stroke={LIGHT} strokeWidth={4} />
        <g fill="#3d8fae" stroke={LIGHT} strokeWidth={5}><rect x={584} y={796} width={66} height={78} rx={24} /></g>
      </g>
      <path d="M830 -200 C862 500 850 1000 800 1330 H1160 V-200 Z" fill="#0c1430" stroke={GOLD} strokeOpacity={0.75} strokeWidth={5} /><path d="M910 -200 C925 500 915 960 890 1240 M990 -200 C1010 500 1000 960 985 1240" fill="none" stroke={GOLD} strokeOpacity={0.3} strokeWidth={5} />
      <g fill="#123a2c" stroke={GOLD} strokeOpacity={0.5} strokeWidth={3}>{[[960, 480, 30], [860, 520, -20], [1040, 560, 60], [780, 470, -50]].map(([x, y, a], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${a + 3 * Math.sin(f / 9 + i)}) scale(1.5)`} d="M0 0 C-34 20 -40 70 0 110 C40 70 34 20 0 0 Z" />)}</g>
      <path d="M-60 1262 C200 1236 420 1250 640 1240 C840 1232 960 1250 1140 1240 V1900 H-60 Z" fill="#0a1230" stroke={GOLD} strokeOpacity={0.6} strokeWidth={4} />
      <g transform={`translate(${shake} 0)`}>
        <VanaraFace x={360 - 14 * fall} y={880 + 70 * fall} s={1.42} tilt={interpolate(fall, [0, 1], [-2, -13], held)} look={[interpolate(see, [0, 1], [-0.2, 1], held), interpolate(f, [0, 6, 28, 36], [0, 1, 1, -0.5], held)]} pain={hit ? 1 - 0.55 * see : 0}>
          <g transform={`translate(${34 + 900 * (1 - fly)} ${262 - 260 * (1 - fly)}) rotate(-17)`}><rect x={0} y={-8} width={330} height={16} fill="#e2b04a" stroke={INK} strokeWidth={3} /><path d="M300 -8 l34 -40 h46 l-28 40 Z M300 8 l34 40 h46 l-28 -40 Z" fill="#fff0c4" stroke={INK} strokeWidth={3} />{fly < 1 ? <path d="M0 0 L-46 -20 V20 Z" fill={LIGHT} /> : null}</g>
        </VanaraFace>
      </g>
      {f > 5 && f < 15 ? <g stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={1 - (f - 5) / 10}>{Array.from({ length: 9 }, (_, i) => { const a = (i * Math.PI * 2) / 9, r = 70 + 20 * (f - 5); return <path key={i} d={`M${400 + r * Math.cos(a)} ${1240 + r * Math.sin(a)} l${60 * Math.cos(a)} ${60 * Math.sin(a)}`} />; })}</g> : null}
    </>
  );
};

// Episode 10. Ravana's ten faces fill the hall behind him; on the other side, a light.
export const brotherOrRight = ({ frame: f }: P) => {
  const door = ramp(f, 56, 68), look = interpolate(f, [0, 20, 26, 56, 62, 78, 82], [0, 0, -1, -1, 1, 1, 0], held), loom = 1 + 0.05 * ramp(f, 0, 60), glow = 0.5 + 0.12 * Math.sin(f / 4);
  return (
    <>
      <rect x={-60} y={-200} width={1200} height={2100} fill="#3a0a12" /><circle cx={330} cy={740} r={560} fill="#a8301c" opacity={glow} />
      <g transform={`translate(330 780) scale(${loom}) translate(-330 -780)`}>
        {[-5, 4, -4, 3, -3, 2, -2, 1, -1].map((i) => <Face key={i} x={330 + i * 128} y={760 + Math.abs(i) * 16} s={0.86} skin="#4b3a4a" edge="#d8803a" look={[(330 + i * 128 < 640 ? 0.7 : -0.7), 0.8]} brow={1} crown="#d99a2e" tache />)}
        <Face x={330} y={750} s={1.3} skin="#5a4350" edge="#ffb04a" robe="#7a1626" look={[0.8, 0.8]} brow={1} grit={0.7} crown="#ffbe3c" tache />
      </g>
      <g opacity={door}><path d={`M${1160 - 420 * door} 440 H1160 V1900 H${1160 - 560 * door} Z`} fill="#ffe7a0" /><circle cx={1010} cy={800} r={330} fill="#fff6d8" opacity={0.8} /><Person x={985} y={1130} h={520} who="rama" bare flip pose="ask" /></g>
      <Face x={610} y={1040} s={1.5} skin="#6d82b0" robe="#d5dbe8" tilt={interpolate(f, [20, 28, 56, 64], [0, -5, -5, 5], held)} look={[look, look < 0 ? -0.6 * -look : -0.2]} brow={-0.7 - 0.2 * door} wide={0.5} crown={GOLD} tache />
    </>
  );
};

// Episode 11. The king and the woman he loves; then his son, who gives up the crown.
export const sonPays = ({ frame: f }: P) => {
  const near = ramp(f, 0, 34), son = ramp(f, 56, 70), k = son * (2 - son), lift = ramp(f, 72, 98);
  return (
    <>
      <Sky index={1} frame={f} moon={[540, 720, 300]} /><River frame={f} />
      <g transform={`translate(0 ${-30 * k})`} opacity={1 - 0.5 * k}>
        <Face x={210 + 90 * near - 70 * k} y={860} s={1.36} robe="#2e6f6a" hair="#c4c9d6" beard tilt={8} look={[1, 0]} brow={-0.3} smile={1} crown={GOLD} />
        <Face x={870 - 90 * near + 70 * k} y={880} s={1.26} skin="#a86a42" lady="#4fb3c8" robe="#2f8299" tilt={-8} look={[-1, 0.2]} smile={0.8} />
        <g fill="#ff6f7d" stroke={INK} strokeWidth={3}>{[0, 1, 2].map((i) => { const t = ((f + i * 16) % 48) / 48; return <path key={i} transform={`translate(${540 + 30 * Math.sin(f / 7 + i * 2)} ${830 - 270 * t}) scale(${1.5 + 1.2 * t})`} opacity={(1 - t) * (1 - k)} d="M0 18 C-30 -2 -22 -24 -8 -22 C-3 -21 0 -16 0 -13 C0 -16 3 -21 8 -22 C22 -24 30 -2 0 18 Z" />; })}</g>
      </g>
      <rect x={-60} y={-200} width={1200} height={2100} fill="#060b1f" opacity={0.5 * k} />
      <g transform={`translate(0 ${1500 * (1 - k)})`}>
        <Face x={540} y={1010} s={1.75} skin="#a86a42" robe="#aeb9d4" tilt={-3} look={[0, interpolate(f, [70, 84], [0, 0.9], held)]} brow={-1} crown={GOLD} crownAt={[118 * lift, -46 * lift, 26 * lift]} /></g>
    </>
  );
};

// Episode 12, a leather puppet. He turns his face from her and puts up his hand.
export const notNow = ({ frame: f }: P) => {
  const away = ramp(f, 33, 43), sway = Math.sin(f / 9), weep = ramp(f, 42, 56), hope = 1 - ramp(f, 8, 20);
  return (
    <>
      <Face x={300 - 26 * away} y={700 + 34 * away} s={1.62} skin="#c98a55" lady="#c8483f" robe="#9e332c" tilt={6 + sway - 12 * away} look={[1 - 0.4 * weep, 0.1 + 0.8 * weep]} brow={-0.4 - 0.6 * away} smile={0.6 * hope} wide={0.5 * (1 - away)} tears={weep} frame={f} />
      <Face x={800 + 26 * away} y={690} s={1.62} skin="#a9623a" robe="#4f8a3c" tilt={-4 + sway + 13 * away} look={[-1 + 2 * away, 0.1]} brow={0.35 + 0.25 * away} crown={GOLD} tache />
      <g transform={`translate(${590 + 6 * sway} ${1330 - 450 * away}) rotate(${-10 - 4 * sway}) scale(1.35)`} fill="#a9623a" stroke={LIGHT} strokeWidth={5} strokeLinejoin="round">
        <path d="M-36 60 L-52 330 H60 L40 60 Z" fill="#4f8a3c" /><path d="M-40 92 H44" stroke={GOLD} strokeWidth={15} />
        {[-39, -13, 13, 39].map((x, i) => <rect key={x} x={x - 13} y={[-96, -116, -110, -84][i]} width={26} height={130} rx={13} />)}<path d="M50 34 C78 20 86 -10 98 -20 C116 -14 100 34 60 70 Z" /><rect x={-52} y={-26} width={104} height={104} rx={34} /><path d="M-30 14 C-10 -4 20 -2 40 12 M-24 40 C0 24 14 20 34 -8" fill="none" strokeWidth={3} />
      </g>
    </>
  );
};

// Episode 13, on the painted scroll. Duryodhana on one side, the two nephews on the other, and his eyes between them.
export const promiseOrNephews = ({ frame: f }: P) => {
  const eye = interpolate(f, [0, 6, 12, 34, 42, 62, 68, 80], [0, -1, -1, -1, 1, 1, 0, 0], held), left = f < 38 ? ramp(f, 0, 12) : 1 - 0.5 * ramp(f, 38, 46), right = ramp(f, 38, 48), I = "#2b1a12";
  return (
    <>
      <clipPath id="above"><rect x={0} y={-200} width={1080} height={1318} /></clipPath><g clipPath="url(#above)">
      <circle cx={540} cy={690} r={430} fill="#dba033" stroke={I} strokeWidth={6} /><g stroke={I} strokeWidth={5} opacity={0.75}>{Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12 + f / 260; return <path key={i} d={`M${540 + 446 * Math.cos(a)} ${690 + 446 * Math.sin(a)} L${540 + 500 * Math.cos(a)} ${690 + 500 * Math.sin(a)}`} strokeWidth={i % 2 ? 5 : 12} />; })}</g>
      <g transform={`translate(${-60 * (1 - left)} 0)`}><Face x={200} y={800} s={1} edge={I} skin="#b9793f" robe="#5d2c78" tilt={7} look={[1, -0.2]} brow={0.55} smile={0.9} crown="#b9853a" tache /></g>
      <g transform={`translate(${70 * (1 - right)} 0)`}><Face x={926} y={690} s={0.74} edge={I} skin="#cd8f4f" robe="#6f7d3a" tilt={-7} look={[-1, 0.1]} brow={-0.9} wide={0.6 * right} crown="#dba033" /><Face x={832} y={850} s={0.88} edge={I} skin="#cd8f4f" robe="#28456b" tilt={-6} look={[-1, -0.3]} brow={-0.9} wide={0.6 * right} crown="#dba033" /></g>
      <Face x={510} y={650} s={1.45} edge={I} skin="#cd8f4f" robe="#3f6f3a" tilt={5 * eye} look={[eye, 0.35]} brow={-0.55 + 0.25 * Math.sin(f / 6)} grit={0.25} crown="#dba033" tache />
      <g fill="#cfe4ff" stroke="#28456b" strokeWidth={3}>{[0, 1].map((i) => { const t = ((f + i * 18) % 36) / 36; return <path key={i} transform={`translate(${396 + i * 228} ${570 + 150 * t * t}) scale(1.8)`} opacity={1 - t} d="M0 -13 C8 0 7 10 0 10 C-7 10 -8 0 0 -13 Z" />; })}</g></g>
      <rect x={58} y={1096} width={964} height={42} fill="#a8321f" stroke={I} strokeWidth={5} /><g fill="#fff3d2" stroke={I} strokeWidth={3}>{Array.from({ length: 20 }, (_, i) => <path key={i} d={`M${82 + i * 48} 1104 l13 13 l-13 13 l-13 -13 Z`} />)}</g>
    </>
  );
};
