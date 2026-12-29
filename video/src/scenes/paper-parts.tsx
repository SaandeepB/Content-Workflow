// Figures and places for the paper-cut look (episodes 20 to 23).
import { interpolate } from "remotion";
import { PAPER, Sheet } from "../Paper";

const { night, deep, sea, cream, coral, blush, brick, gold, plum, bark, teal } = PAPER;
export const SKIN = { rama: "#4a8fb5", brown: "#c4824c", mid: "#a4602f", dark: "#8a4a2a", ravana: "#b9432f", fair: "#e3a06a" };

export type XY = [number, number];
export const held = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const ramp = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], held);
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const ease = (f: number, a: number, b: number) => smooth(ramp(f, a, b));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const to = (a: XY, b: XY, t: number): XY => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
// Pops up from nothing with a small bounce.
export const pop = (f: number, at: number) => (f <= at ? 0 : 1 - Math.exp(-(f - at) / 3.2) * Math.cos((f - at) / 2.6));

// ---- Arms ----
type HandKind = "open" | "point" | "fist" | "pray";
const joint = ([sx, sy]: XY, [tx, ty]: XY, a: number, b: number, side: number) => {
  const d = Math.max(Math.abs(a - b) + 1, Math.min(Math.hypot(tx - sx, ty - sy), a + b - 0.5)), base = Math.atan2(ty - sy, tx - sx);
  const k = Math.acos(Math.max(-1, Math.min(1, (a * a + d * d - b * b) / (2 * a * d))));
  const [e] = [1, -1].map((s): XY => [sx + a * Math.cos(base + s * k), sy + a * Math.sin(base + s * k)]).sort((p, q) => q[1] + side * q[0] * 0.7 - (p[1] + side * p[0] * 0.7));
  const hand: XY = [sx + d * Math.cos(base), sy + d * Math.sin(base)];
  return { e, hand, turn: (Math.atan2(hand[1] - e[1], hand[0] - e[0]) * 180) / Math.PI };
};
const Hand: React.FC<{ w: number; kind: HandKind; skin: string; side: number }> = ({ w, kind, skin, side }) => (
  kind === "pray" ? <path d={`M${-w * 0.5} ${-w * 0.42} C${w * 0.5} ${-w * 0.6} ${w * 1.1} ${-w * 0.34} ${w * 1.75} 0 C${w * 1.1} ${w * 0.34} ${w * 0.5} ${w * 0.6} ${-w * 0.5} ${w * 0.42} Z`} fill={skin} stroke={plum} strokeOpacity={0.35} strokeWidth={2} /> : <g stroke={skin} strokeLinecap="round" strokeWidth={w * 0.32}>
    <ellipse cx={w * 0.28} rx={w * 0.62} ry={w * 0.56} fill={skin} stroke="none" />
    {kind === "open" ? [-0.42, -0.14, 0.14, 0.42].map((k) => <line key={k} x1={w * 0.6} y1={w * k} x2={w * 1.25} y2={w * k * 1.7} />) : null}
    {kind === "point" ? <><line x1={w * 0.6} y1={-w * 0.3 * side} x2={w * 1.55} y2={-w * 0.36 * side} /><path d={`M${w * 0.5} ${w * 0.05 * side} h${w * 0.3} M${w * 0.45} ${w * 0.36 * side} h${w * 0.28}`} /></> : null}
    {kind === "fist" ? <path d={`M${w * 0.75} ${-w * 0.36} v${w * 0.72}`} /> : <line x1={w * 0.2} y1={-w * 0.4 * side} x2={w * 0.55} y2={-w * 0.95 * side} />}
  </g>
);
const Arm: React.FC<{ from: XY; hand: XY; len: XY; w: number; skin: string; side: number; kind?: HandKind; hold?: React.ReactNode; sleeve?: string }> = ({ from, hand, len, w, skin, side, kind = "open", hold, sleeve }) => {
  const j = joint(from, hand, len[0], len[1], side), at = (a: XY, b: XY, t: number) => to(a, b, t).join(" ");
  return (
    <Sheet>
      <path d={`M${from.join(" ")} L${j.e.join(" ")} L${j.hand.join(" ")}`} fill="none" stroke={skin} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
      {sleeve ? <path d={`M${from.join(" ")} L${at(from, j.e, 0.6)}`} stroke={sleeve} strokeWidth={w * 1.16} strokeLinecap="round" /> : <path d={`M${at(from, j.e, 0.5)} L${at(from, j.e, 0.64)}`} stroke={gold} strokeWidth={w * 1.12} />}
      <path d={`M${at(j.e, j.hand, 0.72)} L${at(j.e, j.hand, 0.86)}`} stroke={gold} strokeWidth={w * 1.1} />
      {hold ? <g transform={`translate(${j.hand.join(" ")})`}>{hold}</g> : null}
      <g transform={`translate(${j.hand.join(" ")}) rotate(${kind === "pray" ? -90 - 7 * side : j.turn})`}><Hand w={w} kind={kind} skin={skin} side={side} /></g>
    </Sheet>
  );
};

// ---- A head, about 110 high, centred on (0, 0) ----
export type Mood = { brow?: number; mouth?: "calm" | "smile" | "sad" | "open"; talk?: number; eyes?: number; look?: number; down?: number };
export type HeadProps = Mood & { skin: string; top?: "crown" | "band" | "bun" | "veil"; cloth?: string; tache?: boolean; lashes?: boolean };
export const Head: React.FC<HeadProps> = ({ skin, top = "crown", cloth = coral, tache, lashes, brow = 0, mouth = "calm", talk = 0.5, eyes = 1, look = 0.4, down = 0 }) => {
  const dx = 4 * look, m = tache ? 39 : 34;
  return (
    <>
      {top === "veil" ? <path d="M-58 74 C-74 0 -60 -78 0 -80 C60 -78 74 0 58 74 Z" fill={cloth} /> : null}
      {top === "bun" ? <><circle cy={-66} r={24} fill={plum} /><path d="M-46 10 C-56 40 -58 60 -50 74 L-30 40 Z M46 10 C56 40 58 60 50 74 L30 40 Z" fill={plum} /><path d="M-22 -54 C-10 -48 10 -48 22 -54" stroke={gold} strokeWidth={8} fill="none" /></> : null}
      {top === "crown" || top === "band" ? <path d="M-46 -20 C-62 20 -58 44 -46 60 L-20 40 Z M46 -20 C62 20 58 44 46 60 L20 40 Z" fill={plum} /> : null}
      {[-1, 1].map((k) => <g key={k}><ellipse cx={43 * k} cy={2} rx={9} ry={14} fill={skin} /><circle cx={46 * k} cy={24} r={8} fill="none" stroke={gold} strokeWidth={5} /></g>)}
      <path d="M-42 -14 C-44 -56 44 -56 42 -14 C42 24 26 52 0 54 C-26 52 -42 24 -42 -14 Z" fill={skin} />
      <path d="M-44 -10 C-50 -64 50 -64 44 -10 C36 -34 20 -41 0 -41 C-20 -41 -36 -34 -44 -10 Z" fill={plum} />
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(${18 * k + dx} 0)`}>
          {eyes > 0.15 ? <g transform={`translate(0 -5) scale(1 ${eyes})`}><path d="M-13 1 C-6 -9 6 -9 13 1 C6 9 -6 9 -13 1 Z" fill={cream} /><circle cx={5 * look} cy={2 * down} r={5.6} fill={plum} /></g> : null}
          <path d={eyes > 0.15 ? `M-13 ${-5 + 1} C-6 ${-5 - 9 * eyes} 6 ${-5 - 9 * eyes} 13 ${-4}` : "M-12 -5 C-6 2 6 2 12 -5"} fill="none" stroke={plum} strokeWidth={lashes ? 4.4 : 3.4} strokeLinecap="round" />
          <path d={`M${-12 * k} ${-20 + 6 * brow} Q0 ${-26 - Math.abs(brow)} ${13 * k} ${-20 - 6 * brow}`} fill="none" stroke={plum} strokeWidth={lashes ? 4 : 6} strokeLinecap="round" />
        </g>
      ))}
      <path d={`M${dx - 2} -2 C${dx - 6} 9 ${dx - 9} 16 ${dx} 17 C${dx + 9} 17 ${dx + 7} 10 ${dx + 3} 4`} fill="none" stroke={plum} strokeWidth={3} opacity={0.55} strokeLinecap="round" />
      {mouth === "open" ? <g transform={`translate(${dx} ${m - 2}) scale(1 ${0.3 + 0.8 * talk})`}><path d="M-15 -2 C-8 -7 8 -7 15 -2 C13 14 6 18 0 18 C-6 18 -13 14 -15 -2 Z" fill={night} /><path d="M-11 -2 C-6 -5 6 -5 11 -2 L9 3 H-9 Z" fill={cream} /></g>
        : <path d={`M${dx - 11} ${m + (mouth === "sad" ? 3 : 0)} Q${dx} ${m + (mouth === "smile" ? 10 : mouth === "sad" ? -6 : 3)} ${dx + 11} ${m + (mouth === "sad" ? 3 : 0)}`} fill="none" stroke={plum} strokeWidth={4.4} strokeLinecap="round" />}
      {tache ? <path transform={`translate(${dx} 2)`} d="M0 20 C12 14 26 20 38 8 C40 28 16 36 0 26 C-16 36 -40 28 -38 8 C-26 20 -12 14 0 20 Z" fill={plum} /> : null}
      {top === "crown" ? <><path d="M-47 -26 C-24 -40 24 -40 47 -26 L54 -68 L30 -54 L0 -108 L-30 -54 L-54 -68 Z" fill={gold} /><path d="M-44 -33 C-22 -46 22 -46 44 -33" fill="none" stroke={brick} strokeWidth={5} strokeDasharray="1 9" strokeLinecap="round" /><path d="M0 -84 L11 -66 L0 -50 L-11 -66 Z" fill={sea} /></> : null}
      {top === "band" ? <><path d="M-46 -26 C-24 -40 24 -40 46 -26 L42 -44 C22 -56 -22 -56 -42 -44 Z" fill={gold} /><path d="M0 -76 L13 -50 L0 -36 L-13 -50 Z" fill={gold} /><circle cy={-51} r={6} fill={sea} /></> : null}
      {top === "veil" ? <><path d="M-45 -8 C-56 -76 56 -76 45 -8 C44 -46 24 -54 0 -54 C-24 -54 -44 -46 -45 -8 Z" fill={cloth} /><circle cx={dx} cy={-32} r={6} fill={gold} /></> : null}
    </>
  );
};

// ---- A person: feet at (x, y), about 520 high. hands: where each hand goes, counted from the feet ----
export type FigureProps = {
  x: number; y: number; s?: number; flip?: boolean; lean?: number; skin: string; robe: string; coat?: string; sash?: string; woman?: boolean; heads?: boolean;
  head?: Omit<HeadProps, "skin">; tilt?: number; hands?: [XY, XY]; kinds?: [HandKind, HandKind]; hold?: [React.ReactNode, React.ReactNode]; behind?: React.ReactNode; walk?: number; o?: number; sit?: boolean;
};
export const DOWN: [XY, XY] = [[-96, -238], [96, -238]], PRAY: { hands: [XY, XY]; kinds: [HandKind, HandKind] } = { hands: [[-8, -312], [8, -312]], kinds: ["pray", "pray"] };
export const Figure: React.FC<FigureProps> = ({ x, y, s = 1, flip, lean = 0, skin, robe, coat, sash, woman, heads, head = {}, tilt = 0, hands = DOWN, kinds = ["open", "open"], hold = [], behind, walk = 0, o = 1, sit }) => {
  const step = 16 * Math.sin(walk), arm = (i: 0 | 1) => <Arm from={[i ? 60 : -60, -372]} hand={hands[i]} len={[82, 80]} w={woman ? 25 : 31} skin={skin} side={i ? 1 : -1} kind={kinds[i]} hold={hold[i]} sleeve={coat} />;
  const face = { ...head, skin };
  return (
    <g opacity={o} transform={`translate(${x} ${y - Math.abs(step) * 0.5 * s}) scale(${flip ? -s : s} ${s}) rotate(${lean})`}>
      {behind}
      {heads ? [5, 4, 3, 2, 1].map((i) => [-1, 1].map((k) => (k < 0 && i === 5 ? null : <Sheet key={`${k}${i}`} transform={`translate(${k * (18 + 58 * i)} ${-474 + 7 * i}) scale(${1.12 - 0.09 * i})`}><Head {...face} look={0.7 * k} /></Sheet>))) : null}
      <Sheet>
        {woman ? null : <><ellipse cx={-34 - step} cy={-10} rx={32} ry={13} fill={skin} /><ellipse cx={44 + step} cy={-10} rx={32} ry={13} fill={skin} /></>}
        {sit ? <path d="M-60 -262 C-120 -180 -130 -120 -108 -84 L108 -84 C130 -120 120 -180 60 -262 Z M-88 -100 V-18 H-20 V-100 Z M20 -100 V-18 H88 V-100 Z" fill={robe} />
          : woman ? <><path d={`M-50 -262 C-64 -170 -98 -70 -${108 + step} -6 C-40 10 40 10 ${108 - step} -6 C98 -70 64 -170 50 -262 Z`} fill={robe} /><path d="M-103 -34 C-40 -16 40 -16 103 -34" stroke={gold} strokeWidth={11} fill="none" /><path d="M-10 -250 C-26 -160 -32 -90 -30 -26 M22 -250 C38 -160 46 -90 46 -28" stroke={plum} strokeWidth={3} opacity={0.3} fill="none" /></>
          : <><path d={`M-58 -262 C-72 -160 -80 -80 ${-72 - step} -20 L${-14 - step * 0.6} -20 L0 -128 L${16 + step * 0.6} -20 H${76 + step} C82 -90 74 -170 58 -262 Z`} fill={robe} /><path d="M-10 -258 C-16 -200 -10 -150 0 -118 C12 -150 18 -200 12 -258 Z" fill={sash ?? gold} /></>}
        <path d="M-20 -424 H20 V-380 H-20 Z" fill={skin} />
        <path d="M-72 -388 C-50 -408 50 -408 72 -388 C76 -340 62 -292 57 -248 H-57 C-62 -292 -76 -340 -72 -388 Z" fill={coat ?? skin} />
        {woman ? <path d="M-72 -388 C-40 -404 -10 -404 0 -400 C30 -350 52 -300 58 -248 H-57 C-62 -292 -76 -340 -72 -388 Z" fill={robe} /> : sash ? <path d="M-74 -386 C-62 -400 -44 -402 -34 -400 L58 -262 L56 -246 H20 Z" fill={sash} /> : null}
        <path d="M-40 -398 C-26 -352 26 -352 40 -398" fill="none" stroke={gold} strokeWidth={9} /><circle cy={-360} r={9} fill={woman ? coral : sea} />
        <path d="M-59 -268 H59 L60 -244 H-60 Z" fill={gold} />
      </Sheet>
      {arm(0)}
      <Sheet transform={`translate(0 -474) rotate(${tilt} 0 50) scale(1.24)`}><Head {...face} /></Sheet>
      {arm(1)}
    </g>
  );
};

export const Ravana: React.FC<Partial<FigureProps> & { x: number; y: number }> = (q) => <Figure skin={SKIN.ravana} robe={plum} sash={teal} heads {...q} head={{ tache: true, brow: 0.7, ...q.head }} />;
export const Sita: React.FC<Partial<FigureProps> & { x: number; y: number }> = (q) => <Figure skin={SKIN.fair} robe={gold} woman {...q} head={{ top: "veil", cloth: "#f7c566", lashes: true, brow: -0.8, mouth: "sad", ...q.head }} />;
export const Rama: React.FC<Partial<FigureProps> & { x: number; y: number }> = (q) => <Figure skin={SKIN.rama} robe={gold} sash={coral} {...q} head={{ top: "bun", ...q.head }} />;
export const Vibhishana: React.FC<Partial<FigureProps> & { x: number; y: number }> = (q) => <Figure skin={blush} robe={cream} coat={sea} sash={cream} {...q} head={{ tache: true, brow: -0.2, ...q.head }} />;

// A bow held at (0, 0), string on the left, drawn back by `pull`.
export const Bow: React.FC<{ s?: number; pull?: number; turn?: number; arrow?: boolean }> = ({ s = 1, pull = 0, turn = 0, arrow }) => (
  <g transform={`rotate(${turn}) scale(${s})`} fill="none" strokeLinecap="round"><path d={`M-40 -170 L${-40 - 90 * pull} 0 L-40 170`} stroke={cream} strokeWidth={4} /><path d="M-40 -170 C-20 -160 16 -90 4 0 C16 90 -20 160 -40 170" stroke={brick} strokeWidth={17} /><path d="M6 -30 C8 -10 8 10 6 30" stroke={gold} strokeWidth={19} />
    {arrow ? <g transform={`translate(${-40 - 90 * pull} 0)`}><Arrow /></g> : null}</g>
);
export const Arrow: React.FC = () => <><path d="M0 0 H190" stroke={cream} strokeWidth={8} strokeLinecap="round" /><path d="M176 -19 L224 0 L176 19 Z" fill={gold} /><path d="M0 0 L-14 -16 H22 L36 0 L22 16 H-14 Z" fill={coral} /></>;

// ---- A monkey soldier: feet at (x, y), about 330 high ----
export const Vanara: React.FC<{ x: number; y: number; s?: number; flip?: boolean; run?: number; lean?: number; fear?: number; fur?: string; cloth?: string; hands?: [XY, XY]; hold?: [React.ReactNode, React.ReactNode] }> = ({ x, y, s = 1, flip, run, lean = 0, fear = 0, fur = bark, cloth = coral, hands = [[-74, -120], [74, -120]], hold = [] }) => {
  const a = run === undefined ? 0 : 40 * Math.sin(run), hop = run === undefined ? 0 : 14 * Math.abs(Math.cos(run)), tan = "#e0a266";
  return (
    <g transform={`translate(${x} ${y - hop * s}) scale(${flip ? -s : s} ${s}) rotate(${lean})`}>
      <Sheet><path d={`M-26 -90 C-110 -70 -140 -150 -${104 + fear * 10} -196 C-90 -222 -60 -206 -70 -184`} fill="none" stroke={fur} strokeWidth={17} strokeLinecap="round" /></Sheet>
      <Sheet>
        {[-1, 1].map((k) => <path key={k} d={`M${18 * k} -96 L${18 * k + (run === undefined ? 10 * k : 52 * Math.sin((k * a * Math.PI) / 180))} -8 h16`} fill="none" stroke={fur} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />)}
        <path d="M-44 -206 C-60 -150 -52 -92 -36 -78 H36 C52 -92 60 -150 44 -206 C24 -222 -24 -222 -44 -206 Z" fill={fur} /><ellipse cy={-150} rx={27} ry={44} fill={tan} />
        <path d="M-48 -112 C-20 -100 20 -100 48 -112 L40 -62 L0 -44 L-40 -62 Z" fill={cloth} /><path d="M-49 -116 C-20 -104 20 -104 49 -116" stroke={gold} strokeWidth={8} fill="none" />
      </Sheet>
      {([0, 1] as const).map((i) => <Arm key={i} from={[i ? 42 : -42, -192]} hand={hands[i]} len={[58, 56]} w={22} skin={fur} side={i ? 1 : -1} hold={hold[i]} kind={hold[i] ? "fist" : "open"} />)}
      <Sheet transform="translate(0 -258)">
        <circle cx={-50} cy={-6} r={18} fill={fur} /><circle cx={50} cy={-6} r={18} fill={fur} /><circle cx={-51} cy={-5} r={10} fill={tan} /><circle cx={51} cy={-5} r={10} fill={tan} />
        <path d="M-48 0 C-52 -66 52 -66 48 0 C46 44 24 56 0 56 C-24 56 -46 44 -48 0 Z" fill={fur} /><path d="M0 -22 C16 -44 42 -30 38 -4 C46 40 20 48 0 48 C-20 48 -46 40 -38 -4 C-42 -30 -16 -44 0 -22 Z" fill={tan} />
        {[-1, 1].map((k) => <g key={k}><circle cx={18 * k + 3} cy={-8} r={9 + 3 * fear} fill={cream} /><circle cx={18 * k + 6} cy={-7} r={5} fill={plum} /><path d={`M${8 * k + 3} ${-24 - 8 * fear} L${30 * k + 3} ${-26 + 6 * fear}`} stroke={plum} strokeWidth={6} strokeLinecap="round" /></g>)}
        <ellipse cx={3} cy={12} rx={8} ry={5} fill={plum} />{fear > 0.3 ? <ellipse cx={3} cy={32} rx={13} ry={10} fill={night} /> : <path d="M-12 26 Q3 36 18 26" fill="none" stroke={plum} strokeWidth={5} strokeLinecap="round" />}
      </Sheet>
    </g>
  );
};

// ---- An elephant facing right, feet at (x, y), about 300 high ----
export const Elephant: React.FC<{ x: number; y: number; s?: number; flip?: boolean; walk: number; turn?: number; trunk?: number; cloth?: string }> = ({ x, y, s = 1, flip, walk, turn = 0, trunk = 0, cloth = brick }) => {
  const hide = "#7d9aa0", dark = "#5d7b84", leg = (at: number, ph: number, c: string) => <path d={`M${at - 30} -130 H${at + 30} L${at + 28 + 20 * Math.sin(walk + ph)} 0 H${at - 28 + 20 * Math.sin(walk + ph)} Z`} fill={c} />;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${turn} 0 -150)`}>
      <Sheet>{leg(-70, 2, dark)}{leg(70, 0, dark)}<path d="M-150 -200 C-176 -170 -168 -120 -160 -96" fill="none" stroke={dark} strokeWidth={10} strokeLinecap="round" /></Sheet>
      <Sheet><path d="M-152 -170 C-160 -270 -70 -300 20 -286 C110 -280 140 -230 134 -170 C130 -110 90 -92 0 -92 C-90 -92 -146 -108 -152 -170 Z" fill={hide} />{leg(-104, 0, hide)}{leg(98, 2, hide)}</Sheet>
      <Sheet><path d="M-100 -286 C-60 -302 20 -302 60 -286 L72 -164 C20 -148 -60 -148 -112 -164 Z" fill={cloth} /><path d="M-108 -182 C-60 -166 20 -166 70 -182" fill="none" stroke={gold} strokeWidth={13} /><circle cx={-20} cy={-228} r={24} fill={gold} /><circle cx={-20} cy={-228} r={11} fill={sea} /></Sheet>
      <Sheet transform={`rotate(${3 * Math.sin(walk * 0.7)} 130 -230)`}>
        <path d={`M196 -210 C226 -170 ${236 + 20 * trunk} ${-120 - 90 * trunk} ${226 + 50 * trunk} ${-70 - 190 * trunk} C${222 + 60 * trunk} ${-40 - 220 * trunk} ${250 + 40 * trunk} ${-30 - 240 * trunk} ${262 + 30 * trunk} ${-54 - 250 * trunk}`} fill="none" stroke={hide} strokeWidth={42} strokeLinecap="round" />
        <path d="M96 -250 C104 -312 214 -312 226 -238 C232 -190 204 -160 164 -160 C120 -160 92 -196 96 -250 Z" fill={hide} /><path d="M186 -170 C200 -146 226 -138 250 -146 C238 -168 222 -176 212 -188 Z" fill={cream} />
        <path d="M118 -276 C150 -300 190 -300 216 -274 L204 -252 C180 -270 150 -270 128 -252 Z" fill={gold} /><circle cx={194} cy={-226} r={8} fill={plum} /><path d="M182 -242 L206 -240" stroke={dark} strokeWidth={6} strokeLinecap="round" />
        <path d="M124 -262 C70 -284 44 -226 62 -180 C76 -146 118 -150 136 -186 C146 -214 142 -246 124 -262 Z" fill={dark} />
      </Sheet>
    </g>
  );
};

// ---- Places ----
const scallop = (edge: number, shift: number, w = 180, h = 64) => { const n = Math.ceil(1300 / w); return `M-80 -60 H${n * w - 80 + shift} V${edge} ${Array.from({ length: n }, () => `a${w / 2} ${h} 0 0 1 ${-w} 0`).join(" ")} V-60 Z`; };
// Out of doors: a sky, then the dark front sheet at the top that carries the words. Children sit in the sky, behind that sheet.
export const Vista: React.FC<{ sky: string; mid?: string; edge?: number; children?: React.ReactNode }> = ({ sky, mid = deep, edge = 560, children }) => (
  <><rect x={-16} y={-20} width={1112} height={1960} fill={sky} />{children}<Sheet><path d={scallop(edge + 44, 50)} fill={mid} /></Sheet><Sheet><path d={scallop(edge, 0)} fill={night} /></Sheet></>
);
export const Hill: React.FC<{ d: string; c: string }> = ({ d, c }) => <Sheet><path d={d} fill={c} /></Sheet>;
export const Cloud: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = cream }) => <Sheet transform={`translate(${x} ${y}) scale(${s})`}><path d="M-150 40 C-190 40 -190 -14 -146 -16 C-146 -66 -76 -78 -56 -42 C-36 -92 54 -92 66 -36 C96 -66 152 -44 144 -8 C190 -6 188 40 150 40 Z" fill={c} /></Sheet>;
export const Waves: React.FC<{ y: number; frame: number; c: string; w?: number; o?: number; speed?: number }> = ({ y, frame, c, w = 150, speed = 0.8 }) => (
  <Sheet><path d={`M${-w * 2 + ((frame * speed) % w)} ${y} ${Array.from({ length: Math.ceil(1500 / w) }, () => `q${w * 0.3} -46 ${w * 0.62} -26 q-${w * 0.08} 40 ${w * 0.38} 26`).join(" ")} V2000 H-300 Z`} fill={c} /></Sheet>
);
export const Tower: React.FC<{ x: number; y: number; w: number; h: number; c: string; roof?: string; lit?: number; flat?: boolean }> = ({ x, y, w, h, c, roof = gold, lit = 2, flat }) => (
  <Sheet>
    <rect x={x - w / 2} y={y - h} width={w} height={h} fill={c} />
    {flat ? <path d={`M${x - w / 2 - 14} ${y - h + 26} V${y - h - 28} h${(w + 28) / 7} v24 h${(w + 28) / 7} v-24 h${(w + 28) / 7} v24 h${(w + 28) / 7} v-24 h${(w + 28) / 7} v24 h${(w + 28) / 7} v-24 h${(w + 28) / 7} V${y - h + 26} Z`} fill={roof} />
      : <><path d={`M${x - w / 2 - 12} ${y - h + 6} C${x - w * 0.72} ${y - h - w * 0.62} ${x - w * 0.1} ${y - h - w * 0.6} ${x} ${y - h - w * 1.05} C${x + w * 0.1} ${y - h - w * 0.6} ${x + w * 0.72} ${y - h - w * 0.62} ${x + w / 2 + 12} ${y - h + 6} Z`} fill={roof} /></>}
    {Array.from({ length: lit }, (_, i) => <path key={i} transform={`translate(${x} ${y - h + 62 + i * 78})`} d="M-13 24 V-4 C-13 -20 13 -20 13 -4 V24 Z" fill="#ffd98c" />)}
  </Sheet>
);
export const Wall: React.FC<{ x: number; y: number; w: number; h: number; c: string }> = ({ x, y, w, h, c }) => { const n = Math.round(w / 56), t = w / (2 * n + 1); return <Sheet><path d={`M${x} ${y} V${y - h - 30} ${Array.from({ length: n }, () => `h${t} v30 h${t} v-30`).join(" ")} h${t} V${y} Z`} fill={c} /><path d={`M${x} ${y - h + 26} H${x + w}`} stroke={gold} strokeWidth={8} strokeDasharray="1 26" strokeLinecap="round" /></Sheet>; };
export const Fire: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame }) => { const w = Math.sin(frame / 3 + x), v = Math.sin(frame / 4.3 + x * 2); return <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-40} r={92 + 5 * w} fill="#ffd98c" opacity={0.2} /><Sheet><path d="M-52 6 L46 -14 L52 0 L-46 20 Z M52 6 L-46 -14 L-52 0 L46 20 Z" fill={bark} /><path d={`M-40 -6 C-52 -60 ${-20 + 8 * w} -70 ${-8 + 9 * w} ${-122 - 8 * v} C${16 + 6 * w} -84 52 -60 40 -6 Z`} fill={coral} /><path d={`M-22 -6 C-28 -36 ${-8 + 6 * v} -44 ${2 + 6 * v} -76 C12 -50 28 -36 22 -6 Z`} fill={gold} /></Sheet></g>; };
// A throne with its seat at (x, y - 150).
export const Throne: React.FC<{ x: number; y: number; s?: number; c?: string; back?: string }> = ({ x, y, s = 1, c = brick, back = gold }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Sheet><path d="M-150 -60 V-440 C-150 -560 -60 -560 0 -640 C60 -560 150 -560 150 -440 V-60 Z" fill={back} /><path d="M-116 -100 V-430 C-116 -520 -46 -520 0 -574 C46 -520 116 -520 116 -430 V-100 Z" fill={c} /></Sheet>
    <Sheet><path d="M-186 -176 H-126 V0 H-186 Z M186 -176 H126 V0 H186 Z" fill={back} /><circle cx={-156} cy={-186} r={38} fill={back} /><circle cx={156} cy={-186} r={38} fill={back} /><circle cx={-156} cy={-186} r={16} fill={sea} /><circle cx={156} cy={-186} r={16} fill={sea} /></Sheet>
    <Sheet><path d="M-136 -156 H136 V-20 H-136 Z" fill={c} /><path d="M-140 -160 H140 V-120 H-140 Z" fill={cream} /><path d="M-130 -106 H130" stroke={gold} strokeWidth={8} strokeDasharray="1 24" strokeLinecap="round" /></Sheet>
  </g>
);
export const Floor: React.FC<{ y: number; c?: string; trim?: string }> = ({ y, c = brick, trim = gold }) => <Sheet><path d={`M-60 ${y} H1140 V1990 H-60 Z`} fill={c} /><path d={`M-60 ${y + 22} H1140`} stroke={trim} strokeWidth={12} /><path d={`M-60 ${y + 58} H1140`} stroke={cream} strokeWidth={10} strokeDasharray="1 32" strokeLinecap="round" /></Sheet>;

// Giant-sized arm, for the figure in episode 20.
export const BigArm = Arm;
export const BigHand = Hand;
// Only the outline of whoever is inside: dark, with a light edge.
export const Shape: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <><filter id="shape" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="5" result="big" /><feFlood floodColor={cream} /><feComposite in2="big" operator="in" result="edge" /><feFlood floodColor={night} /><feComposite in2="SourceAlpha" operator="in" result="dark" /><feMerge><feMergeNode in="edge" /><feMergeNode in="dark" /></feMerge></filter><g filter="url(#shape)">{children}</g></>
);
