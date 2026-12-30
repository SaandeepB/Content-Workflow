// Episode 7 with SB's own character pictures: cut-outs that move over painted scenery. It replaced the first art, which is still in yudhishthira-dog.tsx.
// The pictures are not in the repo: engine/render.py copies them from data/cast/.
import { AbsoluteFill, Img, interpolate, random, staticFile } from "remotion";
import { held, type P, ramp } from "./parts";

const INK = "#1d130d", GOLD = "#e2ae4a";
type Who = "yudhishthira" | "bhima" | "arjuna" | "nakula" | "sahadeva" | "draupadi" | "dog" | "indra" | "dharma" | "rama";
type Pose = "front" | "turn" | "side" | "back" | "face1" | "face2" | "face3" | "face4";

// One cut-out. (x, y) is the middle of its lower edge. The others and the dog face right from the side; `flip` turns them.
export const Fig: React.FC<{ who: Who; pose: Pose; x: number; y: number; h: number; flip?: boolean; tilt?: number; o?: number; shadow?: boolean; tone?: string }> = ({ who, pose, x, y, h, flip, tilt = 0, o = 1, shadow, tone }) => o <= 0 ? null : (
  <>
    {shadow ? <div style={{ position: "absolute", left: x - h * 0.24, top: y - h * 0.035, width: h * 0.48, height: h * 0.07, borderRadius: "50%", background: "radial-gradient(rgba(20,16,40,.6), rgba(20,16,40,0) 70%)", opacity: o }} /> : null}
    <Img src={staticFile(`cast/${who}-${pose}.png`)} style={{ position: "absolute", left: x, top: y - h, height: h, width: "auto", maxWidth: "none", opacity: o, transformOrigin: "50% 100%", transform: `translateX(-50%) rotate(${tilt}deg) scaleX(${flip ? -1 : 1})`, filter: tone }} />
  </>
);
const Svg: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, overflow: "visible", opacity: o }}>{children}</svg>;
// A camera on the ground line: `cx` is what it looks at, `s` how close it is. The ground stays at the same height.
const FEET = 1250;
const Cam: React.FC<{ s: number; cx: number; children: React.ReactNode }> = ({ s, cx, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${540 - s * cx}px, ${FEET - s * FEET}px) scale(${s})` }}>{children}</div>;
const step = (f: number, i: number) => ({ dy: -Math.abs(Math.sin(f / 5 + i * 1.3)) * 12, tilt: Math.sin(f / 5 + i * 1.3) * 1.3 });

export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="p-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1f2a55" /><stop offset=".28" stopColor="#51588c" /><stop offset=".46" stopColor="#c98f86" /><stop offset=".6" stopColor="#f3c98d" /><stop offset="1" stopColor="#f7dfae" /></linearGradient>
    <linearGradient id="p-cold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#141d42" /><stop offset=".35" stopColor="#33467e" /><stop offset=".62" stopColor="#8fa3c8" /><stop offset="1" stopColor="#d5dcea" /></linearGradient>
    <linearGradient id="p-dawn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7a4a1c" /><stop offset=".3" stopColor="#d9943a" /><stop offset=".6" stopColor="#ffdf8f" /><stop offset="1" stopColor="#fff3cf" /></linearGradient>
    <linearGradient id="p-snow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1ecec" /><stop offset=".12" stopColor="#b7c0da" /><stop offset=".6" stopColor="#46558a" /><stop offset="1" stopColor="#1c2650" /></linearGradient>
    <linearGradient id="p-earth" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c08a55" /><stop offset=".12" stopColor="#8a5a3a" /><stop offset=".6" stopColor="#3d2a33" /><stop offset="1" stopColor="#1d1730" /></linearGradient>
    <linearGradient id="p-mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dfe3f0" stopOpacity="0" /><stop offset="1" stopColor="#dfe3f0" stopOpacity=".85" /></linearGradient>
    <linearGradient id="p-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9a6" /><stop offset=".45" stopColor="#e0a53c" /><stop offset="1" stopColor="#8a5418" /></linearGradient>
    <linearGradient id="p-tower" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#fff8e0" /><stop offset=".55" stopColor="#ffe2a0" /><stop offset="1" stopColor="#d9983c" /></linearGradient>
    <linearGradient id="p-door" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#e8b04a" /><stop offset=".5" stopColor="#b9771f" /><stop offset="1" stopColor="#7d4a12" /></linearGradient>
    <radialGradient id="p-glow"><stop offset="0" stopColor="#fff7d8" /><stop offset=".35" stopColor="#ffe59a" stopOpacity=".75" /><stop offset="1" stopColor="#ffd46a" stopOpacity="0" /></radialGradient>
    <radialGradient id="p-sun"><stop offset="0" stopColor="#fffdf0" /><stop offset=".8" stopColor="#ffeec0" /><stop offset="1" stopColor="#ffdf95" /></radialGradient>
    <filter id="p-paint" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".014 .03" numOctaves={3} seed={7} /><feDisplacementMap in="SourceGraphic" scale={12} xChannelSelector="R" yChannelSelector="G" /></filter>
    <filter id="p-soft"><feGaussianBlur stdDeviation="14" /></filter>
  </defs>
);
// Paper grain over the whole picture, so the cut-outs and the scenery share one surface.
const Grain: React.FC = () => <AbsoluteFill style={{ mixBlendMode: "multiply", opacity: 0.5 }}><svg width="1080" height="1920"><filter id="p-grain"><feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves={4} seed={5} /><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .42  0 0 0 0 .3  .9 .5 0 0 -.45" /></filter><rect width="1080" height="1920" filter="url(#p-grain)" /></svg></AbsoluteFill>;

// A snow peak with a lit side and a shaded side.
const Peak: React.FC<{ x: number; y: number; w: number; base: number; seed: string; lit: string; shade: string; line?: number }> = ({ x, y, w, base, seed, lit, shade, line = 4 }) => {
  const n = 9, r = (k: string) => random(seed + k) - 0.5, h = base - y;
  const slope = (d: number) => Array.from({ length: n }, (_, i) => { const t = (i + 1) / n; return [x + d * w * t + r(`${d}${i}`) * w * 0.09, y + h * Math.pow(t, 0.92) + r(`y${d}${i}`) * h * 0.05]; });
  const ridge = Array.from({ length: n }, (_, i) => { const t = (i + 1) / n; return [x + (i % 2 ? 1 : -1) * w * 0.035 * (0.5 + t) + r(`r${i}`) * w * 0.09 + w * (0.04 + 0.12 * t), y + h * t]; });
  const path = (p: number[][]) => p.map(([a, b]) => `L${a.toFixed(1)} ${b.toFixed(1)}`).join(" "), L = slope(-1), R = slope(1);
  return (
    <g stroke={INK} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${x} ${y} ${path(L)} ${path([...ridge].reverse())} Z`} fill={lit} strokeWidth={line * 0.4} />
      <path d={`M${x} ${y} ${path(R)} ${path([...ridge].reverse())} Z`} fill={shade} strokeWidth={line * 0.4} />
      <path d={`M${x} ${y} ${path(L)} M${x} ${y} ${path(R)}`} fill="none" strokeWidth={line} />
      <g fill="none" strokeWidth={line * 0.55} opacity={0.55}>{L.slice(1, 6).map(([a, b], i) => <path key={i} d={`M${a + w * 0.1} ${b} q${w * 0.05} ${h * 0.05} ${w * 0.02} ${h * 0.12}`} />)}{R.slice(1, 6).map(([a, b], i) => <path key={i} d={`M${a - w * 0.12} ${b} q${-w * 0.05} ${h * 0.06} ${-w * 0.01} ${h * 0.13}`} />)}</g>
    </g>
  );
};
// Two rows of mountains. `move` slides them past the walkers.
export const Range: React.FC<{ move?: number; warm?: boolean; top?: number }> = ({ move = 0, warm, top = 560 }) => (
  <g filter="url(#p-paint)">
    <g transform={`translate(${-move * 0.25} 0)`}>{[[-40, 170, 380], [330, 20, 430], [700, 140, 400], [1080, 40, 420], [1430, 150, 380]].map(([x, y, w], i) => <Peak key={i} x={x} y={top + y} w={w} base={1290} seed={`far${i}`} lit={warm ? "#f6d9bd" : "#c9d3ea"} shade={warm ? "#a58aa6" : "#7f90ba"} line={3} />)}</g>
    <rect x={-60} y={top + 220} width={1200} height={1290 - top - 220} fill="url(#p-mist)" opacity={warm ? 0.45 : 0.6} />
    <g transform={`translate(${-move * 0.6} 0)`}>{[[120, 340, 330], [560, 420, 300], [960, 300, 350], [1370, 400, 320], [1760, 330, 340]].map(([x, y, w], i) => <Peak key={i} x={x} y={top + y} w={w} base={1300} seed={`near${i}`} lit={warm ? "#fff0d8" : "#eef1f8"} shade={warm ? "#8d7ca6" : "#5f73a8"} />)}</g>
    <rect x={-60} y={1000} width={1200} height={260} fill="url(#p-mist)" opacity={0.7} />
  </g>
);
const Field: React.FC<{ fill: "p-snow" | "p-earth"; move?: number }> = ({ fill, move = 0 }) => (
  <g>
    <path d="M-60 1215 C200 1180 420 1235 640 1205 C820 1182 980 1212 1140 1192 V1980 H-60 Z" fill={`url(#${fill})`} stroke={INK} strokeWidth={5} />
    <g stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.35}>{Array.from({ length: 22 }, (_, i) => { const y = 1235 + random(`gy${i}`) * 330, x = ((random(`gx${i}`) * 1400 - move * (0.9 + (y - 1235) / 500)) % 1400 + 1400) % 1400 - 160; return <path key={i} d={`M${x} ${y} q${30 + 50 * random(`gl${i}`)} -10 ${70 + 90 * random(`gl${i}`)} 0`} />; })}</g>
  </g>
);
const Flakes: React.FC<{ frame: number; n?: number }> = ({ frame, n = 90 }) => <Svg><g fill="#fff">{Array.from({ length: n }, (_, i) => { const z = random(`z${i}`); return <circle key={i} cx={((random(`a${i}`) * 1200 - frame * (1.5 + 3 * z)) % 1200 + 1200) % 1200 - 60} cy={(random(`c${i}`) * 1980 + frame * (3 + 5 * z)) % 1980 - 30} r={2 + 6 * z * z} opacity={0.45 + 0.45 * z} />; })}</g></Svg>;
export const Beams: React.FC<{ x: number; y: number; frame: number; o: number; fill?: string }> = ({ x, y, frame, o, fill = "#fff2c0" }) => <g transform={`translate(${x} ${y}) rotate(${frame * 0.3})`} fill={fill} opacity={o}>{Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M-10 -80 L-110 -1500 H110 L10 -80 Z" opacity={i % 2 ? 0.28 : 0.5} />)}</g>;
export const Cloud: React.FC<{ x: number; y: number; s: number; fill?: string; o?: number }> = ({ x, y, s, fill = "#fffaf0", o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-196 58 C-262 44 -240 -36 -170 -34 C-160 -96 -70 -112 -40 -58 C0 -128 116 -112 120 -34 C190 -52 246 10 200 54 C176 92 118 92 92 70 C60 104 -10 104 -36 74 C-70 102 -150 98 -196 58 Z" fill={fill} stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d="M-150 18 C-130 -10 -96 -8 -84 14 M-10 -8 C14 -40 60 -34 72 0 M120 26 C140 6 164 10 174 30" fill="none" stroke="#c9a15a" strokeWidth={5} strokeLinecap="round" /></g>;

// A curved tower with bands, a ribbed ring and a pot on top.
const Spire: React.FC<{ x: number; y: number; w: number; fill?: string }> = ({ x, y, w, fill = "url(#p-gold)" }) => {
  const side = (t: number) => w * (1 - 0.7 * Math.pow(t, 1.9)), H = w * 3.1;
  return <g transform={`translate(${x} ${y})`}><path d={`M${-w - 10} 0 H${w + 10} V-14 H${w} C${w * 0.98} ${-H * 0.5} ${w * 0.62} ${-H * 0.82} ${w * 0.3} ${-H} H${-w * 0.3} C${-w * 0.62} ${-H * 0.82} ${-w * 0.98} ${-H * 0.5} ${-w} -14 H${-w - 10} Z`} fill={fill} />
    <path d={`M${-w * 0.36} -14 C${-w * 0.34} ${-H * 0.5} ${-w * 0.2} ${-H * 0.82} ${-w * 0.1} ${-H} M${w * 0.36} -14 C${w * 0.34} ${-H * 0.5} ${w * 0.2} ${-H * 0.82} ${w * 0.1} ${-H}`} fill="none" strokeWidth={3} />{[0.2, 0.38, 0.55, 0.7, 0.84].map((k) => <path key={k} d={`M${-side(k)} ${-H * k} H${side(k)}`} strokeWidth={3} />)}
    <ellipse cy={-H - 7} rx={w * 0.42} ry={9} fill="#ffe08c" strokeWidth={3} /><path d={`M${-w * 0.18} ${-H - 16} q${-w * 0.14} -18 ${w * 0.18} -30 q${w * 0.32} 12 ${w * 0.18} 30 Z M0 ${-H - 46} v-16`} fill="#ffe08c" strokeWidth={3.5} /></g>;
};
// A bank of cloud or snow across the bottom, in front of a close-up. The words sit on it.
const Bank: React.FC<{ y?: number; frame: number; fill?: string; edge?: string }> = ({ y = 1470, frame, fill = "#2a2f5c", edge = "#cfd6ea" }) => <Svg><g stroke={INK} strokeWidth={5}>{[[0, edge, 1], [58, fill, -1]].map(([d, c, k], n) => <path key={n} transform={`translate(${Number(k) * 22 * Math.sin(frame / 40)} ${y + Number(d)})`} d="M-120 60 C-60 -30 60 -40 130 20 C190 -60 340 -60 400 14 C470 -50 590 -46 650 22 C720 -52 850 -50 900 20 C980 -40 1130 -30 1220 60 V620 H-120 Z" fill={String(c)} />)}</g></Svg>;

// Indra's city, on clouds.
export const Palace: React.FC<{ x: number; y: number; s: number; frame: number }> = ({ x, y, s, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy={-190} r={760} fill="url(#p-glow)" />
    <g stroke={INK} strokeWidth={5} strokeLinejoin="round">{[-4, 4, -3, 3, -2, 2, -1, 1, 0].map((i) => {
      const cx = i * 92, h = 470 - Math.abs(i) * 84 + (i % 2 ? 34 : 0), w = i ? 46 : 62;
      return <g key={i}><path d={`M${cx - w} 40 V${-h} H${cx + w} V40 Z`} fill="url(#p-tower)" /><Spire x={cx} y={-h} w={w} />
        {[0.72, 0.4].map((k) => <path key={k} d={`M${cx - 17} ${-h * k + 34} v-40 a17 17 0 0 1 34 0 v40 Z`} fill="#a8611f" strokeWidth={3} />)}</g>;
    })}</g>
    {[[-330, 70, 1.1], [330, 76, 1.15], [-120, 92, 1.25], [140, 96, 1.2]].map(([cx, cy, k], i) => <Cloud key={i} x={cx + 12 * Math.sin(frame / 26 + i)} y={cy} s={k} />)}
  </g>
);

const Boss: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4}>{Array.from({ length: 8 }, (_, i) => <ellipse key={i} transform={`rotate(${i * 45})`} cy={-r * 0.72} rx={r * 0.28} ry={r * 0.44} fill="#f3c765" />)}<circle r={r * 0.44} fill="url(#p-gold)" /></g>;
// One leaf of heaven's gate; it hangs on the outside and meets the other in the middle.
const Leaf: React.FC<{ k: 1 | -1; shut: number; jolt: number }> = ({ k, shut, jolt }) => (
  <g transform={`translate(${540 + k * 450 * (1 - shut) + jolt} 0) scale(${k} 1)`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M0 600 H640 V1980 H0 Z" fill="url(#p-door)" /><path d="M0 600 H34 V1980 H0 Z" fill="url(#p-gold)" />
    {[700, 1060, 1420].map((y) => <g key={y}><path d={`M74 ${y} H500 V${y + 320} H74 Z`} fill="#9a5f1c" /><path d={`M100 ${y + 26} H474 V${y + 294} H100 Z`} fill="url(#p-door)" strokeWidth={3} /><Boss x={287} y={y + 160} r={92} />{[[134, 60], [440, 60], [134, 260], [440, 260]].map(([x, d]) => <circle key={`${x}${d}`} cx={x} cy={y + d} r={13} fill="#ffe08c" strokeWidth={3} />)}</g>)}
    <g fill="none"><circle cx={66} cy={1190} r={46} strokeWidth={28} /><circle cx={66} cy={1190} r={46} stroke="#ffd87a" strokeWidth={16} /></g>
  </g>
);

// The chariot of the god: a gold car on a cloud, open at the front. The rider stands between its two halves.
const Car: React.FC<{ frame: number; children: React.ReactNode; x: number; y: number; s: number }> = ({ frame, children, x, y, s }) => (
  <div style={{ position: "absolute", left: x, top: y + Math.sin(frame / 13) * 8, width: 0, height: 0, transform: `scale(${s})` }}>
    <svg style={{ position: "absolute", left: -600, top: -1000, width: 1200, height: 1200, overflow: "visible" }} viewBox="-600 -1000 1200 1200">
      <circle cy={-420} r={760} fill="url(#p-glow)" />
      <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
        {[-1, 1].map((k) => <g key={k}><ellipse cx={k * 268} cy={-70} rx={58} ry={150} fill="#8a5418" /><ellipse cx={k * 278} cy={-70} rx={52} ry={140} fill="url(#p-gold)" /><ellipse cx={k * 278} cy={-70} rx={34} ry={104} fill="#6e4216" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${k * 278 - 34 * Math.cos(i * 0.785 + frame / 30)} ${-70 - 104 * Math.sin(i * 0.785 + frame / 30)} L${k * 278 + 34 * Math.cos(i * 0.785 + frame / 30)} ${-70 + 104 * Math.sin(i * 0.785 + frame / 30)}`} stroke="#ffd87a" strokeWidth={9} />)}<ellipse cx={k * 278} cy={-70} rx={13} ry={30} fill="#ffe9a6" /></g>)}
        <path d="M-196 -200 V-700 H-172 V-200 Z M196 -200 V-700 H172 V-200 Z" fill="url(#p-gold)" />
        <path d="M-250 -700 C-220 -790 -90 -800 0 -900 C90 -800 220 -790 250 -700 C200 -676 -200 -676 -250 -700 Z" fill="#a83232" /><path d="M-250 -700 C-200 -676 200 -676 250 -700 L244 -664 C200 -640 -200 -640 -244 -664 Z" fill="url(#p-gold)" /><path d="M0 -900 V-950" strokeWidth={8} /><circle cy={-958} r={13} fill={GOLD} />
        {[-3, -2, -1, 1, 2, 3].map((i) => <path key={i} d={`M${i * 66} -650 v26 m-8 0 h16 l-8 26 Z`} fill="#ffe08c" strokeWidth={3.5} />)}
      </g>
    </svg>
    {children}
    <svg style={{ position: "absolute", left: -600, top: -1000, width: 1200, height: 1200, overflow: "visible" }} viewBox="-600 -1000 1200 1200">
      <g stroke={INK} strokeWidth={6} strokeLinejoin="round">
        <path d="M-236 -268 C-160 -232 160 -232 236 -268 L206 -20 C120 16 -120 16 -206 -20 Z" fill="url(#p-gold)" /><path d="M-236 -268 C-160 -232 160 -232 236 -268 L232 -232 C156 -196 -156 -196 -232 -232 Z" fill="#a83232" />
        <Boss x={0} y={-108} r={66} />{[-1, 1].map((k) => <Boss key={k} x={k * 132} y={-116} r={42} />)}
      </g>
      {[[-250, 50, 1.05], [250, 54, 1.05], [0, 72, 1.35]].map(([cx, cy, k], i) => <Cloud key={i} x={cx + 10 * Math.sin(frame / 20 + i * 2)} y={cy} s={k} />)}
    </svg>
  </div>
);

// Everyone, first to last, with how tall each is beside the eldest
const LINE: [Who, number][] = [["yudhishthira", 1], ["bhima", 1.07], ["arjuna", 1.01], ["nakula", 0.98], ["sahadeva", 0.97], ["draupadi", 0.92]];
const FALLEN: [Who, number][] = LINE.slice(1).reverse() as [Who, number][]; // in the order they fall
const Vision: React.FC<{ x: number; y: number; r: number; o: number; children: React.ReactNode }> = ({ x, y, r, o, children }) => o <= 0 ? null : (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", overflow: "hidden", opacity: o, boxShadow: `0 0 0 7px ${INK}, 0 0 0 15px ${GOLD}, 0 0 90px 30px rgba(255,236,180,.6)` }}><div style={{ position: "absolute", left: r - x, top: r - y, width: 1080, height: 1920 }}>{children}</div></div>
);
const Lying: React.FC<{ who: Who; x: number; y: number; h: number; o?: number }> = ({ who, x, y, h, o }) => <Fig who={who} pose="side" x={x} y={y} h={h} tilt={-84} o={o} tone="saturate(.45) brightness(.92)" />;

// Frame numbers follow the narration.
export const yudhishthiraDogPainted: ((p: P) => React.ReactNode)[] = [
  // Heaven's gate closes behind the two of them
  ({ frame: f }) => {
    const shut = interpolate(f, [0, 52, 63, 67, 71], [0.06, 0.2, 1, 0.965, 1], held), sad = f >= 63, jolt = f > 62 && f < 76 ? Math.sin(f * 2.6) * 9 * (1 - (f - 62) / 14) : 0;
    return <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dawn)" /><Beams x={540} y={980} frame={f} o={0.8} /><Palace x={540} y={1080} s={0.82} frame={f} />
      <Leaf k={-1} shut={shut} jolt={jolt} /><Leaf k={1} shut={shut} jolt={jolt} />
      <path d="M-60 -60 H1140 V640 H-60 Z" fill="#2a1a24" /><path d="M-60 626 H1140 V678 H-60 Z" fill="url(#p-gold)" stroke={INK} strokeWidth={6} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={45 + i * 90} cy={652} r={11} fill="#fff0b8" stroke={INK} strokeWidth={3} />)}
      <rect x={-60} y={640} width={1200} height={1400} fill="#1c1430" opacity={0.42 * ramp(f, 58, 68)} /></Svg>
      <Fig who="yudhishthira" pose={sad ? "face3" : "face1"} x={365 + jolt * 0.4} y={1610} h={sad ? 850 : 864} tilt={sad ? 2 : 1.2 * Math.sin(f / 16)} />
      <Fig who="dog" pose={sad ? "face3" : "face4"} x={795 + jolt * 0.4} y={1640 + (sad ? 14 * ramp(f, 63, 74) : 6 * Math.sin(f / 5))} h={sad ? 640 : 680} tilt={sad ? 0 : 2 * Math.sin(f / 9)} /><Bank y={1500} frame={f} fill={sad ? "#2b2140" : "#e8c78c"} edge={sad ? "#7d6a86" : "#fff6de"} /><Grain /></>;
  },
  // They leave the city in single file, and a dog comes after them
  ({ frame: f }) => {
    const cx = interpolate(f, [0, 20, 78, 130, 176, 217], [1960, 1900, 1010, 880, 560, 560], held), move = f * 3 + cx * 0.35;
    return <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dusk)" /><circle cx={760} cy={900} r={420} fill="url(#p-glow)" /><circle cx={760} cy={900} r={120} fill="url(#p-sun)" />
      <g transform={`translate(${330 - (cx - 560) * 0.28} 1200) scale(.62)`} opacity={0.95} filter="url(#p-paint)"><g stroke={INK} strokeWidth={5} strokeLinejoin="round" fill="#6d4258">{[[-420, 260], [-300, 380], [-170, 300], [-40, 470], [110, 330], [240, 410], [370, 250]].map(([x, h], i) => <g key={i}><path d={`M${x - 62} 40 V${-h} H${x + 62} V40 Z`} /><Spire x={x} y={-h} w={62} fill="#8d5560" />{[0.25, 0.6].map((k) => <path key={k} d={`M${x - 14} ${-h * k} v-30 a14 14 0 0 1 28 0 v30 Z`} fill="#ffd47e" strokeWidth={3} />)}</g>)}</g></g>
      <Field fill="p-earth" move={move} /></Svg>
      <Cam s={1} cx={cx}>
        {LINE.map(([w, k], i) => { const s = step(f, i); return <Fig key={w} who={w} pose="side" flip={w === "yudhishthira"} x={2060 - i * 290} y={FEET + s.dy + (i % 2) * 14} h={790 * k} tilt={s.tilt} shadow />; })}
        <Fig who="dog" pose="side" x={interpolate(f, [158, 200], [-120, 330], held)} y={FEET + 26 - Math.abs(Math.sin(f / 3.4)) * 14} h={400} tilt={Math.sin(f / 3.4) * 1.6} shadow />
      </Cam><Grain /></>;
  },
  // One by one they fall in the snow, and two walk on
  ({ frame: f }) => {
    const FALL = [94, 126, 158, 183, 210], X = (i: number) => 700 + i * 280, zoom = interpolate(f, [0, 66, 92, 226, 262, 325], [0.47, 0.5, 0.92, 0.92, 0.9, 0.5], held);
    const cx = interpolate(f, [0, 66, 92, 116, 130, 148, 162, 176, 188, 202, 214, 226, 250], [1330, 1330, X(0) + 60, X(0) + 60, X(1) + 60, X(1) + 60, X(2) + 60, X(2) + 60, X(3) + 60, X(3) + 60, X(4) + 60, X(4) + 60, X(5) - 160], held), move = f * 3.2 + cx * 0.3;
    return <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-cold)" /><circle cx={820} cy={520} r={420} fill="url(#p-glow)" opacity={0.7} /><circle cx={820} cy={520} r={86} fill="url(#p-sun)" /><Range move={move * 0.35} top={470} /><Field fill="p-snow" move={move} /></Svg>
      <Cam s={zoom} cx={cx}>
        {FALLEN.map(([w, k], i) => { const d = ramp(f, FALL[i], FALL[i] + 15), s = d ? { dy: 0, tilt: 0 } : step(f, i); return <Fig key={w} who={w} pose="side" x={X(i) - 3.2 * Math.max(0, f - FALL[i])} y={FEET + s.dy + 20 * d} h={790 * k} tilt={s.tilt - 84 * d * d} o={1 - ramp(f, FALL[i] + 17, FALL[i] + 34)} shadow={!d} />; })}
        {FALLEN.map((_, i) => { const t = ramp(f, FALL[i] + 11, FALL[i] + 34); return t > 0 && t < 1 ? <Svg key={i}>{Array.from({ length: 16 }, (_, j) => <circle key={j} cx={X(i) - 380 + (j - 8) * 52 * (0.8 + 0.5 * t)} cy={FEET - 20 - 170 * Math.sin(Math.PI * t) * random(`p${j}`)} r={26 + 46 * random(`q${j}`)} fill="#fff" opacity={0.85 * (1 - t)} />)}</Svg> : null; })}
        <Fig who="yudhishthira" pose="side" flip x={X(5)} y={FEET + step(f, 2).dy} h={790} tilt={step(f, 2).tilt} shadow />
        <Fig who="dog" pose="side" x={interpolate(f, [0, 90, 226, 256], [330, 330, 1420, 1690], held)} y={FEET + 26 - Math.abs(Math.sin(f / 3.4)) * 13} h={400} tilt={Math.sin(f / 3.4) * 1.6} shadow />
      </Cam><Flakes frame={f} /><Grain /></>;
  },
  // Indra comes down in his chariot
  ({ frame: f }) => {
    const t = 1 - (1 - ramp(f, 4, 104)) ** 3;
    return <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-cold)" /><Range top={560} /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dawn)" opacity={0.55 * t} /><Beams x={600} y={interpolate(t, [0, 1], [100, 640])} frame={f} o={0.55 * t} /><Field fill="p-snow" /></Svg>
      <Car x={interpolate(t, [0, 1], [900, 660])} y={interpolate(t, [0, 1], [330, 1120])} s={interpolate(t, [0, 1], [0.3, 0.8])} frame={f}><Fig who="indra" pose="front" x={0} y={-60} h={600} /></Car>
      <Fig who="yudhishthira" pose="back" x={220} y={1390} h={840} tilt={-1.2 * ramp(f, 20, 60)} tone={`brightness(${0.82 + 0.1 * t})`} shadow /><Fig who="dog" pose="back" x={500} y={1420} h={430} tilt={1.4 * Math.sin(f / 7)} tone={`brightness(${0.82 + 0.1 * t})`} shadow /><Flakes frame={f} n={50} /><Grain /></>;
  },
  // This dog is devoted to me
  ({ frame: f }) => {
    const glad = f > 98;
    return <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dusk)" /><Range warm top={560} /><circle cx={700} cy={1000} r={620} fill="url(#p-glow)" opacity={0.35 + 0.5 * ramp(f, 6, 40)} /><Field fill="p-snow" /></Svg>
      <Fig who="yudhishthira" pose="turn" flip x={330} y={1660} h={1240} tilt={0.8 * Math.sin(f / 22)} />
      <Fig who="dog" pose="turn" flip x={770} y={1430 + 5 * Math.sin(f / 5)} h={650} tilt={glad ? 1.5 * Math.sin(f / 3) : 0.8 * Math.sin(f / 9)} shadow /><Flakes frame={f} n={40} /><Grain /></>;
  },
  // Indra refuses; the brothers in the snow; the dog
  ({ frame: f }) => f < 124 ? (
    <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dawn)" /><Beams x={560} y={820} frame={f} o={0.7} />{[[150, 1240, 1.6], [930, 1200, 1.7]].map(([x, y, s], i) => <Cloud key={i} x={x + 14 * Math.sin(f / 24 + i)} y={y} s={s} />)}</Svg>
      <Fig who="indra" pose={f < 46 ? "face4" : "face1"} x={540} y={1560} h={interpolate(f, [0, 124], [1090, 1150], held)} tilt={f < 46 ? 1.6 * Math.sin(f / 5) * (1 - ramp(f, 20, 40)) : 0} /><Bank y={1390} frame={f} fill="#5b3a4a" edge="#ffe9bd" /><Grain /></>
  ) : f < 183 ? (
    <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-cold)" /><Range move={(f - 124) * 1.2} top={330} /><g transform="translate(0 -230)"><Field fill="p-snow" move={(f - 124) * 1.5} /></g><rect x={-60} y={1700} width={1200} height={300} fill="#1c2650" /></Svg>
      {([["draupadi", 470, 1030, 330], ["sahadeva", 1010, 1050, 350], ["nakula", 400, 1130, 400], ["arjuna", 1050, 1160, 450], ["bhima", 730, 1275, 600]] as [Who, number, number, number][]).map(([w, x, y, h]) => { const at = x - (f - 124) * 0.4 * (h / 400); return <div key={w}><Lying who={w} x={at} y={y} h={h} /><Svg><path d={`M${at - h * 1.08} ${y + h * 0.17} C${at - h * 0.9} ${y - h * 0.02} ${at - h * 0.62} ${y + h * 0.1} ${at - h * 0.45} ${y + h * 0.02} C${at - h * 0.2} ${y - h * 0.08} ${at + h * 0.02} ${y - h * 0.02} ${at + h * 0.16} ${y + h * 0.17} Z`} fill="#cdd5e8" filter="url(#p-soft)" /></Svg></div>; })}
      <Flakes frame={f} n={120} /><Grain /></>
  ) : (
    <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dusk)" /><Range warm top={620} /><circle cx={540} cy={1000} r={640} fill="url(#p-glow)" opacity={0.7} /></Svg>
      <Fig who="dog" pose="face1" x={540} y={1620} h={interpolate(f, [183, 222], [960, 1010], held)} tilt={-3 * ramp(f, 188, 200)} /><Bank y={1430} frame={f} /><Flakes frame={f} n={40} /><Grain /></>
  ),
  // They were dead. While they lived I never left them. I will not leave this dog
  ({ frame: f }) => f < 112 ? (
    <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-cold)" /><Range move={f * 0.5} top={520} /></Svg>
      <Fig who="yudhishthira" pose="face3" x={540} y={1640} h={interpolate(f, [0, 112], [960, 1040], held)} tilt={-1.5 * ramp(f, 56, 76)} /><Bank y={1440} frame={f} /><Flakes frame={f} n={110} /><Grain /></>
  ) : f < 175 ? (
    <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dusk)" /><circle cx={540} cy={860} r={700} fill="url(#p-glow)" opacity={0.9} /><circle cx={540} cy={820} r={170} fill="url(#p-sun)" /><Field fill="p-earth" /></Svg>
      <Cam s={interpolate(f, [112, 175], [1, 1.07], held)} cx={540}>{([["arjuna", 270, 710, -34], ["bhima", 800, 760, -34], ["nakula", 110, 650, 0], ["sahadeva", 975, 645, 0], ["draupadi", 400, 640, 18], ["yudhishthira", 590, 740, 26]] as [Who, number, number, number][]).map(([w, x, h, dy], i) => <Fig key={w} who={w} pose="front" x={x} y={FEET - 10 + dy} h={h} tilt={0.7 * Math.sin(f / 12 + i)} shadow />)}</Cam><Grain /></>
  ) : (
    <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dusk)" /><Range warm top={560} /><Palace x={820} y={760} s={0.42} frame={f} /><Field fill="p-snow" /></Svg>
      <Fig who="yudhishthira" pose="front" x={390} y={1430} h={interpolate(f, [175, 285], [960, 1010], held)} shadow /><Fig who="dog" pose="front" x={760} y={1440} h={interpolate(f, [175, 285], [560, 590], held)} tilt={1.2 * Math.sin(f / 6)} shadow /><Flakes frame={f} n={40} /><Grain /></>
  ),
  // The dog is Dharma
  ({ frame: f }) => {
    const white = ramp(f, 30, 56), t = ramp(f, 52, 78);
    return f < 172 ? (
      <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dusk)" /><Range warm top={560} /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dawn)" opacity={0.75 * white} /><Beams x={620} y={880} frame={f} o={0.9 * white} /><Field fill="p-snow" /><circle cx={620} cy={940} r={420 + 260 * white} fill="url(#p-glow)" opacity={0.25 + 0.75 * white} /></Svg>
        <Fig who="dog" pose="front" x={620} y={1400} h={620 + 60 * white} o={1 - ramp(f, 54, 64)} tone={`brightness(${1 + 1.3 * white}) drop-shadow(0 0 ${40 * white}px #fff2b0)`} />
        <Fig who="dharma" pose="front" x={640} y={1390} h={700 + 260 * t} o={ramp(f, 52, 66)} tone={`brightness(${2.2 - 1.2 * ramp(f, 58, 90)}) drop-shadow(0 0 34px #fff2b0)`} />
        <Fig who="yudhishthira" pose="side" flip x={interpolate(f, [100, 134], [-240, 170], held)} y={1420} h={880} shadow /><Grain /></>
    ) : (
      <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dawn)" /><Beams x={540} y={860} frame={f} o={0.9} /><circle cx={540} cy={900} r={620} fill="url(#p-glow)" /></Svg><Fig who="dharma" pose="face1" x={540} y={1600} h={interpolate(f, [172, 247], [960, 1020], held)} /><Bank y={1370} frame={f} fill="#5b3a4a" edge="#ffe9bd" /><Grain /></>
    );
  },
  // The question
  ({ frame: f }) => <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dawn)" /><Beams x={540} y={760} frame={f} o={0.5} /><Palace x={540} y={850} s={0.7} frame={f} /><Range warm top={1010} /><Field fill="p-snow" /></Svg>
    <Fig who="yudhishthira" pose="back" x={410} y={1300} h={560} shadow tone="brightness(.9)" /><Fig who="dog" pose="back" x={640} y={1310} h={290} tilt={1.5 * Math.sin(f / 5)} shadow tone="brightness(.9)" /><Flakes frame={f} n={30} /><Grain /></>,
  // Teaser: Rama before the throne; its light goes out, and he walks into the forest
  ({ frame: f }) => {
    const off = ramp(f, 60, 96), wood = ramp(f, 100, 116), walk = ramp(f, 104, 190);
    return <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dawn)" /><Beams x={540} y={760} frame={f} o={0.6 * (1 - off)} />
      <g stroke={INK} strokeWidth={6} strokeLinejoin="round">{[-1, 1].map((k) => <g key={k}><path d={`M${540 + k * 420 - 46} 1200 V420 H${540 + k * 420 + 46} V1200 Z`} fill="url(#p-tower)" /><path d={`M${540 + k * 420 - 70} 430 H${540 + k * 420 + 70} V372 H${540 + k * 420 - 70} Z M${540 + k * 420 - 70} 1200 H${540 + k * 420 + 70} V1130 H${540 + k * 420 - 70} Z`} fill="url(#p-gold)" /></g>)}
        <path d="M-60 1190 H1140 V1980 H-60 Z" fill="#7a3440" />
        <g transform="translate(700 0)"><path d="M-260 1240 L-210 1160 H210 L260 1240 Z" fill="url(#p-gold)" /><path d="M-190 1090 V680 C-190 540 -60 540 0 440 C60 540 190 540 190 680 V1090 Z" fill="url(#p-gold)" /><path d="M-142 1060 V700 C-142 590 -46 590 0 512 C46 590 142 590 142 700 V1060 Z" fill="#a83232" /><Boss x={0} y={670} r={54} /><path d="M-236 950 H-172 V1168 H-236 Z M172 950 H236 V1168 H172 Z M-216 1036 H216 V1110 H-216 Z" fill="url(#p-gold)" /><path d="M-168 1000 C-110 970 110 970 168 1000 V1042 H-168 Z" fill="#c9484a" /></g></g>
      <rect x={-60} y={-60} width={1200} height={2040} fill="#101a34" opacity={0.74 * off} /></Svg>
      <Fig who="rama" pose="front" x={340 - 40 * off} y={1262} h={830} tilt={0.5 * Math.sin(f / 20)} shadow />
      <Svg o={wood}><rect x={-60} y={-60} width={1200} height={2040} fill="#17363a" /><circle cx={540} cy={760} r={560} fill="url(#p-glow)" opacity={0.55} />
        {[[430, 90, 0.5], [668, 96, 0.5], [300, 120, 0.7], [800, 126, 0.7]].map(([x, w, z], i) => <g key={i} stroke={INK} strokeWidth={4}><path d={`M${x - w * 0.42} -60 C${x - w * 0.3} 500 ${x - w * 0.36} 860 ${x - w * 0.62} ${1120 + 60 * z} H${x + w * 0.62} C${x + w * 0.36} 860 ${x + w * 0.3} 500 ${x + w * 0.42} -60 Z`} fill={z > 0.6 ? "#27504c" : "#3b6b62"} /></g>)}
        <path d="M-60 1150 C240 1120 420 1160 560 1140 C760 1118 920 1160 1140 1136 V1980 H-60 Z" fill="#1c3a34" stroke={INK} strokeWidth={5} /><path d="M470 1146 C520 1200 430 1260 330 1420 H820 C740 1270 640 1210 612 1144 Z" fill="#c49a62" stroke={INK} strokeWidth={4} opacity={0.75} /></Svg>
      <Fig who="rama" pose="back" x={545 + 6 * Math.sin(f / 9)} y={1270 - 70 * walk - Math.abs(Math.sin(f / 5)) * 8} h={740 - 170 * walk} tilt={Math.sin(f / 5) * 1.1} o={wood} shadow />
      <Svg o={wood}>{[[70, 200, -1], [1010, 210, 1]].map(([x, w, d], i) => <g key={i} transform={`translate(${d * 260 * (1 - ramp(f, 100, 140))} 0)`} stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d={`M${x - w * 0.5} -60 C${x - w * 0.36} 500 ${x - w * 0.46} 900 ${x - w * 0.9} 1400 H${x + w * 0.9} C${x + w * 0.46} 900 ${x + w * 0.36} 500 ${x + w * 0.5} -60 Z`} fill="#0f2628" /><path d={`M${x - 24} 340 q16 220 -6 420 M${x + 28} 240 q-20 300 8 700`} fill="none" strokeWidth={4} opacity={0.6} />{[0, 1, 2, 3, 4].map((j) => <path key={j} transform={`translate(${x - d * (90 + 56 * j)} ${400 + 26 * j + (i % 2) * 40 + 6 * Math.sin(f / 18 + j)}) rotate(${d * (30 + 20 * j)})`} d="M0 -90 C54 -50 54 40 0 90 C-54 40 -54 -50 0 -90 Z" fill={j % 2 ? "#2f6350" : "#3d7a5a"} />)}</g>)}</Svg><Grain /></>;
  },
];
