// The painted look: SB's own character pictures, cut out, moving over painted scenery. Used by the episodes with `art` in topics.json.
// The pictures are not in the repo: engine/render.py copies them from data/cast/.
import { AbsoluteFill, Img, interpolate, random, staticFile } from "remotion";

export const INK = "#1d130d", GOLD = "#e2ae4a";
export type Who = "yudhishthira" | "bhima" | "arjuna" | "nakula" | "sahadeva" | "draupadi" | "dog" | "indra" | "dharma" | "rama";
export type Pose = "front" | "turn" | "side" | "back" | "face1" | "face2" | "face3" | "face4";

// One cut-out. (x, y) is the middle of its lower edge. The others and the dog face right from the side; `flip` turns them.
export const Fig: React.FC<{ who: Who; pose: Pose; x: number; y: number; h: number; flip?: boolean; tilt?: number; o?: number; shadow?: boolean; tone?: string }> = ({ who, pose, x, y, h, flip, tilt = 0, o = 1, shadow, tone }) => o <= 0 ? null : (
  <>
    {shadow ? <div style={{ position: "absolute", left: x - h * 0.24, top: y - h * 0.035, width: h * 0.48, height: h * 0.07, borderRadius: "50%", background: "radial-gradient(rgba(20,16,40,.6), rgba(20,16,40,0) 70%)", opacity: o }} /> : null}
    <Img src={staticFile(`cast/${who}-${pose}.png`)} style={{ position: "absolute", left: x, top: y - h, height: h, width: "auto", maxWidth: "none", opacity: o, transformOrigin: "50% 100%", transform: `translateX(-50%) rotate(${tilt}deg) scaleX(${flip ? -1 : 1})`, filter: tone }} />
  </>
);
export const Svg: React.FC<{ children: React.ReactNode; o?: number }> = ({ children, o = 1 }) => <svg viewBox="0 0 1080 1920" style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, overflow: "visible", opacity: o }}>{children}</svg>;
// A camera on the ground line: `cx` is what it looks at, `s` how close it is. The ground stays at the same height.
export const FEET = 1250;
export const Cam: React.FC<{ s: number; cx: number; children: React.ReactNode }> = ({ s, cx, children }) => <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, transformOrigin: "0 0", transform: `translate(${540 - s * cx}px, ${FEET - s * FEET}px) scale(${s})` }}>{children}</div>;
export const step = (f: number, i: number) => ({ dy: -Math.abs(Math.sin(f / 5 + i * 1.3)) * 12, tilt: Math.sin(f / 5 + i * 1.3) * 1.3 });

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
export const Grain: React.FC = () => <AbsoluteFill style={{ mixBlendMode: "multiply", opacity: 0.5 }}><svg width="1080" height="1920"><filter id="p-grain"><feTurbulence type="fractalNoise" baseFrequency=".035 .05" numOctaves={4} seed={5} /><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .42  0 0 0 0 .3  .9 .5 0 0 -.45" /></filter><rect width="1080" height="1920" filter="url(#p-grain)" /></svg></AbsoluteFill>;

// A snow peak with a lit side and a shaded side.
export const Peak: React.FC<{ x: number; y: number; w: number; base: number; seed: string; lit: string; shade: string; line?: number }> = ({ x, y, w, base, seed, lit, shade, line = 4 }) => {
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
export const Field: React.FC<{ fill: "p-snow" | "p-earth"; move?: number }> = ({ fill, move = 0 }) => (
  <g>
    <path d="M-60 1215 C200 1180 420 1235 640 1205 C820 1182 980 1212 1140 1192 V1980 H-60 Z" fill={`url(#${fill})`} stroke={INK} strokeWidth={5} />
    <g stroke={INK} strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.35}>{Array.from({ length: 22 }, (_, i) => { const y = 1235 + random(`gy${i}`) * 330, x = ((random(`gx${i}`) * 1400 - move * (0.9 + (y - 1235) / 500)) % 1400 + 1400) % 1400 - 160; return <path key={i} d={`M${x} ${y} q${30 + 50 * random(`gl${i}`)} -10 ${70 + 90 * random(`gl${i}`)} 0`} />; })}</g>
  </g>
);
export const Flakes: React.FC<{ frame: number; n?: number }> = ({ frame, n = 90 }) => <Svg><g fill="#fff">{Array.from({ length: n }, (_, i) => { const z = random(`z${i}`); return <circle key={i} cx={((random(`a${i}`) * 1200 - frame * (1.5 + 3 * z)) % 1200 + 1200) % 1200 - 60} cy={(random(`c${i}`) * 1980 + frame * (3 + 5 * z)) % 1980 - 30} r={2 + 6 * z * z} opacity={0.45 + 0.45 * z} />; })}</g></Svg>;
export const Beams: React.FC<{ x: number; y: number; frame: number; o: number; fill?: string }> = ({ x, y, frame, o, fill = "#fff2c0" }) => <g transform={`translate(${x} ${y}) rotate(${frame * 0.3})`} fill={fill} opacity={o}>{Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M-10 -80 L-110 -1500 H110 L10 -80 Z" opacity={i % 2 ? 0.28 : 0.5} />)}</g>;
export const Cloud: React.FC<{ x: number; y: number; s: number; fill?: string; o?: number }> = ({ x, y, s, fill = "#fffaf0", o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-196 58 C-262 44 -240 -36 -170 -34 C-160 -96 -70 -112 -40 -58 C0 -128 116 -112 120 -34 C190 -52 246 10 200 54 C176 92 118 92 92 70 C60 104 -10 104 -36 74 C-70 102 -150 98 -196 58 Z" fill={fill} stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d="M-150 18 C-130 -10 -96 -8 -84 14 M-10 -8 C14 -40 60 -34 72 0 M120 26 C140 6 164 10 174 30" fill="none" stroke="#c9a15a" strokeWidth={5} strokeLinecap="round" /></g>;

// A curved tower with bands, a ribbed ring and a pot on top.
export const Spire: React.FC<{ x: number; y: number; w: number; fill?: string }> = ({ x, y, w, fill = "url(#p-gold)" }) => {
  const side = (t: number) => w * (1 - 0.7 * Math.pow(t, 1.9)), H = w * 3.1;
  return <g transform={`translate(${x} ${y})`}><path d={`M${-w - 10} 0 H${w + 10} V-14 H${w} C${w * 0.98} ${-H * 0.5} ${w * 0.62} ${-H * 0.82} ${w * 0.3} ${-H} H${-w * 0.3} C${-w * 0.62} ${-H * 0.82} ${-w * 0.98} ${-H * 0.5} ${-w} -14 H${-w - 10} Z`} fill={fill} />
    <path d={`M${-w * 0.36} -14 C${-w * 0.34} ${-H * 0.5} ${-w * 0.2} ${-H * 0.82} ${-w * 0.1} ${-H} M${w * 0.36} -14 C${w * 0.34} ${-H * 0.5} ${w * 0.2} ${-H * 0.82} ${w * 0.1} ${-H}`} fill="none" strokeWidth={3} />{[0.2, 0.38, 0.55, 0.7, 0.84].map((k) => <path key={k} d={`M${-side(k)} ${-H * k} H${side(k)}`} strokeWidth={3} />)}
    <ellipse cy={-H - 7} rx={w * 0.42} ry={9} fill="#ffe08c" strokeWidth={3} /><path d={`M${-w * 0.18} ${-H - 16} q${-w * 0.14} -18 ${w * 0.18} -30 q${w * 0.32} 12 ${w * 0.18} 30 Z M0 ${-H - 46} v-16`} fill="#ffe08c" strokeWidth={3.5} /></g>;
};
// A bank of cloud or snow across the bottom, in front of a close-up. The words sit on it.
export const Bank: React.FC<{ y?: number; frame: number; fill?: string; edge?: string }> = ({ y = 1470, frame, fill = "#2a2f5c", edge = "#cfd6ea" }) => <Svg><g stroke={INK} strokeWidth={5}>{[[0, edge, 1], [58, fill, -1]].map(([d, c, k], n) => <path key={n} transform={`translate(${Number(k) * 22 * Math.sin(frame / 40)} ${y + Number(d)})`} d="M-120 60 C-60 -30 60 -40 130 20 C190 -60 340 -60 400 14 C470 -50 590 -46 650 22 C720 -52 850 -50 900 20 C980 -40 1130 -30 1220 60 V620 H-120 Z" fill={String(c)} />)}</g></Svg>;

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

export const Boss: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={4}>{Array.from({ length: 8 }, (_, i) => <ellipse key={i} transform={`rotate(${i * 45})`} cy={-r * 0.72} rx={r * 0.28} ry={r * 0.44} fill="#f3c765" />)}<circle r={r * 0.44} fill="url(#p-gold)" /></g>;

// The chariot of the god: a gold car on a cloud, open at the front. The rider stands between its two halves.
export const Car: React.FC<{ frame: number; children: React.ReactNode; x: number; y: number; s: number }> = ({ frame, children, x, y, s }) => (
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

export const Vision: React.FC<{ x: number; y: number; r: number; o: number; children: React.ReactNode }> = ({ x, y, r, o, children }) => o <= 0 ? null : (
  <div style={{ position: "absolute", left: x - r, top: y - r, width: 2 * r, height: 2 * r, borderRadius: "50%", overflow: "hidden", opacity: o, boxShadow: `0 0 0 7px ${INK}, 0 0 0 15px ${GOLD}, 0 0 90px 30px rgba(255,236,180,.6)` }}><div style={{ position: "absolute", left: r - x, top: r - y, width: 1080, height: 1920 }}>{children}</div></div>
);
export const Lying: React.FC<{ who: Who; x: number; y: number; h: number; o?: number }> = ({ who, x, y, h, o }) => <Fig who={who} pose="side" x={x} y={y} h={h} tilt={-84} o={o} tone="saturate(.45) brightness(.92)" />;
