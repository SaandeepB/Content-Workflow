// Episode 15, as a block print. Frame numbers follow the narration.
import { Sheet } from "../Paper";
import { Back, Big, Blood, Burst, Cuts, Dark, Day, DOTS, Eyes, Flames, Ground, Hermit, ink, Krishna, Leaves, LINES, Pandava, paper, red, REDDOTS, REDLINES, Robber, Spear, Sword, Trunk, Mace, Duryodhana, Coronet } from "./block-parts";
import { Bow, ease, Figure, mix, pop, PRAY, ramp } from "./paper-parts";
import type { P } from "./parts";

const talking = (f: number) => Math.abs(Math.sin(f / 2.8));
const Wood: React.FC = () => <><Trunk x={70} y={1640} w={130} /><Trunk x={1020} y={1640} w={150} /><Trunk x={330} y={1580} w={70} /><Trunk x={800} y={1580} w={76} /><Leaves x={60} y={760} s={1.1} /><Leaves x={1010} y={720} s={1.2} /><Leaves x={330} y={680} s={0.8} /><Leaves x={800} y={690} s={0.85} /></>;
// The ones who hide: a man, a woman, a child.
const PEOPLE = [{ robe: LINES, woman: false, s: 0.86 }, { robe: REDDOTS, woman: true, s: 0.82 }, { robe: REDLINES, woman: false, s: 0.56 }, { robe: DOTS, woman: true, s: 0.8 }];
const Villager: React.FC<{ i: number; x: number; y: number; run?: number; flip?: boolean; bow?: boolean; s?: number }> = ({ i, x, y, run, flip, bow, s = 1 }) => { const v = PEOPLE[i % 4]; return <Figure x={x} y={y} s={v.s * s} flip={flip} skin={paper} robe={v.robe} woman={v.woman} coat={v.woman ? undefined : paper} walk={run} lean={run ? 9 : bow ? 16 : 0} head={{ top: v.woman ? "veil" : "band", cloth: ink, look: 0.8, brow: run ? -1 : -0.2, mouth: run ? "open" : "smile" }} {...(bow ? PRAY : run ? { hands: [[-110, -330], [130, -350]] } : {})} />; };

export const truthThatKilled: ((p: P) => React.ReactNode)[] = [
  // Hook: blades at the hermit's throat, and frightened eyes in the dark behind him. "Do you lie?" is asked at ASK.
  (p) => {
    const f = p.frame, ASK = 76, me = ease(f, ASK - 3, ASK + 6), jab = 14 * Math.sin(f / 4), near = 1 + 0.0010 * f + 0.05 * Math.exp(-f / 5) + 0.05 * me;
    const pairs: [number, number, number, number][] = [[150, 700, 1.3, 4], [930, 690, 1.35, 10], [935, 880, 1.05, 16], [140, 880, 1.1, 22]];
    return (
      <g transform={`translate(540 1150) scale(${near}) translate(-540 -1150)`}>
        <rect y={400} width={1080} height={1700} fill={ink} /><Leaves x={120} y={1080} s={1.05} /><Leaves x={965} y={1080} s={1.05} />
        {pairs.map(([x, y, s, at], i) => <Eyes key={i} x={x} y={y} s={s * 1.3} look={me > 0.5 ? 0.9 * Math.sign(540 - x) : Math.sin(f / 9 + i)} open={(f + at * 3) % 46 < 4 ? 0.1 : 1.1} />)}
        <Big x={540} y={1060} s={1.12} bun beard hair={ink} robe={LINES} look={me > 0.4 ? [0, 0] : [f < 30 ? -1 : 1, 0.3]} brow={-0.95} open={1.05} mouth={me > 0.4 ? "open" : "sad"} talk={0.3} tilt={3 * Math.sin(f / 16)} />
        <Sheet transform={`translate(${-40 + jab} 1650) rotate(${40 - 2 * Math.sin(f / 5)}) scale(1.75)`}><Sword /></Sheet><Sheet transform={`translate(${1120 - jab} 1650) rotate(${-40 + 2 * Math.sin(f / 5)}) scale(1.75)`}><Sword /></Sheet>
        <Back x={170} y={1700} s={1.15} tilt={7} crown={false} c={red} /><Back x={910} y={1700} s={1.15} tilt={-7} crown={false} c={red} />
      </g>
    );
  },
  // War all round, and Arjuna draws on his own brother.
  (p) => {
    const f = p.frame, draw = ease(f, 48, 60), him = pop(f, 98), shy = ease(f, 104, 116);
    return (
      <>
        <Blood x={540} y={980} from={260} frame={f} c={ink} />{Array.from({ length: 13 }, (_, i) => <g key={i} transform={`translate(${30 + i * 86} ${1560 + 14 * Math.sin(f / 6 + i * 2)}) rotate(${5 * Math.sin(i * 3)})`}><Sheet><Spear s={0.9 + 0.12 * (i % 3)} /></Sheet></g>)}
        <Ground y={1560} />
        <Pandava i={2} x={mix(540, 330, ease(f, 92, 104))} y={1640} s={1.36} lean={6 * draw} head={{ look: 0.9, brow: 0.5 + 0.5 * draw, mouth: draw > 0.5 ? "open" : "calm" }} hands={[[-96, -260], [mix(20, 130, draw), mix(-260, -430, draw)]]} kinds={["fist", "fist"]} hold={[null, draw > 0 ? <Sword key="s" turn={mix(150, 28, draw)} s={0.95} /> : null]} />
        {him > 0 ? <Pandava i={0} x={800} y={1640 + 600 * (1 - him)} s={1.22} flip lean={-12 * shy} head={{ look: 0.9, brow: -1, mouth: "open", talk: 0.3 }} hands={[[-130, -420 + 40 * (1 - shy)], [130, -420 + 40 * (1 - shy)]]} /> : null}
      </>
    );
  },
  // The vow: whoever says "give away that bow" must die. The dark shape saying it turns out to be his brother.
  (p) => {
    const f = p.frame, who = ease(f, 62, 76), blade = ease(f, 116, 126), show = f >= 165, shake = f > 122 && f < 134 ? 8 * Math.sin(f * 2) : 0;
    return (
      <>
        {show ? <Blood x={780} y={1050} frame={f} /> : <Dark r={0} />}<Ground y={1570} />
        <Pandava i={2} x={300} y={1650} s={1.34} head={{ look: f < 60 ? 0 : 0.9, brow: show ? -1 : 0.6, mouth: show ? "open" : "calm", talk: 0.4 }} hands={[[60, -300], [104, -392]]} kinds={["fist", "fist"]} hold={[null, <Bow key="b" s={1.35} />]} />
        {who > 0 ? show ? <Pandava i={0} x={800} y={1650} s={1.3} flip head={{ look: 0.9, mouth: "open", talk: talking(f), brow: 0.6 }} hands={[[-96, -238], [150, -400]]} kinds={["open", "point"]} />
          : <g transform={`translate(${340 * (1 - who)} 0)`} stroke={paper} strokeWidth={10} strokeLinejoin="round"><path d="M650 1650 C640 1400 660 1200 700 1080 L560 1120 C530 1128 520 1090 548 1078 L716 1010 C690 900 700 820 800 820 C900 820 910 900 884 1010 C960 1060 970 1300 960 1650 Z" fill={ink} /><Eyes x={800} y={910} s={0.8} look={-0.8} /></g> : null}
        {blade > 0 ? <Sheet transform={`translate(${556 + shake} ${mix(300, 1500, blade)}) rotate(180) scale(1.9)`}><Sword /></Sheet> : null}
        <Burst x={556} y={1570} t={ramp(f, 126, 142)} s={0.8} />
      </>
    );
  },
  // Krishna steps in. The hermit makes his vow, and people come to hear him.
  (p) => {
    const f = p.frame, crowd = (i: number) => pop(f, 192 + 6 * i);
    if (f < 64) { const stop = ease(f, 6, 18); return (
      <><Blood x={540} y={1050} frame={f} from={300} /><Ground y={1570} /><Pandava i={2} x={190} y={1640} s={1.16} lean={4 - 8 * stop} head={{ look: 0.9, brow: 0.8 }} hands={[[-96, -260], [130, mix(-430, -300, stop)]]} kinds={["fist", "fist"]} hold={[null, <Sword key="s" turn={mix(28, 70, stop)} s={0.9} />]} /><Pandava i={0} x={900} y={1640} s={1.1} flip head={{ look: 0.9, brow: -1, mouth: "sad" }} />
        <Krishna x={540} y={1690} s={1.42 * mix(0.85, 1, stop)} head={{ look: -0.7, mouth: "open", talk: talking(f), brow: 0.2 }} hands={[[-150, -430], [150, -400]]} /></>
    ); }
    return (
      <>
        <Day x={540} y={860} r={230} frame={f} /><Trunk x={120} y={1600} w={150} /><Leaves x={120} y={720} s={1.35} c={red} /><Trunk x={990} y={1600} w={110} /><Leaves x={985} y={790} s={1.1} c={red} /><Ground y={1570} />
        <Hermit x={540} y={1620} s={1.36} sit head={{ look: 0, eyes: f < 130 ? 0.1 : 1, mouth: f > 128 && f < 190 ? "open" : "calm", talk: talking(f) }} hands={f < 130 ? PRAY.hands : [[-60, -290], [110, -450]]} kinds={f < 130 ? PRAY.kinds : ["open", "point"]} />
        {[[150, 1700, 0], [330, 1770, 1], [760, 1770, 3], [930, 1700, 0]].map(([x, y, w], i) => crowd(i) > 0 ? <Villager key={i} i={w} x={x} y={y + 500 * (1 - crowd(i))} flip={x > 540} bow s={1.05} /> : null)}
      </>
    );
  },
  // People run into his forest; robbers come after them and ask him.
  (p) => {
    const f = p.frame, ask = f >= 107;
    if (ask) return (
      <><Dark x={540} y={760} r={100} c={red} /><Wood /><Ground y={1580} />
        {[[200, 960, 0], [900, 980, 1], [560, 940, 2]].map(([x, y, i]) => <Eyes key={i} x={x} y={y} s={1.35} look={Math.sin(f / 8 + i)} open={(f + i * 13) % 40 < 4 ? 0.1 : 1} />)}
        <Hermit x={560} y={1660} s={1.3} head={{ look: -0.8 * Math.sign(180 - f), brow: -0.6, mouth: "calm" }} hands={PRAY.hands} kinds={PRAY.kinds} />
        <Robber x={200} y={1720} s={1.28} lean={6} head={{ look: 1, brow: 1, mouth: f < 160 ? "open" : "calm", talk: talking(f) }} hands={[[-90, -250], [146, -300]]} kinds={["fist", "fist"]} hold={[null, <Sword key="s" turn={-4} s={0.8} />]} />
        <Robber x={920} y={1720} s={1.28} flip lean={6} head={{ look: 1, brow: 1, mouth: f > 160 ? "open" : "calm", talk: talking(f) }} hands={[[-90, -250], [146, -300]]} kinds={["fist", "fist"]} hold={[null, <Sword key="s" turn={-4} s={0.8} />]} /></>
    );
    return (
      <><Dark x={820} y={740} r={96} /><Ground y={1580} />
        {[0, 1, 2, 3].map((i) => { const x = mix(-120 - 150 * i, 1180 + 60 * i, ramp(f, 22 + 3 * i, 74 + 4 * i)); return <Villager key={i} i={i} x={x} y={1610 + 26 * (i % 2)} run={f / 2.4 + i} s={1.2} />; })}
        <Wood />
        {[0, 1, 2].map((i) => <Robber key={i} x={mix(-140 - 190 * i, 740 - 230 * i, ease(f, 66 + 3 * i, 104))} y={1700 + 24 * (i % 2)} s={1.24} lean={9} walk={f / 2.6 + i} head={{ look: 1, brow: 1, mouth: "open" }} hands={[[-100, -300], [120, -440]]} kinds={["fist", "fist"]} hold={[null, <Sword key="s" turn={24} s={0.9} />]} />)}</>
    );
  },
  // He points. In the forest the eyes go out, pair by pair.
  (p) => {
    const f = p.frame, point = ease(f, 56, 66);
    if (f < 120) return (
      <><Blood x={540} y={1020} frame={f} /><Big x={440} y={1080} s={1.12} bun beard hair={ink} robe={LINES} look={[0.9 * point, -0.1]} brow={-0.5} mouth={f > 56 ? "open" : "calm"} talk={talking(f)} />
        <g transform={`translate(${mix(1300, 0, point)} 0)`} stroke={ink} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M470 1900 C560 1660 640 1500 730 1420 L830 1520 C760 1620 690 1760 650 1900 Z" fill={LINES} /><path d="M716 1412 C740 1360 790 1330 836 1330 L1010 1226 C1040 1214 1060 1250 1034 1270 L900 1372 L934 1388 C956 1402 944 1428 922 1424 L936 1446 C944 1470 922 1482 904 1474 C896 1504 860 1520 826 1522 Z" fill={paper} /></g></>
    );
    const pairs: [number, number, number][] = [[230, 900, 170], [760, 860, 176], [520, 1060, 182], [880, 1140, 188], [250, 1230, 194], [640, 1320, 200]], hunt = ease(f, 122, 160);
    return (
      <><rect y={480} width={1080} height={1500} fill={ink} /><Trunk x={120} y={1960} h={1500} w={140} /><Trunk x={410} y={1960} h={1500} w={100} /><Trunk x={990} y={1960} h={1500} w={130} /><Trunk x={700} y={1960} h={1500} w={80} />
        {pairs.map(([x, y, out], i) => f < out ? <Eyes key={i} x={x} y={y} s={2.1} look={f > 140 ? -0.9 : Math.sin(f / 7 + i)} open={1.1} /> : <path key={i} d={`M${x - 76} ${y} H${x + 76}`} stroke={red} strokeWidth={13 * (1 - ramp(f, out + 8, out + 24))} />)}
        {[0, 1, 2].map((i) => <Sheet key={i} transform={`translate(${mix(-260, 60 + 320 * i, hunt) + 20 * Math.sin(f / 4 + i)} ${1860 - 60 * (i % 2)}) rotate(${24 + 9 * Math.sin(f / 5 + i * 2)}) scale(1.9)`}><Sword /></Sheet>)}
        {pairs.map(([x, y, out], i) => { const t = ramp(f, out - 5, out + 4); return t > 0 && t < 1 ? <path key={i} d={`M${x - 150} ${y + 110} L${x - 150 + 300 * t} ${y + 110 - 220 * t}`} stroke={paper} strokeWidth={20} strokeLinecap="round" /> : null; })}</>
    );
  },
  // He falls.
  (p) => {
    const f = p.frame, fall = ramp(f, 56, 100), t = fall * fall;
    return (
      <><rect y={480} width={1080} height={1500} fill={ink} /><Cuts x={540} y={560} from={260} turn={f * 0.2} /><circle cx={540} cy={560} r={210 - 60 * fall} fill={paper} />
        <g transform={`translate(540 ${mix(1080, 1360, t)}) rotate(${mix(0, 200, t)}) scale(${mix(1.36, 0.8, fall)}) translate(0 300)`}><Hermit x={0} y={0} head={{ brow: -1, mouth: fall > 0 ? "open" : "calm", talk: 1, eyes: 1 }} hands={fall > 0 ? [[-140, -430], [140, -430]] : [[-96, -238], [96, -238]]} /></g>
        <Flames y={mix(1860, 1640, ease(f, 30, 80))} h={mix(160, 520, ease(f, 30, 80))} frame={f} /></>
    );
  },
  // Krishna's scales: the truth on one side, a life on the other.
  (p) => {
    const f = p.frame, life = pop(f, 92), tip = ease(f, 98, 112) + 0.1 * Math.sin(f / 5) * Math.exp(-Math.max(0, f - 112) / 16), a = mix(-9, 15, tip), rad = (a * Math.PI) / 180, L = { x: 540 - 330 * Math.cos(rad), y: 860 - 330 * Math.sin(rad) }, R = { x: 540 + 330 * Math.cos(rad), y: 860 + 330 * Math.sin(rad) };
    const pan = (q: { x: number; y: number }) => <><path d={`M${q.x} ${q.y} L${q.x - 120} ${q.y + 330} M${q.x} ${q.y} L${q.x + 120} ${q.y + 330}`} stroke={ink} strokeWidth={9} /><Sheet><path d={`M${q.x - 150} ${q.y + 326} H${q.x + 150} C${q.x + 120} ${q.y + 410} ${q.x - 120} ${q.y + 410} ${q.x - 150} ${q.y + 326} Z`} fill={red} /></Sheet></>;
    return (
      <>
        <Day x={540} y={860} r={120} frame={f} sun={paper} /><Ground y={1700} />
        <path d="M544 850 V1030" stroke={ink} strokeWidth={16} /><Krishna x={404} y={1790} s={1.5} head={{ look: f < 90 ? -0.8 : f < 200 ? 0.8 : -0.8, down: 0.2, mouth: "open", talk: talking(f), brow: -0.1 }} hands={[[-60, -300], [93, -520]]} kinds={["open", "fist"]} />
        <Sheet transform={`translate(540 860) rotate(${a})`}><path d="M-344 -14 H344 V14 H-344 Z" fill={paper} /><circle r={34} fill={red} /></Sheet>
        {pan(L)}{pan(R)}
        <Sheet transform={`translate(${L.x} ${L.y + 326})`}><path d="M-86 -150 H86 V0 H-86 Z" fill={paper} /><path d="M-104 -166 H104 V-134 H-104 Z M-104 -16 H104 V8 H-104 Z" fill={LINES} /><path d="M-56 -108 H56 M-56 -76 H56 M-56 -44 H30" stroke={ink} strokeWidth={9} /></Sheet>
        {life > 0 ? <g transform={`translate(${R.x} ${R.y + 326 - 300 * (1 - Math.min(1, life))})`}><Villager i={2} x={0} y={6} flip s={0.98} /></g> : null}
      </>
    );
  },
  // Arjuna lets the sword drop, and asks.
  (p) => {
    const f = p.frame, low = ease(f, 10, 34), plead = ease(f, 48, 60);
    return (
      <>
        <Dark x={540} y={760} r={120} /><Ground y={1580} /><Pandava i={0} x={900} y={1610} s={1.06} flip head={{ look: 0.9, brow: -0.8, mouth: "sad" }} />
        <Krishna x={620} y={1680} s={1.38} flip head={{ look: 0.8, down: 0.5 * plead }} hands={[[-90, -250], [90, mix(-260, -400, ease(f, 100, 116))]]} />
        <Pandava i={2} x={250} y={1690} s={1.3} kneel={plead > 0.5} head={{ look: 0.9, down: -0.7 * plead, brow: -0.8, mouth: f > 48 ? "open" : "sad", talk: talking(f) }} hands={plead > 0.5 ? PRAY.hands : [[-96, -260], [130, mix(-430, -200, low)]]} kinds={plead > 0.5 ? PRAY.kinds : ["fist", "fist"]} hold={[null, plead > 0.5 ? null : <Sword key="s" turn={mix(28, 140, low)} s={0.9} />]} />
        {plead > 0.5 ? <Sheet transform="translate(150 1800) rotate(82)"><Sword s={1.1} /></Sheet> : null}
      </>
    );
  },
  // The hermit, half in fire.
  (p) => {
    const f = p.frame;
    return <><rect y={480} width={540} height={1500} fill={paper} /><Cuts x={540} y={1040} from={400} c={ink} w={9} turn={f * 0.12} /><rect x={540} y={480} width={540} height={1500} fill={ink} /><Flames y={1700} h={800} frame={f} n={5} from={540} to={1120} /><Big x={540} y={1050} s={1.16} bun beard hair={ink} robe={LINES} look={[0, 0]} brow={-0.8} open={f > 40 && f < 44 ? 0.1 : 1} /><Flames y={1880} h={400} frame={f + 20} n={5} from={560} to={1160} /></>;
  },
  // Next: two men with maces, and a crown between them.
  (p) => {
    const f = p.frame, hit = f % 46, near = 40 * Math.exp(-((hit - 22) ** 2) / 40), foul = ease(f, 120, 132);
    return (
      <>
        <Day x={540} y={790} r={200} frame={f} /><Coronet x={540} y={850 + 8 * Math.sin(f / 8)} s={0.8} /><Ground y={1600} />
        <Pandava i={1} x={270 + near} y={1690} s={1.38} lean={near / 5} head={{ look: 1, brow: 1 }} hands={[[40, -300], [mix(110, 140, near / 40), mix(mix(-430, -380, near / 40), -170, foul)]]} kinds={["fist", "fist"]} hold={[null, <Mace key="m" turn={mix(mix(-22, 48, near / 40), 104, foul)} s={0.68} />]} />
        <Duryodhana x={820 - near} y={1690} s={1.38} flip lean={near / 5} head={{ look: 1, brow: 1 }} hands={[[40, -300], [mix(110, 140, near / 40), mix(-430, -380, near / 40)]]} kinds={["fist", "fist"]} hold={[null, <Mace key="m" turn={mix(-22, 48, near / 40)} s={0.68} c={red} />]} />
        <Burst x={545} y={1040} t={ramp(hit, 21, 34)} s={0.7} />
      </>
    );
  },
];
