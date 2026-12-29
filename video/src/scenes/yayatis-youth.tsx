// Special for 30 December, as a block print. Frame numbers follow the narration.
import { Big, Cuts, DOTS, ink, paper, red } from "./block-parts";
import { ease, mix, ramp } from "./paper-parts";
import type { P } from "./parts";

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

export const yayatisYouth: ((p: P) => React.ReactNode)[] = [
  // Hook: a king grows old before your eyes, and reaches for you.
  (p) => {
    const f = p.frame, age = mix(560, 1960, ease(f, -14, 26)), reach = ease(f, 16, 44), near = 1 + 0.0016 * f + 0.05 * Math.exp(-f / 5), talk = f < 50 ? Math.abs(Math.sin(f / 2.8)) : 0.1;
    const face = (old: boolean) => <Big x={540} y={1090 + 26 * reach} s={1.12 + 0.06 * reach} crown tache beard={old} hair={old ? paper : ink} robe={DOTS} look={[0, 0.15]} open={old ? 1.15 : 1} brow={old ? -0.5 : 0.2} mouth={f < 50 ? "open" : "calm"} talk={talk} />;
    return (
      <g transform={`translate(540 1200) scale(${near}) translate(-540 -1200)`}>
        <rect y={400} width={1080} height={1700} fill={red} /><Cuts x={540} y={1050} from={430} turn={f * 0.13} c={ink} />{face(false)}
        <clipPath id="years"><rect x={-60} y={300} width={1200} height={age - 300} /></clipPath><g clipPath="url(#years)"><rect y={400} width={1080} height={1700} fill={ink} /><Cuts x={540} y={1050} from={430} turn={f * 0.13} />{face(true)}</g>{age < 1950 ? <path d={`M-40 ${age} H1120`} stroke={red} strokeWidth={22} /> : null}
        <Reach x={mix(760, 700, reach)} y={mix(2500, 1800, reach)} s={mix(0.8, 1.25, reach)} turn={-10 + 3 * Math.sin(f / 7)} grip={ramp(f, 46, 58)} />
      </g>
    );
  },
];
