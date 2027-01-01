// Episode 14, as a block print. Frame numbers follow the narration.
import { Back, Bhishma, Big, Blood, Cuts, Dark, Day, DOTS, Duryodhana, Flames, Fly, Ground, Hermit, ink, Lady, Lamp, Leaves, LINES, Lying, Medal, NIGHT, Pandava, paper, red, REDDOTS, REDLINES, SOIL, Stuck, Trunk } from "./block-parts";
import { Sheet } from "../Paper";
import { Bow, Chariot, ease, Figure, Horse, mix, pop, PRAY, ramp } from "./paper-parts";
import type { P } from "./parts";

export const bhishmasSecret: ((p: P) => React.ReactNode)[] = [
  // Hook: five kings lean in to ask, and the old man raises his eyes to them.
  (p) => {
    const f = p.frame, up = ease(f, 26, 38), smile = f > 48, near = 1 + 0.0011 * f + 0.05 * Math.exp(-f / 5), lean = ease(f, 0, 30), breath = 4 * Math.sin(f / 11);
    return (
      <g transform={`translate(540 1180) scale(${near}) translate(-540 -1180)`}>
        <rect x={-80} y={400} width={1240} height={1700} fill={ink} /><Cuts x={540} y={1020} from={430} turn={f * 0.12} /><circle cx={540} cy={1000} r={410} fill={red} stroke={paper} strokeWidth={12} />
        <Lamp x={112} y={1080} s={0.86} frame={f} /><Lamp x={968} y={1080} s={0.86} frame={f + 40} />
        <Big x={540} y={1000 + breath} s={1.06} hair={paper} beard robe={paper} look={[0, 1.1 - 1.2 * up]} open={0.5 + 0.36 * up - (f > 54 && f < 58 ? 0.9 : 0)} brow={-0.15 - 0.2 * ramp(f, 40, 50)} mouth={smile ? "smile" : "calm"} />
        {[[90, 1650, 0.92, 5], [990, 1650, 0.92, -5], [310, 1690, 1.02, 3], [770, 1690, 1.02, -3], [540, 1730, 1.14, 0]].map(([x, y, s, t], i) => <Back key={i} x={x} y={y - 46 * lean + 5 * Math.sin(f / 8 + i * 1.7)} s={s} tilt={t * lean} c={i % 2 ? red : ink} />)}
      </g>
    );
  },
  // The old man on one side, the five he raised on the other. His arrows push them all back.
  (p) => {
    const f = p.frame, SHOT = 160, away = ease(f, SHOT + 8, SHOT + 22), pull = f < SHOT ? ease(f, 20, 56) : 0;
    return (
      <>
        <rect x={0} y={500} width={1080} height={1500} fill={paper} /><Cuts x={330} y={880} from={250} c={ink} n={36} w={9} turn={f * 0.1} /><circle cx={330} cy={880} r={205} fill={red} stroke={ink} strokeWidth={13} />
        <Ground y={1540} />
        <Duryodhana x={118} y={1520} s={0.86} head={{ look: 1, mouth: "smile" }} />
        {[4, 3, 2, 1, 0].map((i) => { const t = pop(f, 62 + 7 * i); return t <= 0 ? null : <g key={i} transform={`translate(${70 * away} 0)`}><Pandava i={i} flip x={[690, 800, 905, 985, 740][i]} y={[1580, 1520, 1590, 1510, 1470][i] + 640 * (1 - t)} s={0.8} lean={-15 * away * (1 - i * 0.12)} head={{ look: 0.9, brow: away > 0.3 ? -1 : 0.5, mouth: away > 0.3 ? "open" : "calm" }} hands={away > 0.3 ? [[-120, -400], [130, -420]] : [[-96, -238], [100, -330]]} /></g>; })}
        <Bhishma x={330} y={1610} s={1.18} head={{ look: 1, brow: 0.55 }} hands={[[-20 - 74 * pull, -392], [160, -392]]} kinds={["fist", "fist"]} hold={[null, <Bow key="b" s={0.98} pull={1.15 * pull} arrow={f < SHOT} />]} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => <Fly key={i} from={[560, 1130]} to={[700 + 58 * i, 1330 + 40 * (i % 3)]} t={ramp(f, SHOT + 2 * i, SHOT + 16 + 2 * i)} s={0.8} />)}
      </>
    );
  },
  // Night: their armour on the ground, and the five bowing in his tent.
  (p) => {
    const f = p.frame, bow = ease(f, 66, 90), open = ease(f, 106, 118), talk = Math.abs(Math.sin(f / 2.8));
    return (
      <>
        <rect x={0} y={500} width={1080} height={1500} fill={NIGHT} /><circle cx={150} cy={720} r={74} fill={paper} />
        <path d="M250 1560 L330 880 L700 610 L1070 880 L1150 1560 Z" fill={REDLINES} stroke={paper} strokeWidth={24} strokeLinejoin="round" /><path d="M250 1560 L330 880 L700 610 L1070 880 L1150 1560" fill="none" stroke={ink} strokeWidth={13} strokeLinejoin="round" />
        <path d="M400 1560 C440 1200 520 960 700 860 C880 960 960 1200 1000 1560 Z" fill={ink} stroke={paper} strokeWidth={10} /><path d="M270 884 q43 60 86 0 q43 60 86 0 q43 60 86 0 q43 60 86 0 q43 60 86 0 q43 60 86 0 q43 60 86 0 q43 60 86 0 q43 60 86 0" fill={paper} stroke={ink} strokeWidth={10} /><Ground y={1540} />
        <Lamp x={930} y={1120} s={0.8} frame={f} />
        <Bhishma x={735} y={1580} s={1.12} flip sit head={{ look: 0.9, down: 0.6, brow: -0.3, mouth: open > 0.5 && f < 160 ? "open" : "calm", talk }} hands={open > 0 ? [[mix(-60, -136, open), mix(-252, -300, open)], [mix(60, 140, open), mix(-252, -310, open)]] : [[-60, -252], [60, -252]]} />
        <Sheet transform="translate(96 1600)"><circle r={84} fill={DOTS} /><circle r={30} fill={red} /></Sheet><Sheet transform="translate(196 1640) rotate(-24)"><path d="M-70 40 C-80 -60 80 -60 70 40 Z" fill={paper} /><path d="M0 -40 V-84" stroke={red} strokeWidth={20} strokeLinecap="round" /></Sheet>
        {[0, 1, 2].map((i) => { const come = ease(f, 14 + 9 * i, 62 + 6 * i); return <Pandava key={i} i={i} x={mix(-180, [395, 250, 120][i], come)} y={[1650, 1600, 1560][i]} s={0.84} walk={come < 1 ? f / 3.6 : 0} lean={24 * bow} {...(bow > 0.1 ? PRAY : {})} head={{ look: 0.9, down: bow }} />; })}
      </>
    );
  },
  // Two faces across a cut line: the question, then the answer.
  (p) => {
    const f = p.frame, turn = ease(f, 84, 98), d = mix(740, 340, turn), dare = ease(f, 186, 198), talk = Math.abs(Math.sin(f / 2.8));
    return (
      <>
        <clipPath id="ask"><path d={`M0 400 H${d + 40} L${d - 40} 1960 H0 Z`} /></clipPath><clipPath id="answer"><path d={`M${d + 40} 400 H1080 V1960 H${d - 40} Z`} /></clipPath>
        <g clipPath="url(#ask)"><Dark r={0} /><Big x={d / 2 + 6} y={1090} s={0.94} crown tache robe={DOTS} look={[0.9, 0]} brow={-0.9} mouth={f < 84 ? "open" : "sad"} talk={talk} /></g>
        <g clipPath="url(#answer)"><Blood x={(d + 1080) / 2} y={1080} from={330 + 60 * dare} frame={f} /><Big x={(d + 1100) / 2} y={1060 - 20 * dare} s={0.96 + 0.1 * dare} hair={paper} beard robe={LINES} look={[-0.9 + 0.9 * dare, 0]} open={1 - 0.86 * dare} brow={-0.1} mouth={f > 92 && f < 214 && (f < 160 || f > 188) ? "open" : "calm"} talk={talk} /></g>
        <path d={`M${d + 40} 400 L${d - 40} 1960`} stroke={ink} strokeWidth={34} /><path d={`M${d + 40} 400 L${d - 40} 1960`} stroke={paper} strokeWidth={10} />
      </>
    );
  },
  // The one he will not fight: born a girl. Then the plan: that one in front, Arjuna behind.
  (p) => {
    const f = p.frame, girl = pop(f, 68) * (1 - ease(f, 116, 124)), front = ease(f, 121, 136), arj = pop(f, 165), pull = ease(f, 180, 204);
    return (
      <>
        <Day x={540} y={900} r={250} frame={f} /><Ground y={1560} />
        {arj > 0 ? <Pandava i={2} x={290} y={1580 + 500 * (1 - arj)} s={1.24} hands={[[-30 - 66 * pull, -392], [150, -392]]} kinds={["fist", "fist"]} hold={[null, <Bow key="b" pull={1.1 * pull} arrow />]} head={{ look: 1, brow: 0.6 }} /> : null}
        <Figure x={mix(540, 640, front)} y={mix(1620, 1690, front)} s={mix(1.36, 1.56, front)} walk={front > 0 && front < 1 ? f / 3 : 0} skin={paper} robe={REDDOTS} coat={ink} sash={paper} head={{ top: "band", look: front > 0.5 ? 1 : 0, brow: 0.4 }} hands={[[-90, -250], [104, -330]]} kinds={["open", "fist"]} hold={[null, <Bow key="b" s={0.9} />]} />
        <Medal id="girl" x={790} y={840} r={185} t={girl} c={red}><Lady x={0} y={330} s={0.92} robe={paper} head={{ cloth: ink, mouth: "smile", brow: 0, look: -0.4 }} /></Medal>
      </>
    );
  },
  // One face, two lives. Then the day she was carried off, and her oath.
  (p) => {
    const f = p.frame, both = ease(f, 26, 44);
    if (f < 84) return (
      <>
        <Blood x={540} y={1060} frame={f} /><Big x={540} y={1070} s={1.16} crown robe={DOTS} look={[0, 0]} brow={0.5} />
        <clipPath id="half"><rect x={540 - 560 * both} y={400} width={560 * both} height={1600} /></clipPath><g clipPath="url(#half)"><rect y={400} width={540} height={1600} fill={ink} /><Cuts x={540} y={1060} from={380} turn={f * 0.12} /><Big x={540} y={1070} s={1.16} veil={red} robe={REDDOTS} look={[0, 0]} brow={0.5} /></g>
        <path d={`M540 540 V${540 + 1400 * both}`} stroke={paper} strokeWidth={16} />
      </>
    );
    if (f < 151) { const go = mix(120, 600, ramp(f, 80, 152)); return (
      <><Day x={760} y={860} r={170} frame={f} /><Ground y={1560} c={LINES} /><Chariot x={go} y={1610} s={1.12} roll={f / 9}><Lady x={-60} y={-110} s={0.74} lean={-9} head={{ mouth: "open", brow: -1, look: -0.8 }} hands={[[-150, -390], [130, -420]]} /><Bhishma x={62} y={-110} s={0.86} head={{ hair: ink, look: 1, brow: 0.3 }} hands={[[-96, -300], [150, -330]]} kinds={["fist", "fist"]} /></Chariot><Horse x={go + 560} y={1620} s={1.2} run={f / 3.2} /></>
    ); }
    return <><Dark plain r={0} /><Flames y={1660} h={620} frame={f} /><Big x={540} y={1010} s={1.06 + 0.06 * ease(f, 151, 180)} veil={red} look={[0, 0]} brow={1} mouth="open" talk={Math.abs(Math.sin(f / 2.6))} /><Flames y={1720} h={400} frame={f + 30} n={7} /></>;
  },
  // Arjuna cannot do it: he remembers the lap he used to climb into.
  (p) => {
    const f = p.frame, back = pop(f, 80) * (1 - ease(f, 188, 197)), near = ease(f, 190, 204), climb = ease(f, 92, 122), hug = ease(f, 150, 162);
    return (
      <>
        <Dark r={0} /><Big x={mix(mix(540, 380, Math.min(1, back)), 540, near)} y={mix(mix(1060, 1300, Math.min(1, back)), 1070, near)} s={mix(mix(1.12, 0.92, Math.min(1, back)), 1.2, near)} crown robe={REDDOTS} look={near > 0.5 ? [0, 0] : [back > 0.5 ? 0.6 : 0, back > 0.5 ? -0.6 : 1]} brow={-1} mouth={f > 196 || (f > 86 && f < 186) ? "open" : "sad"} talk={Math.abs(Math.sin(f / 2.8))} tears={ramp(f, 14, 50)} />
        <Medal id="lap" x={690} y={890} r={285} t={back} c={red}><Cuts x={0} y={0} from={230} n={26} /><Bhishma x={-20} y={318} s={0.98} sit head={{ hair: ink, mouth: "smile", look: 0.5, down: 0.7 }} hands={hug > 0.3 ? [[-40, -330], [96, -330]] : [[-100, -270], [110, -270]]} /><Pandava i={2} x={mix(190, 62, climb)} y={mix(330, 190, climb)} s={0.52} flip lean={8 - 14 * climb} head={{ top: "band", mouth: "smile", look: 0.7, down: -0.6 }} hands={[[-70, -330], [120, -420]]} /></Medal>
      </>
    );
  },
  // The battle: one in front, the old man lowers his bow, and Arjuna's arrows land.
  (p) => {
    const f = p.frame, come = ease(f, 8, 60), low = ease(f, 92, 112), SHOTS = [152, 158, 164, 170, 176, 182, 188, 194], sway = f > 156 ? 5 * Math.sin(f / 2) * Math.exp(-(f % 6) / 4) : 0;
    const spots: [number, number, number][] = [[20, -350, -8], [-30, -300, 10], [40, -290, -18], [0, -240, 4], [-20, -180, -10], [34, -200, 14], [-44, -360, -24], [10, -130, 8]];
    return (
      <>
        <Blood x={290} y={920} from={300} frame={f} c={ink} /><Ground y={1560} />
        <g transform={`translate(${mix(340, 0, come)} 0)`}><Pandava i={2} x={945} y={1540} s={0.98} flip hands={f > 140 ? [[-80 + 60 * Math.abs(Math.sin(f / 3)), -392], [150, -392]] : [[-90, -250], [150, -392]]} kinds={["fist", "fist"]} hold={[null, <Bow key="b" pull={f > 140 ? 0.9 * Math.abs(Math.cos(f / 3)) : 0} arrow={f > 140} />]} head={{ look: 1, brow: -0.8, mouth: "sad" }} />
          <Figure x={720} y={1630} s={1.1} flip walk={come < 1 ? f / 3.4 : 0} skin={paper} robe={REDDOTS} coat={ink} sash={paper} head={{ top: "band", look: 1, brow: 0.7 }} hands={[[-90, -250], [120, -350]]} kinds={["open", "fist"]} hold={[null, <Bow key="b" s={0.9} />]} /></g>
        <g transform={`translate(270 1620) rotate(${sway - 5 * ramp(f, 170, 215)}) scale(1.2)`}><Bhishma x={0} y={0} head={{ look: 1, brow: -0.1 - 0.4 * low, eyes: 1 - 0.5 * ramp(f, 190, 215), mouth: "calm" }} hands={[[mix(-90, -84, low), mix(-392, -236, low)], [mix(150, 110, low), mix(-392, -240, low)]]} kinds={["fist", "fist"]} hold={[null, <Bow key="b" s={0.95} turn={70 * low} pull={0.8 * (1 - low)} arrow={low < 0.1} />]} />
          {SHOTS.map((at, i) => f > at ? <Stuck key={i} x={spots[i][0]} y={spots[i][1]} a={spots[i][2]} s={0.72} /> : null)}</g>
        {SHOTS.map((at, i) => <Fly key={i} from={[840, 1160]} to={[330 + spots[i][0], 1620 + 1.2 * spots[i][1]]} t={ramp(f, at - 9, at + 1)} s={0.8} arc={60} />)}
      </>
    );
  },
  // He lies on the arrows. The sun sinks, and he tells it to wait.
  (p) => {
    const f = p.frame, fall = ease(f, 0, 14), stop = ease(f, 74, 90), sun = mix(820, 1010, ramp(f, 0, 80));
    return (
      <>
        <Day x={760} y={sun} r={210} frame={stop > 0 ? 80 : f} /><Ground y={1600} />
        {Array.from({ length: 13 }, (_, i) => { const x = 150 + i * 64, h = 210 + 40 * Math.sin(i * 2.1); return <Sheet key={i}><path d={`M${x} 1660 L${x + 8} ${1660 - h - 60}`} stroke={ink} strokeWidth={6} /><path d={`M${x - 16} 1650 l16 -34 l16 34 v24 h-32 Z`} fill={red} /></Sheet>; })}
        <g transform={`translate(0 ${-420 * (1 - fall)})`}><Lying x={880} y={1410} s={1.24} flip><Bhishma x={0} y={0} head={{ eyes: f > 66 ? 1 : 0.1, look: 0.4, down: -0.6 }} hands={[[-96, -238], [mix(96, 250, stop), mix(-238, -330, stop)]]} /></Lying></g>
        {[250, 340, 430, 520, 610, 700].map((x, i) => <Sheet key={x}><path d={`M${x} ${1380 - fall * 0} L${x + 12 - 5 * i} ${1262 - 14 * (i % 3)}`} stroke={ink} strokeWidth={5} opacity={fall} /><path d={`M${x + 12 - 5 * i} ${1244 - 14 * (i % 3)} l14 30 h-28 Z`} fill={paper} opacity={fall} /></Sheet>)}
      </>
    );
  },
  // His face between the two sides.
  (p) => {
    const f = p.frame, side = Math.sin(f / 13), a = pop(f, 4), b = pop(f, 48);
    return (
      <>
        <rect y={480} width={540} height={1500} fill={paper} /><Cuts x={540} y={1040} from={400} c={ink} w={9} turn={f * 0.1} /><rect x={540} y={480} width={540} height={1500} fill={red} /><clipPath id="right"><rect x={540} y={400} width={540} height={1600} /></clipPath><g clipPath="url(#right)"><Cuts x={540} y={1040} from={400} c={ink} turn={f * 0.1} /></g>
        <Big x={540} y={1020} s={1.1} hair={paper} beard robe={LINES} look={[side, 0]} brow={-0.45} tilt={2.5 * side} />
        {a > 0 ? <Pandava i={0} x={190} y={1810 + 300 * (1 - a)} s={0.86} head={{ look: 0.9, mouth: "sad", brow: -0.7 }} {...PRAY} /> : null}{b > 0 ? <Duryodhana x={890} y={1810 + 300 * (1 - b)} s={0.86} flip head={{ look: 0.9, mouth: "open", brow: 1 }} hands={[[-96, -238], [130, -420]]} kinds={["fist", "point"]} /> : null}
      </>
    );
  },
  // Next: the hermit, and the ground opening under him.
  (p) => {
    const f = p.frame, fall = ease(f, 112, 150), fire = ease(f, 104, 130);
    return (
      <>
        <Dark x={220} y={760} r={90} c={red} /><Trunk x={120} y={1600} /><Trunk x={970} y={1600} w={150} /><Leaves x={960} y={760} s={1.15} /><Leaves x={90} y={880} />
        <path d="M-40 1580 H300 L360 1960 H-40 Z M1140 1580 H780 L720 1960 H1140 Z" fill={SOIL} stroke={paper} strokeWidth={10} />
        {fire < 1 ? <path d="M290 1580 H790 L740 1960 H340 Z" fill={SOIL} stroke={paper} strokeWidth={10} opacity={1 - fire} /> : null}
        <g transform={`rotate(${-16 * fall} 540 1400)`}><Hermit x={540} y={1610 + 130 * fall} s={1.25} head={{ look: 0, mouth: f > 40 ? "open" : "calm", talk: Math.abs(Math.sin(f / 2.8)), brow: fall > 0.2 ? -1 : 0 }} hands={fall > 0.1 ? [[-130, -430], [130, -430]] : [[-60, -300], [100, -440]]} kinds={["open", fall > 0.1 ? "open" : "point"]} /></g>
        {fire > 0 ? <Flames y={1990 - 180 * fire} h={420 * fire} frame={f} n={5} from={300} to={780} /> : null}
      </>
    );
  },
];
