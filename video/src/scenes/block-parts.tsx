// Pieces for the block-print look (episodes 14 to 19). Everything is black, blood red or bare paper.
import { BLOCK } from "../Block";
import { Sheet } from "../Paper";
import { Arrow, Figure, type FigureProps, mix, type XY } from "./paper-parts";

export const { ink, paper, red } = BLOCK;
export const DOTS = "url(#dots)", REDDOTS = "url(#reddots)", LINES = "url(#lines)", REDLINES = "url(#redlines)", NIGHT = "url(#night)", SOIL = "url(#soil)";

// Long cuts running out from one point, as a carver would show light. They turn slowly.
export const Cuts: React.FC<{ x: number; y: number; from: number; to?: number; n?: number; c?: string; turn?: number; w?: number }> = ({ x, y, from, to = 1300, n = 44, c = paper, turn = 0, w = 13 }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`} fill={c}>{Array.from({ length: n }, (_, i) => { const a = from + (i % 3) * 34 + ((i * 7) % 5) * 9; return <path key={i} transform={`rotate(${(360 / n) * i + ((i * 13) % 7) * 0.5})`} d={`M${a} 0 L${a + 130} ${-w * 0.42} L${to} ${-w * 1.5} V${w * 1.5} L${a + 130} ${w * 0.42} Z`} />; })}</g>
);

export type Look = { look?: [number, number]; open?: number; brow?: number; mouth?: "calm" | "smile" | "sad" | "open" | "teeth"; talk?: number };
export type BigProps = Look & { x: number; y: number; s?: number; tilt?: number; hair?: string; beard?: boolean; tache?: boolean; crown?: boolean; bun?: boolean; veil?: string; robe?: string; tears?: number; o?: number };
// A face close up, about 480 high from hairline to chin. `open` is the eyes, `brow` is anger above 0 and worry below.
export const Big: React.FC<BigProps> = ({ x, y, s = 1, tilt = 0, hair = ink, beard, tache, crown, bun, veil, robe, look = [0, 0], open = 1, brow = 0, mouth = "calm", talk = 0.5, tears = 0, o = 1 }) => {
  const old = hair === paper, strand = old ? ink : paper;
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`} stroke={ink} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" opacity={o}>
      <g fill={paper} stroke={paper} strokeWidth={36}>{veil ? <path d="M0 -330 C-230 -330 -262 -120 -270 60 C-280 260 -330 420 -380 560 H380 C330 420 280 260 270 60 C262 -120 230 -330 0 -330 Z" /> : <><path d="M-168 -110 C-270 40 -262 250 -232 400 L232 400 C262 250 270 40 168 -110 Z" /><path d="M-172 -66 C-202 -290 -100 -318 0 -318 C100 -318 202 -290 172 -66 Z" /></>}{bun ? <circle cy={-356} r={66} /> : null}{robe ? <path d="M-560 1300 V640 C-540 440 -360 356 -110 306 H110 C360 356 540 440 560 640 V1300 Z" /> : null}</g>
      {veil ? <path d="M0 -330 C-230 -330 -262 -120 -270 60 C-280 260 -330 420 -380 560 H380 C330 420 280 260 270 60 C262 -120 230 -330 0 -330 Z" fill={veil} />
        : <><path d="M-168 -110 C-270 40 -262 250 -232 400 L232 400 C262 250 270 40 168 -110 Z" fill={hair} /><g fill="none" stroke={strand} strokeWidth={7}>{[-1, 1].map((k) => <path key={k} d={`M${k * 196} 10 C${k * 222} 120 ${k * 214} 240 ${k * 206} 350 M${k * 180} 60 C${k * 196} 160 ${k * 188} 260 ${k * 176} 350 M${k * 220} 90 C${k * 240} 180 ${k * 236} 270 ${k * 226} 350`} />)}</g></>}
      {robe ? <><path d="M-560 1300 V640 C-540 440 -360 356 -110 306 H110 C360 356 540 440 560 640 V1300 Z" fill={robe} /><path d="M-118 306 C-70 420 70 420 118 306" fill="none" stroke={paper} strokeWidth={30} /><path d="M-118 306 C-70 420 70 420 118 306" fill="none" stroke={red} strokeWidth={14} strokeDasharray="1 27" /></> : null}
      <path d="M-74 150 L-86 330 C-40 372 40 372 86 330 L74 150" fill={paper} /><path d="M-60 250 C-20 286 30 286 72 236 M-40 270 C-10 296 30 296 66 262" fill="none" strokeWidth={7} />
      {[-1, 1].map((k) => <g key={k}><path d={`M${k * 164} -30 C${k * 214} -60 ${k * 212} 50 ${k * 158} 56`} fill={paper} />{old ? null : <circle cx={k * 186} cy={82} r={20} fill={red} strokeWidth={8} />}</g>)}
      <path d="M-168 -70 C-178 -262 178 -262 168 -70 C172 70 104 200 0 226 C-104 200 -172 70 -168 -70 Z" fill={paper} />
      <g fill="none" strokeWidth={7}><path d="M146 -20 C148 30 132 88 104 130 M128 0 C128 44 116 82 96 112 M112 26 C110 54 102 76 90 92" /><path d="M-146 40 C-138 84 -124 112 -108 134" /></g>
      {beard ? <><path d="M-164 -14 C-158 60 -90 54 0 60 C90 54 158 60 164 -14 C190 150 128 330 0 436 C-128 330 -190 150 -164 -14 Z" fill={hair} /><g fill="none" stroke={strand} strokeWidth={7}>{[-124, -88, -52, -18, 18, 52, 88, 124].map((a) => <path key={a} d={`M${a} ${120 - Math.abs(a) * 0.3} C${a * 1.02} ${200 - Math.abs(a) * 0.2} ${a * 0.72} ${270 - Math.abs(a) * 0.4} ${a * 0.42} ${360 - Math.abs(a) * 0.7}`} />)}<path d="M-146 40 C-146 90 -132 140 -110 180 M146 40 C146 90 132 140 110 180" /></g></> : null}
      <path d="M-172 -66 C-168 -170 -96 -196 0 -196 C96 -196 168 -170 172 -66 C202 -290 100 -318 0 -318 C-100 -318 -202 -290 -172 -66 Z" fill={hair} /><path d="M-140 -160 C-120 -240 -60 -278 -10 -286 M-108 -190 C-84 -240 -44 -260 0 -266 M140 -160 C120 -240 60 -278 10 -286 M108 -190 C84 -240 44 -260 6 -264" fill="none" stroke={strand} strokeWidth={7} />
      {bun ? <><circle cy={-356} r={66} fill={hair} /><path d="M-40 -372 C-14 -392 16 -392 40 -372 M-44 -346 C-14 -364 16 -364 44 -346" fill="none" stroke={strand} strokeWidth={7} /></> : null}
      {veil ? <path d="M-178 -40 C-214 -340 214 -340 178 -40 C170 -200 96 -228 0 -228 C-96 -228 -170 -200 -178 -40 Z" fill={veil} /> : null}
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(${k * 78} -30)`}>
          {open > 0.12 ? <><path d={`M-52 4 C-28 ${-36 * open} 28 ${-36 * open} 52 4 C28 ${30 * open} -28 ${30 * open} -52 4 Z`} fill={paper} strokeWidth={8} /><circle cx={22 * look[0]} cy={2 + 9 * look[1]} r={19 * Math.min(1, open + 0.12)} fill={ink} stroke="none" /><circle cx={22 * look[0] + 6} cy={-5 + 9 * look[1]} r={5.5} fill={paper} stroke="none" /></> : null}
          <path d={open > 0.12 ? `M-58 6 C-30 ${-42 * open} 30 ${-42 * open} 58 6` : "M-54 0 C-28 24 28 24 54 0"} fill="none" strokeWidth={14} /><path d="M-36 40 C-14 50 14 50 36 40" fill="none" strokeWidth={6} />
          <path d={`M${-k * 62} ${-58 + 30 * brow} C${-k * 20} ${-90 + 4 * brow} ${k * 24} ${-94 - 6 * brow} ${k * 72} ${-60 - 20 * brow} C${k * 24} ${-72 - 6 * brow} ${-k * 20} ${-66 + 6 * brow} ${-k * 62} ${-58 + 30 * brow} Z`} fill={hair} strokeWidth={old ? 8 : 14} />
          {tears > 0 ? <path d={`M${k * 12} 34 C${k * 26} 100 ${k * 12} 150 ${k * 4} ${34 + 170 * tears}`} fill="none" stroke={red} strokeWidth={13} strokeDasharray="16 24" /> : null}
        </g>
      ))}
      <path d="M-12 -36 C-14 16 -44 56 -34 74 C-18 90 18 90 32 72 M18 66 q12 -12 4 -26" fill="none" strokeWidth={10} />
      {mouth === "open" ? <path d={`M-48 128 C-20 110 20 110 48 128 C36 ${150 + 40 * talk} -36 ${150 + 40 * talk} -48 128 Z`} fill={red} /> : mouth === "teeth" ? <><path d="M-56 124 C-20 104 20 104 56 124 C44 164 -44 164 -56 124 Z" fill={paper} /><path d="M-46 136 H46 M-24 116 V152 M0 112 V156 M24 116 V152" strokeWidth={5} /></>
        : <path d={mouth === "smile" ? "M-54 118 C-24 128 24 128 54 118 C30 160 -30 160 -54 118 Z" : mouth === "sad" ? "M-46 144 C-20 116 20 116 46 144 C20 136 -20 136 -46 144 Z" : "M-46 132 C-18 118 18 118 46 132 C18 146 -18 146 -46 132 Z"} fill={red} strokeWidth={9} />}
      {beard || tache ? <path d="M0 104 C34 84 74 96 122 78 C104 130 40 134 0 116 C-40 134 -104 130 -122 78 C-74 96 -34 84 0 104 Z" fill={hair} strokeWidth={old ? 10 : 6} /> : null}
      {crown ? <><path d="M-186 -180 C-90 -238 90 -238 186 -180 L214 -372 L118 -300 L74 -430 L0 -330 L-74 -430 L-118 -300 L-214 -372 Z" fill={paper} /><path d="M-190 -204 C-90 -262 90 -262 190 -204" fill="none" stroke={red} strokeWidth={18} strokeDasharray="1 34" /><path d="M0 -318 L26 -282 L0 -246 L-26 -282 Z" fill={red} strokeWidth={8} /><path d="M-150 -300 L-140 -240 M-100 -270 L-96 -250 M150 -300 L140 -240 M100 -270 L96 -250 M-72 -390 L-62 -300 M72 -390 L62 -300" fill="none" strokeWidth={7} /></> : null}
    </g>
  );
};

// Someone from behind, head and shoulders, in black with a cut edge.
export const Back: React.FC<{ x: number; y: number; s?: number; tilt?: number; crown?: boolean; c?: string }> = ({ x, y, s = 1, tilt = 0, crown = true, c = ink }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`} stroke={paper} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-190 460 C-186 220 -120 150 -46 126 H46 C120 150 186 220 190 460 Z" fill={c} /><path d="M-84 -20 C-92 -130 92 -130 84 -20 C96 60 90 130 74 180 H-74 C-90 130 -96 60 -84 -20 Z" fill={ink} />
    <path d="M-52 -40 C-60 40 -56 110 -46 160 M-18 -56 C-22 40 -20 110 -16 168 M18 -56 C22 40 20 110 16 168 M52 -40 C60 40 56 110 46 160" fill="none" strokeWidth={5} />
    {crown ? <><path d="M-92 -56 C-40 -84 40 -84 92 -56 L108 -156 L58 -118 L34 -190 L0 -134 L-34 -190 L-58 -118 L-108 -156 Z" fill={red} /><path d="M-90 -72 C-40 -98 40 -98 90 -72" fill="none" strokeWidth={7} strokeDasharray="1 18" /></> : <circle cy={-124} r={34} fill={ink} />}
  </g>
);
// An oil lamp on a stand.
export const Lamp: React.FC<{ x: number; y: number; s?: number; frame: number }> = ({ x, y, s = 1, frame: f }) => {
  const a = 5 * Math.sin(f / 2.3), b = 7 * Math.sin(f / 3.7 + 1);
  return <g transform={`translate(${x} ${y}) scale(${s})`} stroke={ink} strokeWidth={10} strokeLinejoin="round"><path d="M-12 40 H12 L20 420 H-20 Z M-70 420 H70 V452 H-70 Z" fill={paper} /><path d="M-96 0 C-80 60 80 60 96 0 Z" fill={paper} /><path d={`M0 -6 C-40 -30 ${-26 + a} -72 ${a} ${-128 - b} C${26 + a} -72 40 -30 0 -6 Z`} fill={red} /><path d={`M0 -10 C-14 -26 -8 -44 ${a * 0.6} -66 C12 -44 14 -26 0 -10 Z`} fill={paper} strokeWidth={5} /></g>;
};

// ---- Fields to print on ----
export const Day: React.FC<{ x?: number; y?: number; r?: number; frame: number; sun?: string }> = ({ x = 540, y = 880, r = 200, frame, sun = red }) => <><rect y={480} width={1080} height={1500} fill={paper} /><Cuts x={x} y={y} from={r + 45} c={ink} n={36} w={9} turn={frame * 0.1} /><circle cx={x} cy={y} r={r} fill={sun} stroke={ink} strokeWidth={13} /></>;
export const Dark: React.FC<{ x?: number; y?: number; r?: number; c?: string; plain?: boolean }> = ({ x = 860, y = 730, r = 84, c = paper, plain }) => <><rect y={480} width={1080} height={1500} fill={plain ? ink : NIGHT} />{r ? <><circle cx={x} cy={y} r={r + 16} fill={ink} /><circle cx={x} cy={y} r={r} fill={c} stroke={paper} strokeWidth={6} /></> : null}</>;
export const Blood: React.FC<{ x?: number; y?: number; from?: number; frame: number; c?: string; bg?: string }> = ({ x = 540, y = 1100, from = 380, frame, c = paper, bg = red }) => <><rect y={480} width={1080} height={1500} fill={bg} /><Cuts x={x} y={y} from={from} c={c} turn={frame * 0.12} /></>;
export const Ground: React.FC<{ y: number; c?: string }> = ({ y, c = SOIL }) => <path d={`M-40 ${y + 14} C160 ${y - 16} 340 ${y + 18} 560 ${y} C760 ${y - 18} 940 ${y + 16} 1140 ${y - 6} V1960 H-40 Z`} fill={c} stroke={ink} strokeWidth={14} />;
export const Water: React.FC<{ y: number; frame: number }> = ({ y, frame: f }) => (
  <><path d={`M-40 ${y} ${Array.from({ length: 10 }, () => "q30 -26 60 0 q30 22 60 0").join(" ")} V1960 H-40 Z`} fill={ink} stroke={paper} strokeWidth={9} />
    <g fill="none" stroke={paper} strokeWidth={8} strokeLinecap="round">{Array.from({ length: 24 }, (_, i) => { const row = Math.floor(i / 4), x = ((i % 4) * 300 + row * 130 + f * (1.1 + 0.2 * row)) % 1240 - 100; return <path key={i} d={`M${x} ${y + 60 + row * 58} q28 -20 56 0 q28 18 56 0`} />; })}</g></>
);
export const Flames: React.FC<{ y: number; h: number; frame: number; n?: number; from?: number; to?: number }> = ({ y, h, frame: f, n = 9, from = -20, to = 1100 }) => {
  const row = (k: number, c: string, s: number) => <path d={`M${from} 1960 V${y} ${Array.from({ length: n }, (_, i) => { const w = (to - from) / n, a = from + w * i, t = h * k * (0.7 + 0.3 * Math.sin(i * 2.4 + s) + 0.14 * Math.sin(f / 3 + i * 1.9 + s)), lean = 14 * Math.sin(f / 4 + i + s); return `C${a + w * 0.1} ${y - t * 0.5} ${a + w * 0.3 + lean} ${y - t * 0.55} ${a + w * 0.45 + lean} ${y - t} C${a + w * 0.6 + lean} ${y - t * 0.5} ${a + w * 0.95} ${y - t * 0.45} ${a + w} ${y}`; }).join(" ")} V1960 Z`} fill={c} stroke={ink} strokeWidth={13} strokeLinejoin="round" />;
  return <>{row(1, red, 0)}<g transform={`translate(30 ${h * 0.24})`}>{row(0.62, paper, 1.3)}</g><g transform={`translate(-20 ${h * 0.46})`}>{row(0.5, red, 2.6)}</g></>;
};
// A round window on something far away or long ago.
export const Medal: React.FC<{ id: string; x: number; y: number; r: number; t: number; c?: string; children: React.ReactNode }> = ({ id, x, y, r, t, c = paper, children }) => t <= 0.02 ? null : (
  <g transform={`translate(${x} ${y}) scale(${t})`}><circle r={r + 34} fill={paper} stroke={ink} strokeWidth={13} /><circle r={r + 17} fill="none" stroke={red} strokeWidth={12} strokeDasharray="1 27" strokeLinecap="round" /><circle r={r} fill={c} /><clipPath id={id}><circle r={r} /></clipPath><g clipPath={`url(#${id})`}>{children}</g><circle r={r} fill="none" stroke={ink} strokeWidth={13} /></g>
);
export const Burst: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  if (t <= 0 || t >= 1) return null;
  const star = (r: number, k: number) => `M${Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12, q = i % 2 ? r * k : r * (0.86 + 0.14 * Math.cos(i * 3)); return `${q * Math.cos(a)} ${q * Math.sin(a)}`; }).join(" L")} Z`;
  return <g transform={`translate(${x} ${y}) scale(${s * (0.45 + 0.75 * Math.min(1, t * 3))})`} stroke={ink} strokeWidth={12} strokeLinejoin="round"><path d={star(210, 0.56)} fill={paper} /><path d={star(120, 0.5)} fill={red} strokeWidth={8} /></g>;
};
// An arrow from one place to another in an arc.
export const Fly: React.FC<{ from: XY; to: XY; t: number; s?: number; arc?: number }> = ({ from, to, t, s = 1, arc = 130 }) => t <= 0 || t >= 1 ? null : <Sheet transform={`translate(${mix(from[0], to[0], t)} ${mix(from[1], to[1], t) - arc * Math.sin(Math.PI * t)}) rotate(${(Math.atan2(to[1] - from[1] - arc * Math.PI * Math.cos(Math.PI * t), to[0] - from[0]) * 180) / Math.PI}) scale(${s})`}><Arrow /></Sheet>;
// An arrow that has landed: its point is buried at (x, y).
export const Stuck: React.FC<{ x: number; y: number; a: number; s?: number; len?: number }> = ({ x, y, a, s = 1, len = 170 }) => <Sheet transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><path d={`M0 0 H${len}`} stroke={ink} strokeWidth={9} /><path d={`M${len - 34} 0 l16 -18 h34 l-14 18 l14 18 h-34 Z`} fill={red} /></Sheet>;
export const Rings: React.FC<{ x: number; y: number; frame: number; c?: string; r?: number; n?: number }> = ({ x, y, frame, c = paper, r = 260, n = 3 }) => <g fill="none" stroke={c} strokeLinecap="round">{Array.from({ length: n }, (_, i) => { const t = ((frame + (i * 40) / n) % 40) / 40; return <circle key={i} cx={x} cy={y} r={30 + r * t} strokeWidth={13 * (1 - t) + 2} strokeDasharray="70 22" />; })}</g>;

// ---- Things to hold, gripped at (0, 0) ----
export const Sword: React.FC<{ turn?: number; s?: number }> = ({ turn = 0, s = 1 }) => <g transform={`rotate(${turn}) scale(${s})`}><path d="M-13 -20 L-17 -270 L0 -316 L17 -270 L13 -20 Z" fill={paper} /><path d="M0 -36 V-270" stroke={ink} strokeWidth={6} /><path d="M-46 -30 H46 V-10 H-46 Z" fill={red} /><path d="M-9 -10 H9 V46 H-9 Z" fill={ink} /></g>;
export const Mace: React.FC<{ turn?: number; s?: number; c?: string }> = ({ turn = 0, s = 1, c = LINES }) => <g transform={`rotate(${turn}) scale(${s})`}><path d="M-11 110 V-190 H11 V110 Z" fill={ink} /><path d="M-26 -166 H26 V-146 H-26 Z" fill={red} /><path d="M0 -376 C76 -376 92 -316 88 -262 C84 -206 40 -172 0 -172 C-40 -172 -84 -206 -88 -262 C-92 -316 -76 -376 0 -376 Z" fill={c} /><path d="M-90 -276 C-40 -254 40 -254 90 -276" fill="none" stroke={red} strokeWidth={17} /><path d="M-16 -376 L0 -416 L16 -376 Z" fill={red} /></g>;
export const Spear: React.FC<{ turn?: number; s?: number }> = ({ turn = 0, s = 1 }) => <g transform={`rotate(${turn}) scale(${s})`}><path d="M-7 300 V-330 H7 V300 Z" fill={ink} /><path d="M0 -430 L27 -350 L0 -318 L-27 -350 Z" fill={paper} /><path d="M-24 -318 H24 L14 -292 H-14 Z" fill={red} /></g>;
export const Jar: React.FC<{ s?: number; turn?: number }> = ({ s = 1, turn = 0 }) => <g transform={`rotate(${turn}) scale(${s})`}><path d="M-30 -92 H30 L24 -70 C84 -56 96 40 34 72 H-34 C-96 40 -84 -56 -24 -70 Z" fill={paper} /><path d="M-72 -22 C-30 -6 30 -6 72 -22 L76 6 C30 22 -30 22 -76 6 Z" fill={red} /><path d="M-52 40 C-20 52 20 52 52 40" fill="none" stroke={ink} strokeWidth={6} /></g>;
export const Coronet: React.FC<{ x: number; y: number; s?: number; turn?: number }> = ({ x, y, s = 1, turn = 0 }) => <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`} stroke={ink} strokeWidth={11} strokeLinejoin="round"><path d="M-150 0 C-70 -40 70 -40 150 0 L176 -160 L98 -100 L62 -214 L0 -124 L-62 -214 L-98 -100 L-176 -160 Z" fill={paper} /><path d="M-150 -22 C-70 -62 70 -62 150 -22" fill="none" stroke={red} strokeWidth={16} strokeDasharray="1 30" strokeLinecap="round" /><path d="M0 -112 L22 -82 L0 -52 L-22 -82 Z" fill={red} strokeWidth={7} />{[-62, 62].map((k) => <circle key={k} cx={k} cy={-222} r={15} fill={red} strokeWidth={7} />)}</g>;

// ---- Places and creatures ----
export const Tent: React.FC<{ x: number; y: number; s?: number; c?: string; lit?: number }> = ({ x, y, s = 1, c = REDLINES, lit = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round"><path d="M-260 0 L-206 -330 L0 -520 L206 -330 L260 0 Z" fill={c} stroke={paper} strokeWidth={30} /><path d="M-260 0 L-206 -330 L0 -520 L206 -330 L260 0 Z" fill={c} stroke={ink} strokeWidth={13} /><path d="M-90 0 C-80 -150 -50 -250 0 -300 C50 -250 80 -150 90 0 Z" fill={lit > 0.5 ? paper : ink} stroke={ink} strokeWidth={11} /><path d={`M-222 -326 ${Array.from({ length: 6 }, () => "q37 52 74 0").join(" ")}`} fill={paper} stroke={ink} strokeWidth={9} /><path d="M0 -520 V-600 L70 -574 L0 -548" fill={red} stroke={ink} strokeWidth={9} /></g>
);
export const Trunk: React.FC<{ x: number; y: number; h?: number; w?: number; c?: string }> = ({ x, y, h = 1100, w = 120, c = ink }) => <g stroke={paper} strokeWidth={9} strokeLinecap="round"><path d={`M${x - w * 0.8} ${y + 20} C${x - w * 0.4} ${y - 160} ${x - w * 0.5} ${y - h * 0.6} ${x - w * 0.42} ${y - h} H${x + w * 0.42} C${x + w * 0.5} ${y - h * 0.6} ${x + w * 0.4} ${y - 160} ${x + w * 0.85} ${y + 20} Z`} fill={c} /><path d={`M${x - w * 0.2} ${y - 60} C${x - w * 0.1} ${y - h * 0.3} ${x - w * 0.24} ${y - h * 0.5} ${x - w * 0.16} ${y - h * 0.9} M${x + w * 0.18} ${y - 90} C${x + w * 0.24} ${y - h * 0.36} ${x + w * 0.1} ${y - h * 0.56} ${x + w * 0.2} ${y - h * 0.86}`} fill="none" strokeWidth={6} /></g>;
export const Leaves: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = ink }) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={paper} strokeWidth={8} strokeLinejoin="round">{[[-150, 0, -70], [150, 0, 70], [-90, -70, -35], [90, -70, 35], [0, -100, 0], [-60, 20, -110], [60, 20, 110], [0, 10, 0]].map(([a, b, r], i) => <g key={i} transform={`translate(${a} ${b}) rotate(${r})`}><path d="M0 70 C-62 30 -58 -56 0 -110 C58 -56 62 30 0 70 Z" fill={c} /><path d="M0 60 V-84 M0 20 L-24 -4 M0 20 L24 -4 M0 -22 L-20 -44 M0 -22 L20 -44" strokeWidth={5} /></g>)}</g>;
// Eyes in the dark.
export const Eyes: React.FC<{ x: number; y: number; s?: number; open?: number; look?: number }> = ({ x, y, s = 1, open = 1, look = 0 }) => open < 0.08 ? null : <g transform={`translate(${x} ${y}) scale(${s})`}>{[-1, 1].map((k) => <g key={k}><path d={`M${k * 34 - 26} 0 Q${k * 34} ${-30 * open} ${k * 34 + 26} 0 Q${k * 34} ${26 * open} ${k * 34 - 26} 0 Z`} fill={paper} /><circle cx={k * 34 + 10 * look} cy={-1} r={9 * Math.min(1, open)} fill={ink} /></g>)}</g>;
export const Crow: React.FC<{ x: number; y: number; s?: number; flip?: boolean; turn?: number; wing?: number }> = ({ x, y, s = 1, flip, turn = 0, wing = 0 }) => <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${flip ? -s : s} ${s})`} stroke={paper} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round"><path d="M-90 20 L-40 -10 C-30 -50 10 -66 34 -60 C40 -92 82 -92 88 -62 L124 -52 L88 -44 C84 10 30 40 -20 30 Z" fill={ink} /><path d={`M-30 -8 C0 ${-20 - 90 * wing} -40 ${-50 - 120 * wing} -96 ${20 - 150 * wing} C-60 24 -10 26 20 0 Z`} fill={ink} /><path d="M56 -66 q8 6 16 0" fill="none" strokeWidth={5} /><path d="M-6 30 v18 M14 28 v18" strokeWidth={6} /></g>;
export const Owl: React.FC<{ x: number; y: number; s?: number; flap?: number; turn?: number }> = ({ x, y, s = 1, flap = 0, turn = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`} stroke={ink} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
    {[-1, 1].map((k) => <g key={k} transform={`scale(${k} 1) rotate(${-24 * flap} 60 -20)`}><path d="M50 -50 C150 -150 300 -150 370 -60 L330 -50 L340 -6 L292 -6 L290 44 L240 36 L226 82 L176 62 C130 70 80 60 50 40 Z" fill={LINES} stroke={paper} strokeWidth={24} /><path d="M50 -50 C150 -150 300 -150 370 -60 L330 -50 L340 -6 L292 -6 L290 44 L240 36 L226 82 L176 62 C130 70 80 60 50 40 Z" fill={LINES} /></g>)}
    <path d="M-86 -96 L-70 -160 L-30 -124 H30 L70 -160 L86 -96 C104 20 70 130 0 160 C-70 130 -104 20 -86 -96 Z" fill={paper} stroke={paper} strokeWidth={26} /><path d="M-86 -96 L-70 -160 L-30 -124 H30 L70 -160 L86 -96 C104 20 70 130 0 160 C-70 130 -104 20 -86 -96 Z" fill={paper} />
    {[-1, 1].map((k) => <g key={k}><circle cx={k * 38} cy={-66} r={35} fill={red} /><circle cx={k * 38} cy={-66} r={15} fill={ink} /></g>)}<path d="M-13 -44 H13 L0 -10 Z" fill={ink} /><path d="M-40 20 q14 18 28 0 M12 20 q14 18 28 0 M-26 56 q14 18 28 0 M0 92 q10 14 20 0" fill="none" strokeWidth={8} /><path d="M-34 150 l-14 44 M-20 158 v46 M20 158 v46 M34 150 l14 44" stroke={red} strokeWidth={12} />
  </g>
);
export const Deer: React.FC<{ x: number; y: number; s?: number; flip?: boolean; run?: number; turn?: number }> = ({ x, y, s = 1, flip, run, turn = 0 }) => {
  const leg = (at: number, ph: number) => { const a = run === undefined ? 0 : 0.7 * Math.sin(run + ph); return `M${at} -140 l${70 * Math.sin(a)} ${70 * Math.cos(a)} l${74 * Math.sin(a * 0.4 - (run === undefined ? 0 : 0.3))} ${72 * Math.cos(a * 0.4)}`; };
  return (
    <g transform={`translate(${x} ${y - (run === undefined ? 0 : 26 * Math.abs(Math.sin(run)))}) rotate(${turn}) scale(${flip ? -s : s} ${s})`}>
      <Sheet><path d={`${leg(-84, 1.2)} ${leg(76, 2.8)}`} fill="none" stroke={ink} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /></Sheet>
      <Sheet><path d="M150 -330 C130 -380 90 -400 100 -460 M126 -392 C150 -410 156 -430 150 -458 M176 -330 C196 -380 236 -396 230 -456 M200 -386 C182 -406 178 -428 186 -452" fill="none" stroke={red} strokeWidth={14} strokeLinecap="round" /></Sheet>
      <Sheet><path d={`${leg(-100, 0)} ${leg(94, 4.2)}`} fill="none" stroke={paper} strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" /><path d="M-134 -196 L-164 -216 L-150 -170 C-146 -130 -100 -118 -40 -122 C30 -126 90 -118 116 -148 C140 -180 146 -230 164 -260 L214 -262 C230 -276 218 -296 196 -304 L172 -334 C140 -346 118 -320 112 -290 C100 -240 80 -214 40 -208 C-20 -200 -96 -226 -134 -196 Z" fill={paper} /><path d="M128 -322 L84 -350 L112 -300 Z" fill={paper} /></Sheet>
      {[[-100, -176], [-60, -188], [-76, -150], [-20, -176], [-34, -146], [20, -180], [14, -148], [60, -178], [56, -146], [96, -200]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={9.5} fill={red} />)}<circle cx={170} cy={-296} r={8} fill={ink} /><path d="M108 -250 L150 -236" stroke={red} strokeWidth={14} strokeDasharray="1 17" strokeLinecap="round" />
    </g>
  );
};

// ---- The cast ----
export type Q = Partial<FigureProps> & { x: number; y: number };
const ROBES = [paper, DOTS, REDDOTS, LINES, REDLINES]; // Yudhishthira, Bhima, Arjuna and the twins
export const Bhishma: React.FC<Q> = (q) => <Figure skin={paper} robe={paper} coat={LINES} sash={red} {...q} head={{ top: "bun", hair: LINES, beard: true, ...q.head }} />;
export const Pandava: React.FC<Q & { i: number }> = ({ i, ...q }) => <Figure skin={paper} robe={ROBES[i]} coat={i === 1 ? red : undefined} sash={i % 2 ? paper : red} {...q} head={{ tache: i < 2, ...q.head }} />;
export const Duryodhana: React.FC<Q> = (q) => <Figure skin={paper} robe={ink} coat={DOTS} sash={red} {...q} head={{ tache: true, brow: 0.8, ...q.head }} />;
export const Krishna: React.FC<Q> = (q) => <Figure skin={paper} robe={REDLINES} sash={red} behind={<Sheet transform="translate(24 -640) rotate(18)"><path d="M0 30 C-34 -10 -30 -70 0 -104 C30 -70 34 -10 0 30 Z" fill={paper} /><ellipse cy={-50} rx={15} ry={22} fill={red} /></Sheet>} {...q} head={{ mouth: "smile", ...q.head }} />;
export const Lady: React.FC<Q> = (q) => <Figure skin={paper} robe={REDDOTS} woman {...q} head={{ top: "veil", cloth: red, lashes: true, brow: -0.6, mouth: "sad", ...q.head }} />;
export const Hermit: React.FC<Q> = (q) => <Figure skin={paper} robe={LINES} sash={paper} {...q} head={{ top: "bun", beard: true, ...q.head }} />;
export const Robber: React.FC<Q> = (q) => <Figure skin={paper} robe={ink} coat={ink} sash={red} {...q} head={{ top: "band", tache: true, brow: 1, ...q.head }} />;
export const Demon: React.FC<Q> = (q) => <Figure skin={paper} robe={ink} coat={REDDOTS} sash={red} heads {...q} head={{ tache: true, brow: 0.9, ...q.head }} />;
// Somebody lying on their back, head on the right, back at (x, y).
export const Lying: React.FC<{ x: number; y: number; s?: number; flip?: boolean; children: React.ReactNode }> = ({ x, y, s = 1, flip, children }) => <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(90)`}>{children}</g>;

// ---- For the New Year specials ----
// An old, open hand reaching out. The wrist is at (0, 0) and the fingers point up.
export const Reach: React.FC<{ x: number; y: number; s: number; turn?: number; grip?: number }> = ({ x, y, s, turn = 0, grip = 0 }) => {
  const F: [number, number, number, number][] = [[-92, -210, -150 + 40 * grip, -400 + 130 * grip], [-34, -236, -52 + 16 * grip, -470 + 160 * grip], [28, -236, 40 - 10 * grip, -470 + 160 * grip], [86, -206, 124 - 34 * grip, -404 + 130 * grip], [104, -80, 226 - 70 * grip, -214 + 20 * grip]];
  const d = F.map(([a, b, c, e]) => `M${a} ${b} Q${(a + c) / 2 - 8} ${(b + e) / 2 - 14} ${c} ${e}`).join(" ");
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} fill="none" stroke={paper} strokeWidth={104} /><path d="M-120 -220 C-130 -110 -96 -40 -84 60 V420 H84 V60 C104 -10 140 -90 124 -220 C60 -270 -60 -270 -120 -220 Z" fill={paper} stroke={paper} strokeWidth={36} />
      <path d={d} fill="none" stroke={ink} strokeWidth={82} /><path d="M-120 -220 C-130 -110 -96 -40 -84 60 V420 H84 V60 C104 -10 140 -90 124 -220 C60 -270 -60 -270 -120 -220 Z" fill={paper} stroke={ink} strokeWidth={13} /><path d={d} fill="none" stroke={paper} strokeWidth={58} />
      <path d="M-84 -120 C-40 -60 30 -60 92 -128 M-70 -40 C-30 -100 -20 -170 -30 -214 M-60 20 C-20 40 20 40 60 20 M-60 48 C-20 68 20 68 60 48 M10 -150 C30 -120 60 -110 84 -120" fill="none" stroke={ink} strokeWidth={9} />{F.map(([a, b, c, e], i) => <path key={i} d={`M${mix(a, c, 0.45) - 22} ${mix(b, e, 0.45)} q22 12 44 0 M${mix(a, c, 0.75) - 20} ${mix(b, e, 0.75)} q20 11 40 0`} fill="none" stroke={ink} strokeWidth={7} />)}
      <path d="M-104 150 H104 V210 H-104 Z" fill={red} stroke={ink} strokeWidth={12} /><path d="M-90 180 H90" stroke={paper} strokeWidth={13} strokeDasharray="1 26" />
    </g>
  );
};
// Days counted on a wall, in fives. From `gone` 0 to 1 they fall off it.
export const Tally: React.FC<{ gone: number; f: number }> = ({ gone, f }) => (
  <g stroke={paper} strokeWidth={13} strokeLinecap="round">{Array.from({ length: 24 }, (_, i) => {
    const x = 96 + (i % 6) * 178, y = 640 + Math.floor(i / 6) * 176, t = Math.max(0, gone * 1.5 - ((i * 7) % 24) / 48), a = t * t;
    return <g key={i} transform={`translate(${x + 30 * a * Math.sin(i * 5)} ${y + 1500 * a}) rotate(${160 * a * Math.sin(i * 3 + 1)})`}>{[0, 1, 2, 3].map((k) => <path key={k} d={`M${-42 + k * 28} ${-50 + 5 * Math.sin(i + k)} l${4 * Math.sin(i * 2 + k)} 100`} />)}<path d="M-64 34 L64 -34" stroke={red} strokeWidth={15} /></g>;
  })}</g>
);
