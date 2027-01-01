// Episode 7 with SB's own character pictures: cut-outs that move over painted scenery. It replaced the first art, which is still in yudhishthira-dog.tsx.
import { interpolate, random } from "remotion";
import { Bank, Beams, Boss, Cam, Car, Cloud, Defs, FEET, Field, Fig, Flakes, Grain, INK, Lying, Palace, Range, Spire, step, Svg, type Who } from "./painted-parts";
import { held, type P, ramp } from "./parts";

// One leaf of heaven's gate; it hangs on the outside and meets the other in the middle.
const Leaf: React.FC<{ k: 1 | -1; shut: number; jolt: number }> = ({ k, shut, jolt }) => (
  <g transform={`translate(${540 + k * 450 * (1 - shut) + jolt} 0) scale(${k} 1)`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <path d="M0 600 H640 V1980 H0 Z" fill="url(#p-door)" /><path d="M0 600 H34 V1980 H0 Z" fill="url(#p-gold)" />
    {[700, 1060, 1420].map((y) => <g key={y}><path d={`M74 ${y} H500 V${y + 320} H74 Z`} fill="#9a5f1c" /><path d={`M100 ${y + 26} H474 V${y + 294} H100 Z`} fill="url(#p-door)" strokeWidth={3} /><Boss x={287} y={y + 160} r={92} />{[[134, 60], [440, 60], [134, 260], [440, 260]].map(([x, d]) => <circle key={`${x}${d}`} cx={x} cy={y + d} r={13} fill="#ffe08c" strokeWidth={3} />)}</g>)}
    <g fill="none"><circle cx={66} cy={1190} r={46} strokeWidth={28} /><circle cx={66} cy={1190} r={46} stroke="#ffd87a" strokeWidth={16} /></g>
  </g>
);

// Everyone, first to last, with how tall each is beside the eldest
const LINE: [Who, number][] = [["yudhishthira", 1], ["bhima", 1.07], ["arjuna", 1.01], ["nakula", 0.98], ["sahadeva", 0.97], ["draupadi", 0.92]];
const FALLEN: [Who, number][] = LINE.slice(1).reverse() as [Who, number][]; // in the order they fall

// Frame numbers follow the narration.
export const yudhishthiraDogPainted: ((p: P) => React.ReactNode)[] = [
  // Heaven's gate closes behind the two of them
  ({ frame: f }) => {
    const shut = interpolate(f, [0, 52, 63, 67, 71], [0.06, 0.2, 1, 0.965, 1], held), sad = f >= 63, jolt = f > 62 && f < 76 ? Math.sin(f * 2.6) * 9 * (1 - (f - 62) / 14) : 0;
    return <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dawn)" /><Beams x={540} y={980} frame={f} o={0.8} /><Palace x={540} y={1080} s={0.82} frame={f} />
      <Leaf k={-1} shut={shut} jolt={jolt} /><Leaf k={1} shut={shut} jolt={jolt} />
      <path d="M-60 -60 H1140 V640 H-60 Z" fill="#2a1a24" /><path d="M-60 626 H1140 V678 H-60 Z" fill="url(#p-gold)" stroke={INK} strokeWidth={6} />{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={45 + i * 90} cy={652} r={11} fill="#fff0b8" stroke={INK} strokeWidth={3} />)}
      <rect x={-60} y={640} width={1200} height={1400} fill="#1c1430" opacity={0.42 * ramp(f, 58, 68)} /></Svg>
      <Fig who="yudhishthira" pose={sad ? "face3" : "face1"} x={365 + jolt * 0.4} y={1610} h={sad ? 850 : 864} tilt={sad ? 2 : 1.2 * Math.sin(f / 16)} />
      <Fig who="dog" pose={sad ? "face3" : "face4"} x={795 + jolt * 0.4} y={1640 + (sad ? 14 * ramp(f, 63, 74) : 6 * Math.sin(f / 5))} h={sad ? 640 : 680} tilt={sad ? 0 : 2 * Math.sin(f / 9)} /><Bank y={1500} frame={f} fill={sad ? "#2b2140" : "#e8c78c"} edge={sad ? "#7d6a86" : "#fff6de"} /><Grain /></>;
  },
  // They leave the city in single file, and a dog comes after them
  ({ frame: f }) => {
    const cx = interpolate(f, [0, 20, 78, 130, 176, 217], [1960, 1900, 1010, 880, 560, 560], held), move = f * 3 + cx * 0.35;
    return <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dusk)" /><circle cx={760} cy={900} r={420} fill="url(#p-glow)" /><circle cx={760} cy={900} r={120} fill="url(#p-sun)" />
      <g transform={`translate(${330 - (cx - 560) * 0.28} 1200) scale(.62)`} opacity={0.95} filter="url(#p-paint)"><g stroke={INK} strokeWidth={5} strokeLinejoin="round" fill="#6d4258">{[[-420, 260], [-300, 380], [-170, 300], [-40, 470], [110, 330], [240, 410], [370, 250]].map(([x, h], i) => <g key={i}><path d={`M${x - 62} 40 V${-h} H${x + 62} V40 Z`} /><Spire x={x} y={-h} w={62} fill="#8d5560" />{[0.25, 0.6].map((k) => <path key={k} d={`M${x - 14} ${-h * k} v-30 a14 14 0 0 1 28 0 v30 Z`} fill="#ffd47e" strokeWidth={3} />)}</g>)}</g></g>
      <Field fill="p-earth" move={move} /></Svg>
      <Cam s={1} cx={cx}>
        {LINE.map(([w, k], i) => { const s = step(f, i); return <Fig key={w} who={w} pose="side" flip={w === "yudhishthira"} x={2060 - i * 290} y={FEET + s.dy + (i % 2) * 14} h={790 * k} tilt={s.tilt} shadow />; })}
        <Fig who="dog" pose="side" x={interpolate(f, [158, 200], [-120, 330], held)} y={FEET + 26 - Math.abs(Math.sin(f / 3.4)) * 14} h={400} tilt={Math.sin(f / 3.4) * 1.6} shadow />
      </Cam><Grain /></>;
  },
  // One by one they fall in the snow, and two walk on
  ({ frame: f }) => {
    const FALL = [94, 126, 158, 183, 210], X = (i: number) => 700 + i * 280, zoom = interpolate(f, [0, 66, 92, 226, 262, 325], [0.47, 0.5, 0.92, 0.92, 0.9, 0.5], held);
    const cx = interpolate(f, [0, 66, 92, 116, 130, 148, 162, 176, 188, 202, 214, 226, 250], [1330, 1330, X(0) + 60, X(0) + 60, X(1) + 60, X(1) + 60, X(2) + 60, X(2) + 60, X(3) + 60, X(3) + 60, X(4) + 60, X(4) + 60, X(5) - 160], held), move = f * 3.2 + cx * 0.3;
    return <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-cold)" /><circle cx={820} cy={520} r={420} fill="url(#p-glow)" opacity={0.7} /><circle cx={820} cy={520} r={86} fill="url(#p-sun)" /><Range move={move * 0.35} top={470} /><Field fill="p-snow" move={move} /></Svg>
      <Cam s={zoom} cx={cx}>
        {FALLEN.map(([w, k], i) => { const d = ramp(f, FALL[i], FALL[i] + 15), s = d ? { dy: 0, tilt: 0 } : step(f, i); return <Fig key={w} who={w} pose="side" x={X(i) - 3.2 * Math.max(0, f - FALL[i])} y={FEET + s.dy + 20 * d} h={790 * k} tilt={s.tilt - 84 * d * d} o={1 - ramp(f, FALL[i] + 17, FALL[i] + 34)} shadow={!d} />; })}
        {FALLEN.map((_, i) => { const t = ramp(f, FALL[i] + 11, FALL[i] + 34); return t > 0 && t < 1 ? <Svg key={i}>{Array.from({ length: 16 }, (_, j) => <circle key={j} cx={X(i) - 380 + (j - 8) * 52 * (0.8 + 0.5 * t)} cy={FEET - 20 - 170 * Math.sin(Math.PI * t) * random(`p${j}`)} r={26 + 46 * random(`q${j}`)} fill="#fff" opacity={0.85 * (1 - t)} />)}</Svg> : null; })}
        <Fig who="yudhishthira" pose="side" flip x={X(5)} y={FEET + step(f, 2).dy} h={790} tilt={step(f, 2).tilt} shadow />
        <Fig who="dog" pose="side" x={interpolate(f, [0, 90, 226, 256], [330, 330, 1420, 1690], held)} y={FEET + 26 - Math.abs(Math.sin(f / 3.4)) * 13} h={400} tilt={Math.sin(f / 3.4) * 1.6} shadow />
      </Cam><Flakes frame={f} /><Grain /></>;
  },
  // Indra comes down in his chariot
  ({ frame: f }) => {
    const t = 1 - (1 - ramp(f, 4, 104)) ** 3;
    return <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-cold)" /><Range top={560} /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dawn)" opacity={0.55 * t} /><Beams x={600} y={interpolate(t, [0, 1], [100, 640])} frame={f} o={0.55 * t} /><Field fill="p-snow" /></Svg>
      <Car x={interpolate(t, [0, 1], [900, 660])} y={interpolate(t, [0, 1], [330, 1120])} s={interpolate(t, [0, 1], [0.3, 0.8])} frame={f}><Fig who="indra" pose="front" x={0} y={-60} h={600} /></Car>
      <Fig who="yudhishthira" pose="back" x={220} y={1390} h={840} tilt={-1.2 * ramp(f, 20, 60)} tone={`brightness(${0.82 + 0.1 * t})`} shadow /><Fig who="dog" pose="back" x={500} y={1420} h={430} tilt={1.4 * Math.sin(f / 7)} tone={`brightness(${0.82 + 0.1 * t})`} shadow /><Flakes frame={f} n={50} /><Grain /></>;
  },
  // This dog is devoted to me
  ({ frame: f }) => {
    const glad = f > 98;
    return <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dusk)" /><Range warm top={560} /><circle cx={700} cy={1000} r={620} fill="url(#p-glow)" opacity={0.35 + 0.5 * ramp(f, 6, 40)} /><Field fill="p-snow" /></Svg>
      <Fig who="yudhishthira" pose="turn" flip x={330} y={1660} h={1240} tilt={0.8 * Math.sin(f / 22)} />
      <Fig who="dog" pose="turn" flip x={770} y={1430 + 5 * Math.sin(f / 5)} h={650} tilt={glad ? 1.5 * Math.sin(f / 3) : 0.8 * Math.sin(f / 9)} shadow /><Flakes frame={f} n={40} /><Grain /></>;
  },
  // Indra refuses; the brothers in the snow; the dog
  ({ frame: f }) => f < 124 ? (
    <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dawn)" /><Beams x={560} y={820} frame={f} o={0.7} />{[[150, 1240, 1.6], [930, 1200, 1.7]].map(([x, y, s], i) => <Cloud key={i} x={x + 14 * Math.sin(f / 24 + i)} y={y} s={s} />)}</Svg>
      <Fig who="indra" pose={f < 46 ? "face4" : "face1"} x={540} y={1560} h={interpolate(f, [0, 124], [1090, 1150], held)} tilt={f < 46 ? 1.6 * Math.sin(f / 5) * (1 - ramp(f, 20, 40)) : 0} /><Bank y={1390} frame={f} fill="#5b3a4a" edge="#ffe9bd" /><Grain /></>
  ) : f < 183 ? (
    <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-cold)" /><Range move={(f - 124) * 1.2} top={330} /><g transform="translate(0 -230)"><Field fill="p-snow" move={(f - 124) * 1.5} /></g><rect x={-60} y={1700} width={1200} height={300} fill="#1c2650" /></Svg>
      {([["draupadi", 470, 1030, 330], ["sahadeva", 1010, 1050, 350], ["nakula", 400, 1130, 400], ["arjuna", 1050, 1160, 450], ["bhima", 730, 1275, 600]] as [Who, number, number, number][]).map(([w, x, y, h]) => { const at = x - (f - 124) * 0.4 * (h / 400); return <div key={w}><Lying who={w} x={at} y={y} h={h} /><Svg><path d={`M${at - h * 1.08} ${y + h * 0.17} C${at - h * 0.9} ${y - h * 0.02} ${at - h * 0.62} ${y + h * 0.1} ${at - h * 0.45} ${y + h * 0.02} C${at - h * 0.2} ${y - h * 0.08} ${at + h * 0.02} ${y - h * 0.02} ${at + h * 0.16} ${y + h * 0.17} Z`} fill="#cdd5e8" filter="url(#p-soft)" /></Svg></div>; })}
      <Flakes frame={f} n={120} /><Grain /></>
  ) : (
    <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dusk)" /><Range warm top={620} /><circle cx={540} cy={1000} r={640} fill="url(#p-glow)" opacity={0.7} /></Svg>
      <Fig who="dog" pose="face1" x={540} y={1620} h={interpolate(f, [183, 222], [960, 1010], held)} tilt={-3 * ramp(f, 188, 200)} /><Bank y={1430} frame={f} /><Flakes frame={f} n={40} /><Grain /></>
  ),
  // They were dead. While they lived I never left them. I will not leave this dog
  ({ frame: f }) => f < 112 ? (
    <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-cold)" /><Range move={f * 0.5} top={520} /></Svg>
      <Fig who="yudhishthira" pose="face3" x={540} y={1640} h={interpolate(f, [0, 112], [960, 1040], held)} tilt={-1.5 * ramp(f, 56, 76)} /><Bank y={1440} frame={f} /><Flakes frame={f} n={110} /><Grain /></>
  ) : f < 175 ? (
    <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dusk)" /><circle cx={540} cy={860} r={700} fill="url(#p-glow)" opacity={0.9} /><circle cx={540} cy={820} r={170} fill="url(#p-sun)" /><Field fill="p-earth" /></Svg>
      <Cam s={interpolate(f, [112, 175], [1, 1.07], held)} cx={540}>{([["arjuna", 270, 710, -34], ["bhima", 800, 760, -34], ["nakula", 110, 650, 0], ["sahadeva", 975, 645, 0], ["draupadi", 400, 640, 18], ["yudhishthira", 590, 740, 26]] as [Who, number, number, number][]).map(([w, x, h, dy], i) => <Fig key={w} who={w} pose="front" x={x} y={FEET - 10 + dy} h={h} tilt={0.7 * Math.sin(f / 12 + i)} shadow />)}</Cam><Grain /></>
  ) : (
    <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dusk)" /><Range warm top={560} /><Palace x={820} y={760} s={0.42} frame={f} /><Field fill="p-snow" /></Svg>
      <Fig who="yudhishthira" pose="front" x={390} y={1430} h={interpolate(f, [175, 285], [960, 1010], held)} shadow /><Fig who="dog" pose="front" x={760} y={1440} h={interpolate(f, [175, 285], [560, 590], held)} tilt={1.2 * Math.sin(f / 6)} shadow /><Flakes frame={f} n={40} /><Grain /></>
  ),
  // The dog is Dharma
  ({ frame: f }) => {
    const white = ramp(f, 30, 56), t = ramp(f, 52, 78);
    return f < 172 ? (
      <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dusk)" /><Range warm top={560} /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dawn)" opacity={0.75 * white} /><Beams x={620} y={880} frame={f} o={0.9 * white} /><Field fill="p-snow" /><circle cx={620} cy={940} r={420 + 260 * white} fill="url(#p-glow)" opacity={0.25 + 0.75 * white} /></Svg>
        <Fig who="dog" pose="front" x={620} y={1400} h={620 + 60 * white} o={1 - ramp(f, 54, 64)} tone={`brightness(${1 + 1.3 * white}) drop-shadow(0 0 ${40 * white}px #fff2b0)`} />
        <Fig who="dharma" pose="front" x={640} y={1390} h={700 + 260 * t} o={ramp(f, 52, 66)} tone={`brightness(${2.2 - 1.2 * ramp(f, 58, 90)}) drop-shadow(0 0 34px #fff2b0)`} />
        <Fig who="yudhishthira" pose="side" flip x={interpolate(f, [100, 134], [-240, 170], held)} y={1420} h={880} shadow /><Grain /></>
    ) : (
      <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dawn)" /><Beams x={540} y={860} frame={f} o={0.9} /><circle cx={540} cy={900} r={620} fill="url(#p-glow)" /></Svg><Fig who="dharma" pose="face1" x={540} y={1600} h={interpolate(f, [172, 247], [960, 1020], held)} /><Bank y={1370} frame={f} fill="#5b3a4a" edge="#ffe9bd" /><Grain /></>
    );
  },
  // The question
  ({ frame: f }) => <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dawn)" /><Beams x={540} y={760} frame={f} o={0.5} /><Palace x={540} y={850} s={0.7} frame={f} /><Range warm top={1010} /><Field fill="p-snow" /></Svg>
    <Fig who="yudhishthira" pose="back" x={410} y={1300} h={560} shadow tone="brightness(.9)" /><Fig who="dog" pose="back" x={640} y={1310} h={290} tilt={1.5 * Math.sin(f / 5)} shadow tone="brightness(.9)" /><Flakes frame={f} n={30} /><Grain /></>,
  // Teaser: Rama before the throne; its light goes out, and he walks into the forest
  ({ frame: f }) => {
    const off = ramp(f, 60, 96), wood = ramp(f, 100, 116), walk = ramp(f, 104, 190);
    return <><Svg><Defs /><rect x={-60} y={-60} width={1200} height={2040} fill="url(#p-dawn)" /><Beams x={540} y={760} frame={f} o={0.6 * (1 - off)} />
      <g stroke={INK} strokeWidth={6} strokeLinejoin="round">{[-1, 1].map((k) => <g key={k}><path d={`M${540 + k * 420 - 46} 1200 V420 H${540 + k * 420 + 46} V1200 Z`} fill="url(#p-tower)" /><path d={`M${540 + k * 420 - 70} 430 H${540 + k * 420 + 70} V372 H${540 + k * 420 - 70} Z M${540 + k * 420 - 70} 1200 H${540 + k * 420 + 70} V1130 H${540 + k * 420 - 70} Z`} fill="url(#p-gold)" /></g>)}
        <path d="M-60 1190 H1140 V1980 H-60 Z" fill="#7a3440" />
        <g transform="translate(700 0)"><path d="M-260 1240 L-210 1160 H210 L260 1240 Z" fill="url(#p-gold)" /><path d="M-190 1090 V680 C-190 540 -60 540 0 440 C60 540 190 540 190 680 V1090 Z" fill="url(#p-gold)" /><path d="M-142 1060 V700 C-142 590 -46 590 0 512 C46 590 142 590 142 700 V1060 Z" fill="#a83232" /><Boss x={0} y={670} r={54} /><path d="M-236 950 H-172 V1168 H-236 Z M172 950 H236 V1168 H172 Z M-216 1036 H216 V1110 H-216 Z" fill="url(#p-gold)" /><path d="M-168 1000 C-110 970 110 970 168 1000 V1042 H-168 Z" fill="#c9484a" /></g></g>
      <rect x={-60} y={-60} width={1200} height={2040} fill="#101a34" opacity={0.74 * off} /></Svg>
      <Fig who="rama" pose="front" x={340 - 40 * off} y={1262} h={830} tilt={0.5 * Math.sin(f / 20)} shadow />
      <Svg o={wood}><rect x={-60} y={-60} width={1200} height={2040} fill="#17363a" /><circle cx={540} cy={760} r={560} fill="url(#p-glow)" opacity={0.55} />
        {[[430, 90, 0.5], [668, 96, 0.5], [300, 120, 0.7], [800, 126, 0.7]].map(([x, w, z], i) => <g key={i} stroke={INK} strokeWidth={4}><path d={`M${x - w * 0.42} -60 C${x - w * 0.3} 500 ${x - w * 0.36} 860 ${x - w * 0.62} ${1120 + 60 * z} H${x + w * 0.62} C${x + w * 0.36} 860 ${x + w * 0.3} 500 ${x + w * 0.42} -60 Z`} fill={z > 0.6 ? "#27504c" : "#3b6b62"} /></g>)}
        <path d="M-60 1150 C240 1120 420 1160 560 1140 C760 1118 920 1160 1140 1136 V1980 H-60 Z" fill="#1c3a34" stroke={INK} strokeWidth={5} /><path d="M470 1146 C520 1200 430 1260 330 1420 H820 C740 1270 640 1210 612 1144 Z" fill="#c49a62" stroke={INK} strokeWidth={4} opacity={0.75} /></Svg>
      <Fig who="rama" pose="back" x={545 + 6 * Math.sin(f / 9)} y={1270 - 70 * walk - Math.abs(Math.sin(f / 5)) * 8} h={740 - 170 * walk} tilt={Math.sin(f / 5) * 1.1} o={wood} shadow />
      <Svg o={wood}>{[[70, 200, -1], [1010, 210, 1]].map(([x, w, d], i) => <g key={i} transform={`translate(${d * 260 * (1 - ramp(f, 100, 140))} 0)`} stroke={INK} strokeWidth={5} strokeLinejoin="round"><path d={`M${x - w * 0.5} -60 C${x - w * 0.36} 500 ${x - w * 0.46} 900 ${x - w * 0.9} 1400 H${x + w * 0.9} C${x + w * 0.46} 900 ${x + w * 0.36} 500 ${x + w * 0.5} -60 Z`} fill="#0f2628" /><path d={`M${x - 24} 340 q16 220 -6 420 M${x + 28} 240 q-20 300 8 700`} fill="none" strokeWidth={4} opacity={0.6} />{[0, 1, 2, 3, 4].map((j) => <path key={j} transform={`translate(${x - d * (90 + 56 * j)} ${400 + 26 * j + (i % 2) * 40 + 6 * Math.sin(f / 18 + j)}) rotate(${d * (30 + 20 * j)})`} d="M0 -90 C54 -50 54 40 0 90 C-54 40 -54 -50 0 -90 Z" fill={j % 2 ? "#2f6350" : "#3d7a5a"} />)}</g>)}</Svg><Grain /></>;
  },
];
