// Episode 16, as a block print. Frame numbers follow the narration.
import { Sheet } from "../Paper";
import { Big, Blood, Burst, Coronet, Cuts, Dark, Day, DOTS, Duryodhana, Ground, ink, Krishna, Lady, LINES, Mace, Medal, Pandava, paper, type Q, red, REDDOTS, REDLINES, SOIL, Spear, Sword, Tent, Water } from "./block-parts";
import { Bow, Chariot, ease, Elephant, Figure, Horse, mix, pop, ramp, type XY } from "./paper-parts";
import type { P } from "./parts";

const talking = (f: number) => Math.abs(Math.sin(f / 2.8));
// Krishna's brother: fair, in dark robes, with a plough for a weapon.
const Balarama: React.FC<Q> = (q) => <Figure skin={paper} robe={ink} coat={paper} sash={REDLINES} {...q} head={{ top: "band", brow: 0.8, tache: false, ...q.head }} />;
const Plough: React.FC<{ turn?: number; s?: number }> = ({ turn = 0, s = 1 }) => <g transform={`rotate(${turn}) scale(${s})`}><path d="M-9 130 V-330 H9 V130 Z" fill={ink} /><path d="M-9 -330 C-20 -400 60 -430 150 -350 C100 -360 60 -340 30 -300 Z" fill={red} /><path d="M-32 -250 H32 V-228 H-32 Z" fill={paper} /></g>;
// Both fighters with their maces. `a` and `b` turn the maces; hands follow.
const fist = ["fist", "fist"] as ["fist", "fist"];
const swing = (t: number): [XY, XY] => [[mix(70, 20, t), mix(-330, -300, t)], [mix(80, 148, t), mix(-440, -330, t)]];
const Broken: React.FC<{ x: number; y: number; a: number; flag?: boolean }> = ({ x, y, a, flag }) => <Sheet transform={`translate(${x} ${y}) rotate(${a})`}>{flag ? <><path d="M-6 0 V-300 H6 V0 Z" fill={ink} /><path d="M6 -300 L150 -270 L110 -230 L140 -180 L6 -200 Z" fill={red} /></> : <Spear s={0.9} />}</Sheet>;

export const bhimasFoulBlow: ((p: P) => React.ReactNode)[] = [
  // Hook: two faces nose to nose, the crown over them, and the maces meet.
  (p) => {
    const f = p.frame, beat = [8, 32, 58], k = Math.max(...beat.map((b) => Math.exp(-((f - b) ** 2) / 9))), last = beat.filter((b) => f >= b).pop() ?? -99, jolt = 12 * Math.exp(-(f - last) / 4) * Math.sin(f * 2.3), near = 1 + 0.001 * f + 0.05 * Math.exp(-f / 5);
    return (
      <g transform={`translate(${540 + jolt} 1150) scale(${near}) translate(-540 -1150)`}>
        <rect y={400} width={540} height={1700} x={0} fill={red} /><rect y={400} width={560} height={1700} x={540} fill={ink} /><Cuts x={540} y={1000} from={330} turn={f * 0.14} />
        <Big x={236} y={1060} s={0.98} tilt={5} tache robe={DOTS} look={[1, 0.1]} brow={0.95} mouth="teeth" /><Big x={844} y={1060} s={0.98} tilt={-5} bun tache robe={REDDOTS} look={[-1, 0.1]} brow={0.95} mouth="teeth" />
        <Sheet transform={`translate(${190 + 60 * k} 1900) rotate(${22 + 16 * k}) scale(1.75)`}><Mace /></Sheet><Sheet transform={`translate(${890 - 60 * k} 1900) rotate(${-22 - 16 * k}) scale(1.75)`}><Mace c={red} /></Sheet>
        <Burst x={540} y={1400} t={ramp(f, last - 1, last + 14)} s={1.15} />
        <Coronet x={540} y={800 + 10 * Math.sin(f / 6) - 30 * k} s={0.92} turn={5 * Math.sin(f / 7)} />
      </g>
    );
  },
  // His army is gone. He walks off, and goes under the water.
  (p) => {
    const f = p.frame, sink = ease(f, 112, 146);
    if (f < 101) return (
      <><Blood x={760} y={860} from={210} frame={f} c={ink} /><circle cx={760} cy={860} r={170} fill={paper} stroke={ink} strokeWidth={13} /><Ground y={1560} />
        <Broken x={120} y={1610} a={-24} flag /><Broken x={330} y={1580} a={18} /><Broken x={930} y={1600} a={26} flag /><Broken x={720} y={1590} a={-34} />
        <Duryodhana x={mix(470, 560, ramp(f, 0, 100))} y={1680} s={1.42} walk={f / 5} lean={5} head={{ look: 0.4, down: 0.8, brow: -0.8, mouth: "sad" }} hands={[[-90, -236], [110, -250]]} kinds={fist} hold={[null, <Mace key="m" turn={158} s={0.7} />]} />
        <Broken x={210} y={1830} a={58} /><Broken x={860} y={1860} a={-62} />
        {[0, 1, 2].map((i) => f > 62 + 7 * i ? <Sheet key={i} transform={`translate(${[190, 900, 640][i]} ${[1760, 1740, 1850][i]}) rotate(${[-12, 160, 14][i]})`}><circle r={74} fill={DOTS} /><circle r={25} fill={red} /></Sheet> : null)}</>
    );
    return (
      <><Dark x={300} y={740} r={96} /><Duryodhana x={560} y={mix(1700, 2120, sink)} s={1.42} head={{ look: 0, brow: -0.6, mouth: "sad", eyes: 1 - 0.9 * ramp(f, 140, 150) }} hands={[[-120, -300], [120, -300]]} />
        <Water y={1440} frame={f} /><g fill="none" stroke={paper} strokeWidth={9}>{[0, 1, 2].map((i) => <ellipse key={i} cx={560} cy={1470} rx={120 + 90 * ((f / 40 + i / 3) % 1) * 2} ry={18 + 16 * ((f / 40 + i / 3) % 1)} opacity={1 - ((f / 40 + i / 3) % 1)} />)}</g></>
    );
  },
  // The offer: any one of us, any weapon, and the crown if you win.
  (p) => {
    const f = p.frame, W = [<Sword key="0" s={0.86} />, <Mace key="1" s={0.62} />, <Spear key="2" s={0.66} />, <Bow key="3" s={0.9} />], crown = pop(f, 144);
    return (
      <>
        <Day x={270} y={830} r={140} frame={f} />
        {[1, 2, 3, 4].map((i) => <Pandava key={i} i={i} x={[0, 120, 400, 60, 470][i]} y={[0, 1500, 1480, 1420, 1420][i]} s={0.92} head={{ look: 0.9, brow: 0.5 }} />)}
        <path d="M-40 1500 C200 1470 480 1490 600 1560 C680 1620 640 1720 560 1960 H-40 Z" fill={SOIL} stroke={ink} strokeWidth={14} />
        <Pandava i={0} x={280} y={1680} s={1.4} head={{ look: 0.9, mouth: "open", talk: talking(f), brow: 0.2 }} hands={[[-96, -238], [150, -380]]} kinds={["open", "open"]} />
        <clipPath id="lake"><path d="M600 480 H1080 V1960 H560 C640 1720 680 1620 600 1560 Z" /></clipPath><g clipPath="url(#lake)"><Water y={1560} frame={f} /></g>
        <clipPath id="over"><rect x={560} y={480} width={520} height={1130} /></clipPath><g clipPath="url(#over)"><Duryodhana x={850} y={2060 - 60 * ease(f, 40, 60)} s={1.3} flip head={{ look: 0.9, brow: 0.6 + 0.4 * ramp(f, 146, 160), mouth: f > 146 ? "smile" : "calm" }} /></g><path d="M700 1612 q40 -20 80 0 q40 20 80 0 q40 -20 80 0 q30 16 60 0" fill="none" stroke={paper} strokeWidth={9} strokeLinecap="round" />
        {W.map((w, i) => { const t = pop(f, 78 + 12 * i) * (1 - ease(f, 138, 146)); return t > 0.01 ? <Sheet key={i} transform={`translate(${[590, 720, 860, 980][i]} ${1050 + 14 * Math.sin(f / 8 + i)}) scale(${1.15 * t})`}>{w}</Sheet> : null; })}
        {crown > 0 ? <><g opacity={Math.min(1, crown)}><circle cx={790} cy={900} r={200} fill={red} stroke={ink} strokeWidth={13} /></g><Coronet x={790} y={960} s={1.0 * crown} turn={4 * Math.sin(f / 7)} /></> : null}
      </>
    );
  },
  // Strength against skill.
  (p) => {
    const f = p.frame;
    if (f < 78) return <><Blood x={540} y={1080} frame={f} from={280} /><Ground y={1580} /><Pandava i={1} x={250} y={1690} s={1.46} head={{ look: 1, brow: 1 }} hands={swing(0)} kinds={fist} hold={[null, <Mace key="m" turn={-14} s={0.72} />]} /><Duryodhana x={830} y={1690} s={1.46} flip head={{ look: 1, brow: 0.8, mouth: "smile" }} hands={swing(ease(f, 6, 20) * 0.2)} kinds={fist} hold={[null, <Mace key="m" turn={mix(130, -14, ease(f, 6, 22))} s={0.72} c={red} />]} /></>;
    if (f < 128) { const up = ease(f, 82, 100); return <><Blood x={540} y={940} from={330} frame={f} /><Ground y={1620} /><g transform={`translate(0 ${mix(420, 0, up)}) rotate(${3 * Math.sin(f / 3)} 540 1100)`}><Elephant x={540} y={1130} s={1.35} walk={f / 4} trunk={0.6} /></g><Pandava i={1} x={540} y={1760} s={1.5} lean={0} head={{ look: 0, brow: 0.8, mouth: "open", talk: 0.1 }} hands={[[-104, mix(-300, -520, up)], [104, mix(-300, -520, up)]]} /></>; }
    const post = f >= 196, hit = post ? Math.max(0, Math.cos((f - 200) / 3.4)) : 0, spin = f * 26;
    return (
      <><Dark x={820} y={740} r={96} c={red} /><Ground y={1600} />
        {post ? <g transform={`rotate(${3 * hit * Math.sin(f * 2)} 780 1700)`}><Sheet><path d="M720 1700 V1010 H840 V1700 Z" fill={LINES} /><circle cx={780} cy={930} r={92} fill={paper} /><path d="M620 1130 H940 V1186 H620 Z" fill={ink} /><path d="M740 920 h26 M796 920 h26 M752 968 h56" stroke={ink} strokeWidth={10} /></Sheet>
          {Array.from({ length: 13 }, (_, i) => f > 200 + 3.4 * i ? <path key={i} d={`M${738 + (i % 4) * 28} ${1270 + 84 * Math.floor(i / 4)} v52`} stroke={red} strokeWidth={13} strokeLinecap="round" /> : null)}</g> : null}
        <Duryodhana x={post ? 360 : 540} y={1710} s={1.5} lean={post ? 5 * hit : 0} head={{ look: post ? 1 : 0, brow: 0.7, mouth: "smile" }} hands={post ? swing(hit) : [[-96, -260], [96, -560]]} kinds={fist} hold={[null, <Mace key="m" turn={post ? mix(-34, 66, hit) : spin} s={0.74} c={red} />]} />
        {post ? null : <circle cx={684} cy={960} r={330} fill="none" stroke={paper} strokeWidth={13} strokeDasharray="150 60 40 60" transform={`rotate(${spin} 684 960)`} />}<Burst x={690} y={1230} t={post ? ramp(hit, 0.7, 1.02) * 0.9 : 0} s={0.6} /></>
    );
  },
  // Krishna's warning, and Arjuna's sign.
  (p) => {
    const f = p.frame;
    if (f < 118) { const h = Math.max(0, Math.sin(f / 5)); return (
      <><Day x={760} y={800} r={130} frame={f} /><path d="M-40 1290 C300 1250 760 1270 1140 1290 V1960 H-40 Z" fill={LINES} stroke={ink} strokeWidth={14} />
        <Pandava i={1} x={660} y={1300} s={0.66} lean={-8 * h} head={{ look: 1, brow: -0.6, mouth: "open", talk: 0.3 }} hands={swing(0.2)} kinds={fist} hold={[null, <Mace key="m" turn={-6} s={0.7} />]} /><Duryodhana x={900} y={1300} s={0.66} flip lean={10 * h} head={{ look: 1, brow: 1, mouth: "smile" }} hands={swing(h)} kinds={fist} hold={[null, <Mace key="m" turn={mix(-20, 60, h)} s={0.7} c={red} />]} /><Burst x={770} y={960} t={h > 0.8 ? (h - 0.8) * 4 : 0} s={0.45} />
        <Ground y={1640} /><Krishna x={270} y={1800} s={1.5} head={{ look: 0.8, mouth: "open", talk: talking(f), brow: -0.4 }} hands={[[-90, -250], [130, -420]]} kinds={["open", "point"]} /><Pandava i={2} x={600} y={1860} s={1.34} head={{ look: 0.4, brow: -0.6 }} /></>
    ); }
    if (f < 188) { const slap = [134, 150, 166].map((b) => Math.exp(-((f - b) ** 2) / 7)), k = Math.max(...slap), last = [134, 150, 166].filter((b) => f >= b).pop() ?? -99; return (
      <><Blood x={540} y={1420} frame={f} from={250} /><g transform="translate(470 2130) scale(2.6)"><Pandava i={2} x={0} y={0} head={{ look: 1, brow: 0.5 }} hands={[[-84, -300], [mix(110, 54, k), mix(-270, -196, k)]]} /></g><Burst x={640} y={1640} t={ramp(f, last - 1, last + 11)} s={0.9} /></>
    ); }
    return <><Dark r={0} /><Big x={540} y={1070} s={1.24} crown tache robe={red} look={[0.9, 0.7]} open={1.15} brow={0.1} mouth="calm" /></>;
  },
  // The memory that makes sense of the sign.
  (p) => {
    const f = p.frame, back = pop(f, 44) * (1 - ease(f, 158, 166)), rage = ease(f, 162, 176), b = Math.min(1, back);
    return (
      <>
        {rage > 0.4 ? <Blood x={540} y={1050} frame={f} /> : <Dark r={0} />}
        <Big x={mix(540, 340, b)} y={mix(1070, 1400, b)} s={mix(1.2 + 0.1 * rage, 0.86, b)} crown tache robe={red} look={rage > 0.4 ? [0, 0] : [0.6, b > 0.5 ? -0.8 : 0.3]} brow={mix(-0.1, 1, Math.max(rage, 0.6 * b))} open={1.05} mouth={rage > 0.4 ? "teeth" : "calm"} />
        <Medal id="insult" x={640} y={890} r={300} t={back} c={red}><Cuts x={0} y={0} from={250} n={26} c={ink} />
          <Sheet transform="translate(-110 292)"><path d="M-120 0 V-330 C-120 -420 -40 -430 0 -480 C40 -430 120 -420 120 -330 V0 Z" fill={DOTS} /></Sheet><Duryodhana x={-110} y={300} s={0.92} sit head={{ look: 0.9, mouth: "smile", brow: 0.5 }} hands={[[-90, -250], [mix(110, 62, Math.abs(Math.sin(f / 5))), -190]]} /><path d="M-86 116 L-36 118" stroke={red} strokeWidth={9} />
          <Lady x={150} y={318} s={0.9} head={{ look: 0.8, down: 0.7, brow: -1, eyes: 0.7 }} hands={[[-30, -330], [34, -330]]} /></Medal>
      </>
    );
  },
  // The leap and the blow. Then the rule it broke.
  (p) => {
    const f = p.frame, leap = Math.sin(Math.PI * ramp(f, 6, 74)), hit = ease(f, 50, 58), down = ease(f, 62, 78);
    if (f < 122) return (
      <><Blood x={560} y={1000} frame={f} from={300} c={ink} /><Ground y={1620} />
        <Pandava i={1} x={300} y={1690} s={1.46} lean={12 * hit} head={{ look: 1, brow: 1, mouth: "open", talk: 0.2 }} hands={[[mix(40, 60, hit), -290], [mix(20, 158, hit), mix(-440, -290, hit)]]} kinds={fist} hold={[null, <Mace key="m" turn={mix(-60, 82, hit)} s={0.78} />]} />
        <g transform={`translate(${mix(mix(840, 700, ramp(f, 6, 56)), 1010, down)} ${mix(1690 - 290 * (f < 58 ? leap : 0.75 * (1 - down)), 1850, down)}) rotate(${mix(0, -84, down)})`}><Duryodhana x={0} y={0} s={1.36} flip head={{ look: 0.9, brow: hit > 0.5 ? -1 : 1, mouth: "open", talk: hit }} hands={hit > 0.5 ? [[-130, -400], [130, -430]] : swing(0)} kinds={hit > 0.5 ? ["open", "open"] : fist} hold={[null, hit > 0.5 ? null : <Mace key="m" turn={-30} s={0.7} c={red} />]} /></g>
        <Burst x={770} y={1300} t={ramp(f, 54, 76)} s={1.5} /></>
    );
    const line = ease(f, 142, 160), no = pop(f, 178);
    return (
      <><Day x={540} y={1000} r={330} frame={f} sun={paper} /><Ground y={1720} /><Figure x={540} y={1740} s={1.72} skin={paper} robe={line > 0.5 ? REDLINES : paper} coat={paper} sash={ink} head={{ look: 0, tache: true }} hands={[[-130, -300], [130, -300]]} />
        <path d={`M${540 - 430 * line} 1300 H${540 + 430 * line}`} stroke={ink} strokeWidth={34} strokeLinecap="round" /><path d={`M${540 - 430 * line} 1300 H${540 + 430 * line}`} stroke={red} strokeWidth={16} strokeLinecap="round" />
        {no > 0 ? <g transform={`translate(540 1530) scale(${no})`}><path d="M-190 -150 L190 150 M190 -150 L-190 150" stroke={paper} strokeWidth={78} strokeLinecap="round" /><path d="M-190 -150 L190 150 M190 -150 L-190 150" stroke={ink} strokeWidth={56} strokeLinecap="round" /><path d="M-190 -150 L190 150 M190 -150 L-190 150" stroke={red} strokeWidth={34} strokeLinecap="round" /></g> : null}</>
    );
  },
  // Balarama charges; his brother holds him.
  (p) => {
    const f = p.frame, run = ease(f, 60, 118), hold = ease(f, 112, 124), strain = hold > 0.5 && f < 170 ? 6 * Math.sin(f / 2.4) * Math.exp(-(f - 118) / 34) : 0;
    return (
      <>
        <Day x={300} y={830} r={170} frame={f} /><Ground y={1600} />
        <Pandava i={1} x={880} y={1670} s={1.16} flip head={{ look: 0.9, brow: -0.5 }} hands={[[-90, -240], [104, -240]]} kinds={fist} hold={[null, <Mace key="m" turn={160} s={0.66} />]} />
        <g transform={`translate(${mix(330, 520, run) + strain} 0)`}><Balarama x={0} y={1710} s={1.44} walk={f > 60 && f < 120 ? f / 2.4 : 0} lean={10 * run - 4 * hold} head={{ look: 1, brow: 1, mouth: "open", talk: f < 120 ? talking(f) : 0.2 }} hands={[[-60, -330], [mix(110, 130, run), mix(-300, -470, run)]]} kinds={fist} hold={[null, <Plough key="p" turn={mix(-10, 26, run)} s={0.86} />]} /></g>
        <Krishna x={mix(-240, 330, hold) + strain * 0.6} y={1770} s={1.42} lean={-7 * hold} head={{ look: 0.9, mouth: f > 164 ? "open" : "calm", talk: talking(f), brow: -0.2 }} hands={[[90, -300], [150, -350]]} />
      </>
    );
  },
  // He is not convinced, and drives away.
  (p) => {
    const f = p.frame, go = ramp(f, 164, 202);
    if (f < 158) { const shame = pop(f, 64); return (
      <><Blood x={540} y={1060} frame={f} c={ink} /><Big x={mix(540, 370, Math.min(1, shame))} y={1100} s={1.12} bun robe={ink} look={[shame > 0.4 ? 0.9 : 0, 0.1]} brow={0.9} mouth={f > 64 ? "open" : "sad"} talk={talking(f)} />
        {shame > 0 ? <g transform={`translate(860 1880) scale(${Math.min(1.05, shame)}) rotate(${6 * Math.sin(f / 9)})`}><Pandava i={1} x={0} y={0} s={1.24} flip lean={-6} head={{ look: 0.8, down: 0.8, brow: -1, mouth: "sad" }} /></g> : null}</>
    ); }
    return <><Dark x={240} y={760} r={110} c={red} /><Ground y={1620} /><g transform={`translate(${1700 * go * go} 0)`}><Chariot x={330} y={1690} s={1.12} roll={f / 6}><Balarama x={-10} y={-110} s={0.84} head={{ look: 1, brow: 0.9 }} hands={[[60, -300], [110, -330]]} kinds={fist} /></Chariot><Horse x={880} y={1700} s={1.2} run={f / 2.8} /></g><Pandava i={1} x={170} y={1800} s={1.0} head={{ look: 1, brow: -1, mouth: "sad" }} /></>;
  },
  // The prize, with a crack in it.
  (p) => {
    const f = p.frame, crack = ease(f, 40, 58);
    return (
      <>
        <Dark r={0} /><Cuts x={540} y={1080} from={390} turn={f * 0.12} /><circle cx={540} cy={1080} r={350} fill={red} stroke={paper} strokeWidth={12} />
        <Coronet x={540} y={1240} s={1.9} /><path d="M556 1010 l-40 60 l48 44 l-36 62 l30 50" fill="none" stroke={paper} strokeWidth={30} strokeLinejoin="round" strokeDasharray="330" strokeDashoffset={330 * (1 - crack)} /><path d="M556 1010 l-40 60 l48 44 l-36 62 l30 50" fill="none" stroke={ink} strokeWidth={17} strokeLinejoin="round" strokeDasharray="330" strokeDashoffset={330 * (1 - crack)} />
        <Sheet transform={`translate(${780} 1640) rotate(-74) scale(1.55)`}><Mace /></Sheet>
      </>
    );
  },
  // Next: a sleeping camp.
  (p) => {
    const f = p.frame, creep = ease(f, 60, 190);
    return (
      <>
        <Dark x={250} y={750} r={100} c={red} /><Tent x={300} y={1480} s={0.78} lit={0} c={LINES} /><Tent x={800} y={1500} s={0.92} lit={0} /><Ground y={1500} /><Tent x={560} y={1690} s={1.05} lit={0} c={DOTS} />
        {[0, 1, 2].map((i) => { const t = ((f + i * 18) % 54) / 54; return <text key={i} x={640 + 60 * t + 20 * i} y={1080 - 200 * t} fill={paper} fontSize={70 + 40 * t} fontWeight={700} opacity={1 - t}>z</text>; })}
        <g transform={`translate(${mix(-160, 250, creep)} 0)`}><Figure x={0} y={1830} s={1.3} skin={paper} robe={ink} coat={ink} sash={red} lean={14} walk={f / 7} head={{ top: "bun", look: 1, brow: 1 }} hands={[[60, -330], [140, -300]]} kinds={["open", "fist"]} hold={[null, <Sword key="s" turn={62} s={0.95} />]} /></g>
      </>
    );
  },
];
