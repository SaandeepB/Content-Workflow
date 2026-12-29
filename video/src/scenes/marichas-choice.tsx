// Episode 19, as a block print. Frame numbers follow the narration.
import { Sheet } from "../Paper";
import { Big, Blood, Burst, Coronet, Cuts, Dark, Day, Deer, Demon, DOTS, Eyes, Flames, Fly, Ground, Hermit, ink, Lady, Leaves, LINES, Lying, Medal, paper, type Q, red, REDDOTS, REDLINES, Rings, Spear, Stuck, Sword, Trunk } from "./block-parts";
import { Bow, ease, Figure, Hut, mix, pop, PRAY, ramp, Tower } from "./paper-parts";
import type { P } from "./parts";

const talking = (f: number) => Math.abs(Math.sin(f / 2.8)), fist = ["fist", "fist"] as ["fist", "fist"], one = ["open", "fist"] as ["open", "fist"];
const Rama: React.FC<Q> = (q) => <Figure skin={paper} robe={DOTS} sash={red} {...q} head={{ top: "bun", brow: 0.5, ...q.head }} />;
const Sita: React.FC<Q> = (q) => <Lady robe={REDLINES} {...q} head={{ cloth: red, brow: -0.2, mouth: "calm", ...q.head }} />;
// Maricha before he was a hermit.
const Brute: React.FC<Q> = (q) => <Figure skin={paper} robe={ink} coat={DOTS} sash={red} {...q} head={{ top: "band", tache: true, brow: 1, ...q.head }} />;
// Ravana's faces, close.
const Ravana: React.FC<{ x: number; y: number; s: number; look: [number, number]; mouth: "open" | "teeth" | "calm" | "smile"; talk?: number; brow?: number }> = ({ x, y, s, look, mouth, talk = 0.5, brow = 1 }) => <>{[-3, 3, -2, 2, -1, 1].map((i) => <Big key={i} x={x + i * 235 * s} y={y + (24 * Math.abs(i) - 20) * s} s={s * (0.8 - 0.07 * Math.abs(i))} crown tache look={look} brow={brow} />)}<Big x={x} y={y} s={s} crown tache robe={REDDOTS} look={look} brow={brow} mouth={mouth} talk={talk} /></>;
const Drops: React.FC<{ x: number; y: number; f: number }> = ({ x, y, f }) => <>{[-1, 1].map((k) => { const t = ((f + (k + 1) * 9) % 32) / 32; return <path key={k} transform={`translate(${x + k * 128} ${y + 150 * t * t}) scale(2)`} opacity={1 - t} d="M0 -14 C9 0 8 11 0 11 C-8 11 -9 0 0 -14 Z" fill={paper} stroke={ink} strokeWidth={4} />; })}</>;

export const marichasChoice: ((p: P) => React.ReactNode)[] = [
  // Hook: ten faces over one frightened man. The blade comes down on "or die today".
  (p) => {
    const f = p.frame, DIE = 70, cut = ease(f, DIE - 4, DIE + 5), jolt = f > DIE + 4 ? 12 * Math.exp(-(f - DIE - 4) / 4) * Math.sin(f * 2.2) : 0, near = 1 + 0.0009 * f + 0.05 * Math.exp(-f / 5), loom = ease(f, 0, 60);
    return (
      <g transform={`translate(${540 + jolt} 1200) scale(${near}) translate(-540 -1200)`}>
        <rect y={400} width={1080} height={1700} fill={red} /><Cuts x={540} y={950} from={420} turn={f * 0.13} />
        <Ravana x={540} y={900 + 24 * loom} s={0.86 + 0.05 * loom} look={[0, 1]} mouth={f > 92 ? "teeth" : "open"} talk={talking(f)} />
        <Big x={500} y={1500 + 5 * Math.sin(f / 3)} s={0.78} bun beard robe={LINES} look={cut > 0.4 ? [1, 0.1] : [0.2, -1]} open={1.1 + 0.15 * cut} brow={-1} mouth={cut > 0.4 ? "open" : "sad"} talk={0.7} /><Drops x={500} y={1400} f={f} />
        <Sheet transform={`translate(${mix(1250, 800, cut)} ${mix(900, 1640, cut)}) rotate(${mix(80, -16, cut)}) scale(2)`}><Sword /></Sheet>
      </g>
    );
  },
  // Who wants what.
  (p) => {
    const f = p.frame, sita = pop(f, 112) * (1 - ease(f, 130, 137)), show = f >= 134, k = f < 180 ? 0 : Math.floor((f - 180) / 12) % 3;
    if (show) { const flash = f >= 180 ? ((f - 180) % 12) / 12 : 1; return (
      <><Dark x={850} y={740} r={90} c={red} /><Trunk x={110} y={1620} w={140} /><Leaves x={110} y={820} s={1.15} /><Ground y={1590} />
        {k === 0 ? <Hermit x={540} y={1720} s={1.5} head={{ look: 0, brow: -0.7, mouth: "sad" }} hands={f >= 180 ? [[-140, -420], [140, -420]] : PRAY.hands} kinds={f >= 180 ? ["open", "open"] : PRAY.kinds} /> : k === 1 ? <Deer x={540} y={1710} s={1.9} /> : <Brute x={540} y={1720} s={1.6} head={{ look: 0, mouth: "open", talk: 1 }} hands={[[-150, -430], [150, -430]]} />}
        {f >= 180 ? <Burst x={540} y={1290} t={flash < 0.42 ? flash * 1.2 + 0.05 : 0} s={1.9} /> : null}</>
    ); }
    const b = Math.min(1, sita);
    return (
      <><Blood x={mix(540, 330, b)} y={1020} frame={f} from={330} c={ink} /><Ground y={1610} /><Demon x={mix(540, 350, b)} y={1730} s={1.5} head={{ look: 0.7 * b, mouth: f > 44 && f < 112 ? "open" : "smile", talk: talking(f) }} hands={[[-120, -300], [mix(120, 150, ease(f, 44, 60)), mix(-300, -430, ease(f, 44, 60))]]} kinds={["fist", f > 48 ? "fist" : "open"]} />
        <Medal id="sita" x={780} y={900} r={215} t={sita}><Cuts x={0} y={0} from={180} n={24} c={red} w={8} /><Sita x={0} y={330} s={0.96} head={{ mouth: "smile" }} /></Medal></>
    );
  },
  // What he used to be; the two arrows; what he is now.
  (p) => {
    const f = p.frame;
    if (f < 78) { const c = Math.max(0, Math.sin(f / 7)); return <><Blood x={360} y={1000} frame={f} c={ink} /><Ground y={1600} />{[[700, 1.0], [870, 0.94]].map(([x, s], i) => <Hermit key={i} x={x} y={1740 + 30 * i} s={s} kneel lean={10} head={{ look: -0.8, down: -0.6, brow: -1, mouth: "open", talk: 0.6, hair: i ? LINES : ink }} hands={[[-120, -430], [120, -430]]} />)}<Brute x={330} y={1720} s={1.66} lean={8 * c} head={{ look: 1, mouth: "open", talk: 0.7 }} hands={[[-120, -380], [150, mix(-470, -330, c)]]} kinds={["open", "fist"]} hold={[null, <Spear key="s" turn={mix(20, 74, c)} s={0.8} />]} /></>; }
    if (f < 169) { const second = f >= 122, t0 = second ? 126 : 92, hit = ramp(f, t0, t0 + 8), fly = ease(f, t0 + 7, t0 + 40), n = second ? 1 : 0; return (
      <><Day x={700} y={850} r={180} frame={f} /><Ground y={1620} /><Rama x={190} y={1740} s={1.3} head={{ look: 1 }} hands={[[f < t0 ? -90 : -20, -392], [160, -392]]} kinds={fist} hold={[null, <Bow key="b" pull={f < t0 ? 1 : 0} arrow={f < t0} />]} />
        <Fly from={[430, 1230]} to={[700, 1260]} t={hit} arc={20} s={1.2} /><g transform={`translate(${mix(760, 1010, fly)} ${1720 - 640 * Math.sin((Math.PI / 2) * fly)}) rotate(${(220 + 140 * n) * fly})`}><g transform={`translate(0 ${300 * fly})`}><Brute x={0} y={0} s={1.36 - 0.5 * fly} flip head={{ look: 0.8, brow: hit >= 1 ? -1 : 1, mouth: "open", talk: 1 }} hands={[[-140, -430], [140, -430]]} /></g></g><Burst x={740} y={1260} t={ramp(f, t0 + 6, t0 + 22)} s={1.2} /></>
    ); }
    const calm = ease(f, 170, 190);
    return <><Dark x={800} y={750} r={100} /><Hut x={760} y={1580} s={1.15} /><Trunk x={90} y={1620} w={140} /><Leaves x={90} y={820} s={1.15} /><Ground y={1580} /><Hermit x={430} y={1740} s={1.5} sit head={{ eyes: 1 - 0.9 * calm, look: 0, brow: -0.5 }} {...PRAY} /></>;
  },
  // Rama in every tree.
  (p) => {
    const f = p.frame, T: [number, number, number][] = [[150, 1010, 66], [930, 1040, 72], [360, 860, 80], [730, 850, 86]];
    return (
      <>
        <rect y={480} width={1080} height={1500} fill={ink} />{T.map(([x, y, at], i) => { const t = pop(f, at); return <g key={i}><Trunk x={x} y={1700} h={1400} w={i < 2 ? 240 : 170} />{t > 0 ? <g transform={`translate(${x} ${y}) scale(${t * (i < 2 ? 0.42 : 0.32)})`}><ellipse cy={-20} rx={262} ry={372} fill={paper} stroke={ink} strokeWidth={26} /><clipPath id={`hollow${i}`}><ellipse cy={-20} rx={236} ry={346} /></clipPath><g clipPath={`url(#hollow${i})`}><rect x={-300} y={-420} width={600} height={900} fill={red} /><Big x={0} y={40} s={0.94} robe={DOTS} look={[(540 - x) / 330, 0.8]} brow={0.9} /></g><ellipse cy={-20} rx={236} ry={346} fill="none" stroke={ink} strokeWidth={20} /></g> : null}</g>; })}
        <Ground y={1660} /><g transform={`translate(${5 * Math.sin(f * 1.6)} 0)`}><Hermit x={540} y={1830} s={1.36} lean={-4} head={{ look: Math.sin(f / 6), brow: -1, mouth: "open", talk: 0.5 }} hands={[[-34, -330], [34, -330]]} /></g>
      </>
    );
  },
  // He begs; the king's city will burn.
  (p) => {
    const f = p.frame, burn = f >= 163;
    if (burn) return <><rect y={480} width={1080} height={1500} fill={ink} /><circle cx={540} cy={800} r={170} fill={red} stroke={paper} strokeWidth={10} /><Tower x={160} y={1640} w={170} h={440} c={paper} /><Tower x={400} y={1640} w={200} h={620} c={LINES} /><Tower x={680} y={1640} w={200} h={560} c={paper} /><Tower x={920} y={1640} w={170} h={420} c={LINES} /><Flames y={1700} h={mix(200, 760, ease(f, 163, 196))} frame={f} /><Flames y={1860} h={420} frame={f + 40} n={7} /></>;
    return (
      <><Dark r={0} /><Ground y={1610} /><Demon x={720} y={1720} s={1.5} flip head={{ look: 0.8, down: 0.7, mouth: "calm" }} hands={[[-120, -260], [120, -260]]} kinds={fist} />
        <Hermit x={270} y={1840} s={1.36} kneel lean={5 * Math.sin(f / 9)} head={{ look: 0.9, down: -0.9, brow: -1, mouth: "open", talk: talking(f) }} {...(f > 62 && f < 150 ? { hands: [[-120, -330], [140, -420]], kinds: ["open", "open"] } : PRAY)} /></>
    );
  },
  // Half a kingdom, or death.
  (p) => {
    const f = p.frame, gift = pop(f, 118) * (1 - ease(f, 172, 180)), die = ease(f, 180, 188);
    return (
      <>
        <Blood x={540} y={940} frame={f} bg={die > 0.5 ? ink : red} /><Ravana x={540} y={980} s={0.98 + 0.08 * die} look={[0, 0.2 + 0.4 * die]} mouth={f > 208 ? "teeth" : "open"} talk={talking(f)} />
        {gift > 0 ? <g transform={`translate(0 ${500 * (1 - Math.min(1, gift))})`}>{[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 62 * ease(f, 130, 142)} ${1640 - 30 * k * ease(f, 142, 160)}) rotate(${5 * k * ease(f, 130, 142)})`}><clipPath id={k < 0 ? "mine" : "yours"}><rect x={k < 0 ? -400 : 0} y={-400} width={400} height={500} /></clipPath><g clipPath={k < 0 ? "url(#mine)" : "url(#yours)"}><Coronet x={0} y={0} s={1.35} /></g><path d="M0 -168 V-34" stroke={ink} strokeWidth={13} /></g>)}</g> : null}
        {die > 0 ? <Sheet transform={`translate(${mix(-300, 200, die)} 1740) rotate(${mix(-30, 66, die)}) scale(2.2)`}><Sword /></Sheet> : null}
      </>
    );
  },
  // An arrow on one side, a sword on the other.
  (p) => {
    const f = p.frame, pick = ease(f, 92, 106);
    return (
      <>
        <rect y={480} width={540} height={1500} fill={paper} /><Cuts x={540} y={1060} from={400} c={ink} w={9} turn={f * 0.1} /><rect x={540} y={480} width={540} height={1500} fill={red} />
        <Big x={540} y={1040} s={1.04} bun beard robe={LINES} look={[mix(Math.sin(f / 8), -0.9, pick), 0]} brow={-0.8 + 0.5 * pick} mouth="open" talk={talking(f)} tilt={-5 * pick} />
        <Sheet transform={`translate(${-20 + 60 * pick} 1420) rotate(-22) scale(2)`}><path d="M-60 -7 H170 V7 H-60 Z" fill={paper} /><path d="M156 -36 L250 0 L156 36 L176 0 Z" fill={red} /></Sheet><Sheet transform={`translate(${1090 + 60 * pick} 1560) rotate(-52) scale(1.8)`}><Sword /></Sheet>
        <Rama x={140} y={1950} s={0.92} head={{ look: 0.9 }} hands={[[-20, -392], [150, -392]]} kinds={fist} hold={[null, <Bow key="b" />]} /><Demon x={930} y={1950} s={0.78} flip head={{ look: 0.9 }} />
      </>
    );
  },
  // The golden deer.
  (p) => {
    const f = p.frame, SHOT = 186;
    if (f < 54) { const t = ease(f, 12, 30); return <><Day x={540} y={1080} r={330} frame={f} /><Ground y={1610} />{t < 0.5 ? <Hermit x={540} y={1720} s={1.5} lean={14 * t} head={{ eyes: 0.1, brow: -0.6 }} /> : <Deer x={530} y={1710} s={2.1} />}<Burst x={540} y={1300} t={ramp(f, 16, 38)} s={2} /></>; }
    if (f < 140) { const look = f >= 102; return (
      <><Day x={760} y={820} r={150} frame={f} /><Trunk x={990} y={1620} w={130} /><Leaves x={990} y={820} s={1.1} c={red} /><Ground y={1590} /><g transform={`translate(${look ? 150 : 0} 0)`}><Deer x={look ? 660 : 470} y={1720} s={look ? 1.45 : 2} flip={look} /></g>{[0, 1, 2, 3].map((i) => { const t = ((f + i * 9) % 36) / 36, s = Math.sin(Math.PI * t); return <path key={i} transform={`translate(${[430, 640, 760, 520][i] + (look ? 120 : 0)} ${[1380, 1290, 1480, 1500][i]}) scale(${1.1 * s})`} d="M0 -60 C6 -14 14 -6 60 0 C14 6 6 14 0 60 C-6 14 -14 6 -60 0 C-14 -6 -6 -14 0 -60 Z" fill={paper} stroke={ink} strokeWidth={8} />; })}
        {look ? <Sita x={250} y={1740 + 500 * (1 - Math.min(1, pop(f, 102)))} s={1.42} head={{ look: 1, mouth: "smile" }} hands={[[-90, -240], [150, -380]]} kinds={["open", "point"]} /> : null}</>
    ); }
    const run = f < SHOT + 8;
    return (
      <><Blood x={540} y={900} from={300} frame={f} c={ink} /><Trunk x={mix(1300, 60, ramp(f, 140, 214))} y={1640} w={120} /><Trunk x={mix(900, -300, ramp(f, 140, 214))} y={1640} w={120} /><Ground y={1610} />
        <Deer x={mix(560, 800, ramp(f, 140, SHOT))} y={1700} s={1.4} run={run ? f / 2.6 : undefined} turn={run ? 0 : -8} /><Rama x={mix(-60, 220, ease(f, 140, 166))} y={1750} s={1.36} walk={f < 170 ? f / 3 : 0} head={{ look: 1 }} hands={f > 168 ? [[f < SHOT ? -20 - 74 * ease(f, 168, 182) : -20, -392], [160, -392]] : [[-90, -250], [130, -340]]} kinds={fist} hold={[null, <Bow key="b" pull={f > 168 && f < SHOT ? 1.15 * ease(f, 168, 182) : 0} arrow={f > 168 && f < SHOT} />]} />
        <Fly from={[470, 1230]} to={[770, 1430]} t={ramp(f, SHOT, SHOT + 8)} arc={20} s={1.2} /><Burst x={790} y={1440} t={ramp(f, SHOT + 7, SHOT + 24)} s={1.2} /></>
    );
  },
  // His last cry, in Rama's voice; and Sita, alone.
  (p) => {
    const f = p.frame, cry = f >= 80, alone = f >= 151;
    if (alone) return <><Dark x={830} y={740} r={90} c={red} /><Hut x={700} y={1580} s={1.35} /><Trunk x={90} y={1640} w={150} /><Leaves x={90} y={850} s={1.15} /><Ground y={1580} /><Sita x={440} y={1730} s={1.36} head={{ look: Math.sin(f / 10), brow: -1, mouth: "sad" }} hands={[[-34, -330], [34, -330]]} />{[[190, 1240], [960, 1220]].map(([x, y], i) => <Eyes key={i} x={x} y={y} s={1.3} look={i ? -1 : 1} open={ramp(f, 176 + 10 * i, 186 + 10 * i) * 1.1} />)}</>;
    if (cry) return <><Dark plain r={0} /><Rings x={540} y={1190} frame={f} r={620} n={5} /><Big x={540} y={1060} s={1.12} bun beard robe={LINES} look={[0, -1]} open={0.8} brow={-1} mouth="open" talk={0.7 + 0.3 * talking(f)} /></>;
    return <><Dark x={820} y={760} r={110} /><Trunk x={1000} y={1640} w={140} /><Leaves x={1000} y={900} s={1.1} /><Ground y={1580} /><Lying x={210} y={1640} s={1.5}><Hermit x={0} y={0} head={{ eyes: 0.6, look: 0, brow: -1, mouth: "sad" }} hands={[[-20, -330], [30, -330]]} /></Lying><Stuck x={740} y={1590} a={-74} s={1.5} /></>;
  },
  // Half hermit, half deer.
  (p) => {
    const f = p.frame, half = ease(f, 8, 24);
    return (
      <>
        <rect y={480} width={1080} height={1500} fill={red} /><Cuts x={540} y={1060} from={400} turn={f * 0.12} /><Big x={540} y={1060} s={1.16} bun beard robe={LINES} look={[0, 0]} brow={-1} mouth="sad" />
        <clipPath id="mask"><rect x={540} y={400} width={620 * half} height={1600} /></clipPath><g clipPath="url(#mask)"><rect x={540} y={480} width={540} height={1500} fill={ink} /><g transform="translate(540 1060) scale(1.16)" stroke={ink} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">
          <path d="M90 -210 C70 -330 160 -370 130 -500 M116 -330 C180 -350 220 -390 210 -460" fill="none" stroke={paper} strokeWidth={50} /><path d="M90 -210 C70 -330 160 -370 130 -500 M116 -330 C180 -350 220 -390 210 -460" fill="none" stroke={red} strokeWidth={27} />
          <path d="M150 -130 C230 -210 330 -190 350 -150 C320 -70 230 -40 160 -50 Z" fill={paper} /><path d="M0 -240 C130 -240 190 -170 178 -60 C160 60 110 120 96 220 C84 290 40 310 0 310 Z" fill={paper} /><path d="M0 230 C40 226 60 240 56 262 C46 290 20 296 0 296 Z" fill={ink} /><path d="M50 -30 C66 -76 130 -76 150 -26 C126 6 72 6 50 -30 Z" fill={ink} /><circle cx={108} cy={-38} r={10} fill={paper} stroke="none" />
          {[[40, -170], [96, -150], [30, -110], [140, -110], [60, 60], [100, 40], [40, 120]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={13} fill={red} stroke="none" />)}<path d="M0 520 C100 480 260 460 480 560 V900 H0 Z" fill={REDDOTS} /><path d="M20 300 C40 420 120 480 200 500 L0 560 Z" fill={paper} /></g></g>
        <path d={`M540 540 V${540 + 1400 * half}`} stroke={paper} strokeWidth={16} />
      </>
    );
  },
  // Next: a brother who goes to war all the same.
  (p) => {
    const f = p.frame, tread = Math.abs(Math.sin(f / 9)), step = 10 * tread;
    return (
      <>
        <Blood x={540} y={960} from={330} frame={f} /><Ground y={1640} />{Array.from({ length: 9 }, (_, i) => <Sheet key={i} transform={`translate(${70 + 118 * i} ${1690 + 8 * Math.sin(f / 5 + i)})`}><Spear s={0.62} /></Sheet>)}
        <g transform={`translate(0 ${-step})`}><Figure x={540} y={1790} s={1.92} skin={paper} robe={ink} coat={REDDOTS} sash={paper} walk={f / 9} head={{ tache: true, brow: 0.3, look: 0, mouth: "sad" }} hands={[[-120, -260], [120, -300]]} kinds={one} hold={[null, <Spear key="s" s={0.9} />]} /></g>
        {[0, 1, 2, 3, 4].map((i) => <Brute key={i} x={110 + 215 * i} y={1900} s={0.62} walk={f / 4 + i} head={{ look: 0.6 }} />)}
      </>
    );
  },
];
