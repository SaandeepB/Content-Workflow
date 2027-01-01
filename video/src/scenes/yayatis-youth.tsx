// Special for 30 December, as a block print. Frame numbers follow the narration.
import { Sheet } from "../Paper";
import { Big, Blood, Burst, Coronet, Cuts, Dark, Day, Deer, DOTS, Flames, Ground, ink, Lady, Leaves, LINES, paper, type Q, Reach, red, REDDOTS, REDLINES, Tent, Trunk } from "./block-parts";
import { Beast } from "./elephant-at-the-pit";
import { ease, Elephant, Figure, mix, pop, PRAY, ramp } from "./paper-parts";
import type { P } from "./parts";

const talking = (f: number) => Math.abs(Math.sin(f / 2.8)), one = ["open", "fist"] as ["open", "fist"];
const Stick: React.FC = () => <Sheet><path d="M-8 250 V-90 C-8 -130 40 -130 40 -92 H22 C22 -108 10 -108 10 -90 V250 Z" fill={red} /></Sheet>;
// The king, young and old. Then his sons, and Puru once he has taken the old age.
const Young: React.FC<Q> = (q) => <Figure skin={paper} robe={REDLINES} coat={DOTS} sash={red} {...q} head={{ tache: true, ...q.head }} />;
const Old: React.FC<Q> = (q) => <Figure skin={paper} robe={REDLINES} coat={DOTS} sash={red} lean={9} {...q} head={{ hair: LINES, beard: true, brow: -0.8, ...q.head }} />;
const Puru: React.FC<Q> = (q) => <Figure skin={paper} robe={DOTS} sash={red} {...q} head={{ top: "band", brow: -0.2, ...q.head }} />;
const OldPuru: React.FC<Q> = (q) => <Figure skin={paper} robe={DOTS} sash={red} lean={12} {...q} head={{ top: "band", hair: LINES, beard: true, brow: -0.5, ...q.head }} />;
const Sage: React.FC<Q> = (q) => <Figure skin={paper} robe={paper} coat={LINES} sash={red} {...q} head={{ top: "bun", hair: LINES, beard: true, brow: 1, ...q.head }} />;
const staff = { kinds: one, hold: [null, <Stick key="s" />] as [React.ReactNode, React.ReactNode] };
const FACE = { x: 540, y: 1100 };
const Wrinkles: React.FC<{ t: number }> = ({ t }) => t <= 0 ? null : <g transform={`translate(${FACE.x} ${FACE.y}) scale(1.16)`} fill="none" stroke={ink} strokeWidth={9} strokeLinecap="round" pathLength={1}>{["M-96 -150 C-40 -170 40 -170 96 -150", "M-86 -126 C-40 -142 40 -142 86 -126", "M-150 -30 l-14 -16 M-150 -14 h-20 M150 -30 l14 -16 M150 -14 h20", "M-120 70 C-96 92 -90 120 -96 146 M120 70 C96 92 90 120 96 146", "M-60 60 C-84 84 -90 104 -86 124 M60 60 C84 84 90 104 86 124"].map((d, i) => <path key={i} d={d} pathLength={1} strokeDasharray={`${Math.max(0, Math.min(1, t * 5 - i))} 1`} />)}</g>;
const Glass: React.FC<{ x: number; y: number; s: number; t: number; f: number }> = ({ x, y, s, t, f }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={ink} strokeWidth={14} strokeLinejoin="round"><path d="M-200 -430 H200 V-370 H-200 Z M-200 370 H200 V430 H-200 Z" fill={LINES} stroke={paper} strokeWidth={34} /><path d="M-160 -370 H160 C160 -190 40 -80 26 0 C40 80 160 190 160 370 H-160 C-160 190 -40 80 -26 0 C-40 -80 -160 -190 -160 -370 Z" fill={paper} stroke={paper} strokeWidth={34} /><path d="M-200 -430 H200 V-370 H-200 Z M-200 370 H200 V430 H-200 Z" fill={LINES} /><path d="M-160 -370 H160 C160 -190 40 -80 26 0 C40 80 160 190 160 370 H-160 C-160 190 -40 80 -26 0 C-40 -80 -160 -190 -160 -370 Z" fill={paper} />
    <path d={`M${-150 + 100 * t} ${-300 + 236 * t} H${150 - 100 * t} C${110 - 70 * t} ${-130 + 80 * t} 34 -50 20 -10 H-20 C-34 -50 ${-110 + 70 * t} ${-130 + 80 * t} ${-150 + 100 * t} ${-300 + 236 * t} Z`} fill={red} strokeWidth={6} /><path d={`M-146 364 C-100 ${330 - 260 * t} 100 ${330 - 260 * t} 146 364 Z`} fill={red} strokeWidth={6} /><path d="M0 -10 V340" stroke={red} strokeWidth={11} strokeDasharray="16 12" strokeDashoffset={-f * 4} /></g>
);
// Two bent arrows: one thing for another.
const Swap: React.FC<{ y: number; t: number; c?: string }> = ({ y, t, c = red }) => t <= 0.08 ? null : <g fill="none" strokeLinecap="round" strokeLinejoin="round">{[[paper, 62], [c, 36]].map(([k, w]) => <g key={k} stroke={k as string} strokeWidth={w as number}><path d={`M380 ${y - 60} C450 ${y - 150} 630 ${y - 150} 700 ${y - 70}`} pathLength={1} strokeDasharray={`${t} 1`} /><path d={`M700 ${y + 60} C630 ${y + 150} 450 ${y + 150} 380 ${y + 70}`} pathLength={1} strokeDasharray={`${t} 1`} />{t > 0.95 ? <><path d={`M650 ${y - 66} L704 ${y - 64} L706 ${y - 124}`} /><path d={`M430 ${y + 66} L376 ${y + 64} L374 ${y + 124}`} /></> : null}</g>)}</g>;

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
  // A secret family, and a father-in-law who finds out.
  (p) => {
    const f = p.frame, KIDS = 56, ANGER = 121, CURSE = 160;
    if (f < KIDS) return <><Day x={540} y={900} r={250} frame={f} /><Ground y={1600} /><Young x={540} y={1730} s={1.66} head={{ look: f > 30 ? -0.9 : 0.6, mouth: "smile", brow: 0.3 }} hands={[[-100, -250], [mix(110, 24, ease(f, 22, 34)), mix(-250, -430, ease(f, 22, 34))]]} /></>;
    if (f < ANGER) { const run = ease(f, KIDS + 8, KIDS + 40); return (
      <><Dark x={860} y={740} r={96} /><Tent x={830} y={1590} s={1.25} lit={0} /><Ground y={1600} /><Young x={300} y={1720} s={1.42} head={{ look: 0.9, mouth: "smile", brow: -0.3 }} hands={[[-110, -300], [140, -320]]} /><Lady x={860} y={1720} s={1.24} flip robe={REDDOTS} head={{ look: 0.8, mouth: "smile", brow: -0.3 }} />
        {[0, 1, 2].map((i) => <Puru key={i} x={mix(850 - 20 * i, 470 + 105 * i, run)} y={1770 + 24 * (i % 2)} s={0.62 + 0.06 * i} flip walk={run < 1 ? f / 2 + i : 0} head={{ look: 0.9, mouth: "smile" }} hands={[[-120, -400], [120, -410]]} />)}</>
    ); }
    const c = ease(f, CURSE, CURSE + 10);
    if (f < CURSE) return <><Dark r={0} /><Ground y={1600} /><Lady x={300} y={1730} s={1.34} robe={LINES} head={{ cloth: ink, look: 0.8, brow: 1, mouth: "sad", eyes: 1.1 }} hands={[[50, -300], [-50, -310]]} /><Sage x={740} y={1730} s={1.56} head={{ look: -0.6, brow: 1, mouth: "open", talk: 0.4 + 0.4 * talking(f) }} hands={[[-90, -250], [130, -420]]} /></>;
    return <><Blood x={540} y={1050} from={400} frame={f} c={ink} /><g transform={`translate(${8 * Math.sin(f * 2) * (1 - ramp(f, CURSE, CURSE + 40))} 0)`}><Big x={440} y={1080} s={1.14} bun beard hair={paper} robe={LINES} look={[0.5, 0.3]} brow={1.5} open={1.2} mouth="open" talk={1 + 0.4 * talking(f)} /></g><Reach x={860} y={mix(2400, 1760, c)} s={1.1} turn={8} /><path d="M760 560 L690 760 L770 780 L640 1010" fill="none" stroke={paper} strokeWidth={34 * (f % 10 < 6 ? 1 : 0.6)} strokeLinejoin="bevel" /></>;
  },
  // Old, in one breath.
  (p) => {
    const f = p.frame, HAIR = 29, SKIN = 79, white = ease(f, HAIR, HAIR + 26), beard = ease(f, SKIN + 8, SKIN + 26), age = mix(560, 1960, white);
    return (
      <><rect y={480} width={1080} height={1500} fill={f < HAIR ? red : ink} /><Cuts x={540} y={1060} from={440} turn={f * 0.13} c={paper} /><Big {...FACE} s={1.16} crown tache robe={DOTS} look={[0, -0.2]} open={1.25} brow={-0.8} mouth="open" talk={0.5} />
        <clipPath id="white"><rect x={-60} y={300} width={1200} height={age - 300} /></clipPath><g clipPath="url(#white)"><rect y={480} width={1080} height={1500} fill={ink} /><Cuts x={540} y={1060} from={440} turn={f * 0.13} /><Big {...FACE} s={1.16} crown tache hair={paper} robe={DOTS} look={[0, 0.4]} open={1.25} brow={-1} mouth="open" talk={0.5} /></g>
        {beard > 0 ? <><clipPath id="grow"><rect x={-60} y={1090} width={1200} height={720 * beard} /></clipPath><g clipPath="url(#grow)"><Big {...FACE} s={1.16} crown tache beard hair={paper} robe={DOTS} look={[0, 0.4]} open={1.25} brow={-1} mouth="sad" /></g></> : null}<Wrinkles t={ramp(f, SKIN, SKIN + 34)} /></>
    );
  },
  // The way out: a trade.
  (p) => {
    const f = p.frame, OLD = 45, YOUTH = 79, a = pop(f, 4), b = pop(f, 16), go = ease(f, YOUTH + 14, YOUTH + 40), T: React.FC<{ x: number; y: number; id: string; children: React.ReactNode; t: number }> = ({ x, y, id, children, t }) => t <= 0.02 ? null : <g transform={`translate(${x} ${y}) scale(${t})`}><circle r={262} fill={paper} stroke={ink} strokeWidth={13} /><clipPath id={id}><circle r={238} /></clipPath><g clipPath={`url(#${id})`}><circle r={238} fill={red} />{children}</g><circle r={238} fill="none" stroke={ink} strokeWidth={13} /></g>;
    return (
      <><rect y={480} width={1080} height={1500} fill={ink} /><Cuts x={540} y={1200} from={520} turn={f * 0.12} n={36} /><Swap y={1220} t={ease(f, OLD - 14, OLD + 18)} />
        <T id="oldface" x={mix(290, 790, go)} y={mix(940, 1490, go) - 150 * Math.sin(Math.PI * go)} t={a * 0.98}><Big x={0} y={60} s={0.62} crown={go < 0.5} tache beard hair={paper} robe={DOTS} brow={-0.8} mouth="sad" look={[0.6, 0.5]} /></T>
        <T id="youngface" x={mix(790, 290, go)} y={mix(1490, 940, go) + 150 * Math.sin(Math.PI * go)} t={b * 0.98}><Big x={0} y={60} s={0.62} robe={LINES} brow={-0.3} mouth="smile" look={[-0.6, -0.5]} /></T></>
    );
  },
  // Five sons in a row. Just a thousand years.
  (p) => {
    const f = p.frame, JUST = 53;
    if (f < JUST) return <><Day x={250} y={820} r={170} frame={f} /><Ground y={1600} />{[4, 3, 2, 1, 0].map((i) => { const t = Math.min(1, pop(f, 6 + i * 4)); return <Puru key={i} x={500 + i * 118} y={1700 + 10 * i + 700 * (1 - t)} s={1.22 - 0.05 * i} flip robe={[REDLINES, REDDOTS, LINES, paper, DOTS][i]} head={{ look: 0.9, tache: i < 2, brow: 0.1 }} />; })}<Old x={220} y={1740} s={1.36} head={{ look: 0.9, mouth: "open", talk: talking(f) }} hands={[[-90, -260], [130, -330]]} /></>;
    return <><rect y={480} width={1080} height={1500} fill={ink} /><Cuts x={540} y={1060} from={440} turn={f * 0.12} /><Big x={480} y={1080 + 10 * Math.sin(f / 6)} s={1.12} tilt={-5} crown tache beard hair={paper} robe={DOTS} look={[0.3, 0.2]} open={1.1} brow={-1} mouth="open" talk={f < 118 ? talking(f) : 0.1} /><Reach x={850} y={mix(2300, 1790, ease(f, JUST, JUST + 12))} s={1.05} turn={6 + 4 * Math.sin(f / 7)} /></>;
  },
  // Four backs. Four curses.
  (p) => {
    const f = p.frame, RAGE = 55, rage = ease(f, RAGE, RAGE + 8);
    return (
      <>{f < RAGE ? <Day x={540} y={820} r={190} frame={f} /> : <Blood x={540} y={1000} from={300} frame={f} c={ink} />}<Ground y={1560} />
        {[0, 1, 2, 3].map((i) => { const no = f > 8 + i * 11, hit = RAGE + 6 + i * 10, h = ease(f, hit, hit + 10); return <g key={i} transform={`translate(${170 + i * 247} ${1620 + 50 * (i % 2)}) rotate(${(i % 2 ? 8 : -8) * h})`}><Puru x={0} y={0} s={1.06} robe={[REDLINES, REDDOTS, LINES, paper][i]} flip={i < 2 ? !no : no} head={{ look: 0.9, tache: i < 2, brow: h > 0.4 ? -1 : 0.7, mouth: h > 0.4 ? "open" : "sad", down: h > 0.4 ? 0.6 : 0 }} hands={h > 0.4 ? [[-60, -440], [60, -440]] : no ? [[40, -300], [-40, -310]] : [[-90, -240], [90, -240]]} /></g>; })}
        {[0, 1, 2, 3].map((i) => <Burst key={i} x={170 + i * 247} y={1150 + 40 * (i % 2)} t={ramp(f, RAGE + 6 + i * 10, RAGE + 20 + i * 10)} s={0.8} />)}
        <g transform={`translate(0 ${520 * (1 - Math.min(1, pop(f, 2)))})`}><Old x={540} y={1900} s={mix(1.0, 1.2, rage)} lean={0} head={{ look: 0, brow: rage > 0.4 ? 1.2 : -0.8, mouth: rage > 0.4 ? "open" : "sad", talk: 1 }} hands={rage > 0.4 ? [[-130, -420], [130, -430]] : [[-90, -250], [110, -260]]} /></g></>
    );
  },
  // The youngest says yes. The old age crosses over.
  (p) => {
    const f = p.frame, TURN = 83, BACK = 106, bow = ease(f, 14, 30) * (1 - ease(f, 60, 74)), old = f > TURN + 6, young = f > BACK + 6, zap = ramp(f, TURN - 12, TURN + 4);
    return (
      <>{young ? <Day x={300} y={820} r={190} frame={f} /> : <Dark x={840} y={740} r={96} c={red} />}<Ground y={1600} />
        {young ? <Young x={300} y={1730} s={1.5} head={{ look: 0.7, mouth: "smile", brow: 0.2 }} hands={[[-130, -430 + 14 * Math.sin(f / 4)], [130, -430 - 14 * Math.sin(f / 4)]]} /> : <Old x={300} y={1740} s={1.46} head={{ look: 0.9, mouth: f < TURN ? "calm" : "open", talk: 0.5 }} hands={[[-90, -260], [120, -300]]} {...staff} />}
        {old ? <OldPuru x={790} y={1740} s={1.36} flip head={{ look: 0.8, down: 0.5, mouth: f > 120 ? "smile" : "calm" }} hands={[[-90, -260], [120, -290]]} {...staff} /> : <Puru x={mix(1180, 770, ease(f, 0, 16))} y={1740} s={1.36} flip walk={f < 16 ? f / 3 : 0} lean={14 * bow} head={{ look: 0.9, mouth: f > 50 && f < 80 ? "open" : "smile", talk: talking(f) }} {...PRAY} />}
        {zap > 0 && zap < 1 ? <Swap y={1230} t={zap} c={red} /> : null}<Burst x={780} y={1260} t={ramp(f, TURN, TURN + 15)} s={1.6} /><Burst x={300} y={1260} t={ramp(f, BACK, BACK + 15)} s={1.7} /></>
    );
  },
  // A thousand years, a picture at a time. Then he sends for his son.
  (p) => {
    const f = p.frame, FUN = 39, CALL = 78, k = Math.floor((f - FUN) / 13);
    if (f < FUN) return <><Dark r={0} /><g transform={`translate(540 1400) rotate(${f * 19})`}><circle cy={-620} r={90} fill={red} stroke={paper} strokeWidth={10} /><path transform="translate(0 620) rotate(180)" d="M20 -90 C-80 -80 -90 70 10 90 C-34 34 -34 -34 20 -90 Z" fill={paper} /></g><Ground y={1600} /><Young x={540} y={1730} s={1.6} head={{ look: 0, mouth: "smile", brow: 0.2 }} hands={[[-140, -400], [140, -400]]} /></>;
    if (f < CALL) return k === 0 ? <><Day x={540} y={860} r={220} frame={f} /><Ground y={1600} /><Elephant x={540} y={1690} s={1.9} walk={f / 4} trunk={0.8} /><Young x={510} y={1330} s={0.98} sit head={{ look: 0.8, mouth: "smile" }} hands={[[-130, -420], [130, -430]]} /></>
      : k === 1 ? <><Blood x={540} y={1050} from={330} frame={f} /><Ground y={1600} /><Lady x={270} y={1720} s={1.24} lean={6 * Math.sin(f / 3)} robe={LINES} head={{ mouth: "smile", brow: -0.2 }} hands={[[-120, -430], [120, -300]]} /><Lady x={810} y={1720} s={1.24} flip lean={6 * Math.sin(f / 3)} robe={DOTS} head={{ mouth: "smile", brow: -0.2, cloth: ink }} hands={[[-120, -430], [120, -300]]} /><Young x={540} y={1740} s={1.5} lean={-6 * Math.sin(f / 3)} head={{ look: 0, mouth: "smile" }} hands={[[-130, -430], [130, -430]]} /></>
      : <><Dark x={820} y={740} r={96} /><g stroke={paper} strokeWidth={9} strokeLinejoin="round"><path d="M-40 1980 L420 1330 L540 1190 L680 1340 L1140 1980 Z" fill={ink} /><path d="M420 1330 L540 1190 L680 1340 L610 1400 L560 1330 L500 1410 Z" fill={paper} /></g><Young x={540} y={1236} s={0.96} head={{ look: 0.4, mouth: "smile", brow: 0.4 }} hands={[[-130, -430], [130, -430]]} /></>;
    const come = ramp(f, CALL + 8, 146);
    return <><Day x={300} y={840} r={190} frame={f} /><Ground y={1600} /><Young x={290} y={1720} s={1.46} head={{ look: 0.9, brow: -0.3, mouth: f < 128 ? "open" : "calm", talk: talking(f) }} hands={[[-90, -250], [140, -360 + 30 * Math.sin(f / 5)]]} /><OldPuru x={mix(1150, 740, come)} y={1740} s={1.32} flip walk={f / 7} head={{ look: 0.8, down: 0.6 }} hands={[[-90, -260], [120, -290]]} {...staff} /></>;
  },
  // Everything, and still hungry. A fire that is fed.
  (p) => {
    const f = p.frame, MORE = 53, FIRE = 133;
    if (f < MORE) return <><Blood x={540} y={1000} from={300} frame={f} c={paper} /><path d="M-40 1980 V1640 C140 1560 240 1500 400 1480 C480 1440 620 1440 700 1490 C860 1510 960 1570 1140 1650 V1980 Z" fill={LINES} stroke={ink} strokeWidth={14} />{[[130, 1640, 0.62, -14], [330, 1560, 0.7, 8], [760, 1560, 0.72, -6], [960, 1650, 0.62, 12], [230, 1800, 0.8, 6], [860, 1810, 0.8, -8], [540, 1850, 0.9, 0]].map(([x, y, s, a], i) => <Coronet key={i} x={x} y={y + 40 + 500 * (1 - Math.min(1, pop(f, 2 + i * 4)))} s={s} turn={a} />)}<Young x={540} y={1560} s={1.24} sit head={{ look: 0, mouth: f < 40 ? "open" : "calm", talk: talking(f), brow: -0.2 }} hands={[[-150, -330], [150, -330]]} /></>;
    if (f < FIRE) { const g = ease(f, MORE + 14, MORE + 34); return <><rect y={480} width={1080} height={1500} fill={ink} /><Cuts x={540} y={1060} from={440} turn={f * 0.14} c={red} /><Big x={540} y={1080} s={1.14 + 0.05 * g} crown tache robe={DOTS} look={[0, 0.5]} open={1.35} brow={-0.4} mouth="open" talk={0.3 + 0.6 * talking(f)} /><Reach x={250} y={mix(2400, 1820, g)} s={1.05} turn={-14} grip={0.5 + 0.5 * Math.sin(f / 5)} /><Reach x={840} y={mix(2400, 1820, g)} s={1.05} turn={12} grip={0.5 + 0.5 * Math.sin(f / 5 + 1)} /></>; }
    const h = ease(f, FIRE + 8, 212);
    return <><Dark plain r={0} /><Cuts x={540} y={1300} from={mix(240, 560, h)} turn={f * 0.2} c={red} /><Flames y={mix(1800, 1640, h)} h={mix(130, 900, h)} frame={f} n={7} />{[0, 1, 2].map((i) => { const t = ((f + i * 9) % 27) / 27; return <path key={i} transform={`translate(${620 + 14 * i} ${mix(760, 1300, t * t)}) scale(${1.5 * (1 - 0.4 * t)})`} d="M0 -26 C16 0 14 20 0 20 C-14 20 -16 0 0 -26 Z" fill={paper} stroke={ink} strokeWidth={5} />; })}<g transform={`translate(700 700) rotate(${-24 + 4 * Math.sin(f / 5)})`} stroke={ink} strokeWidth={13} strokeLinejoin="round"><path d="M40 -22 H460 V22 H40 Z" fill={LINES} /><path d="M-130 -40 H60 C56 40 10 74 -40 74 C-90 74 -128 30 -130 -40 Z" fill={paper} /></g></>;
  },
  // The trade is undone. He walks into the trees.
  (p) => {
    const f = p.frame, TAKE = 54, GO = 96;
    if (f < GO) { const back = f > 30, old = f > TAKE + 6, cr = ease(f, TAKE + 18, TAKE + 36); return (
      <><Day x={760} y={830} r={190} frame={f} /><Ground y={1600} />{old ? <Old x={300} y={1740} s={1.44} head={{ top: "band", look: 0.9, mouth: "smile", brow: -0.4 }} hands={[[-90, -260], [140, -380]]} /> : <Young x={300} y={1730} s={1.48} head={{ look: 0.9, mouth: "calm", brow: -0.4 }} hands={[[-90, -250], [140, -320]]} />}
        {back ? <Puru x={780} y={1730} s={1.44} flip head={{ look: 0.8, mouth: "smile" }} hands={[[-120, -330], [120, -330]]} /> : <OldPuru x={780} y={1740} s={1.4} flip head={{ look: 0.8 }} hands={[[-90, -260], [120, -290]]} {...staff} />}{old ? <Coronet x={mix(330, 780, cr)} y={mix(1010, 1005, cr) - 170 * Math.sin(Math.PI * cr)} s={0.52} /> : null}
        <Burst x={780} y={1250} t={ramp(f, 24, 40)} s={1.6} /><Burst x={300} y={1250} t={ramp(f, TAKE, TAKE + 15)} s={1.6} /></>
    ); }
    const t = ramp(f, GO, 156);
    return <><Day x={540} y={860} r={230} frame={f} />{[90, 990, 260, 850].map((x, i) => <g key={x}><Trunk x={x} y={i < 2 ? 1680 : 1520} w={i < 2 ? 150 : 90} h={i < 2 ? 1200 : 900} /><Leaves x={x} y={i < 2 ? 720 : 760} s={i < 2 ? 1.25 : 0.85} c={i % 2 ? red : ink} /></g>)}<Ground y={1560} /><Deer x={330} y={1650} s={0.95} /><Old x={mix(800, 640, t)} y={mix(1780, 1640, t)} flip s={mix(1.36, 0.94, t)} walk={f / 5} robe={paper} coat={undefined} head={{ top: "band", look: 0.6, mouth: "smile", brow: -0.2 }} hands={[[-90, -260], [120, -290]]} {...staff} /></>;
  },
  // Half young, half old, and the sand running out.
  (p) => {
    const f = p.frame;
    return <><rect y={480} width={540} height={1500} fill={red} /><rect x={540} y={480} width={540} height={1500} fill={ink} /><Cuts x={540} y={960} from={430} turn={f * 0.12} /><Big x={540} y={980} s={1.06} crown tache robe={DOTS} look={[0, 0.7]} brow={-0.3} mouth="calm" /><clipPath id="half"><rect x={540} y={400} width={620} height={1600} /></clipPath><g clipPath="url(#half)"><rect x={540} y={480} width={540} height={1500} fill={ink} /><Cuts x={540} y={960} from={430} turn={f * 0.12} /><Big x={540} y={980} s={1.06} crown tache beard hair={paper} robe={DOTS} look={[0, 0.7]} brow={-0.8} mouth="calm" /></g><path d="M540 480 V1960" stroke={paper} strokeWidth={14} /><Glass x={540} y={1650} s={0.56 * Math.min(1.04, pop(f, 6))} t={ramp(f, 6, 130)} f={f} /></>;
  },
  // Next: something with a great many eyes.
  (p) => {
    const f = p.frame, loom = ease(f, 50, 150), lit = (i: number) => (f > 14 + i * 9 ? 1.25 : 0);
    return <><rect y={480} width={1080} height={1500} fill={ink} /><Cuts x={540} y={1100} from={mix(560, 420, loom)} turn={f * 0.14} c={red} /><g transform={`translate(0 ${5 * Math.sin(f * 1.9) * Math.max(0, Math.cos(f / 5))})`}><Beast x={540} y={mix(1800, 1860, loom)} s={mix(0.62, 0.98, loom)} f={f} wake={lit} /></g></>;
  },
];
