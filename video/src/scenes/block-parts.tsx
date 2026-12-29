// Pieces for the block-print look (episodes 14 to 19). Everything is black, blood red or bare paper.
import { BLOCK } from "../Block";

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
