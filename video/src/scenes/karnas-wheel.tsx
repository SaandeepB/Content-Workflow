import { interpolate } from "remotion";
import { Arrow, Bow, Chariot, Dog, GOLD, Ground, held, LIGHT, type P, Person, ramp, SHADE, Sky, Sun, Tree, Wheel } from "./parts";

const BLUE = "#2c55b8";

// Karna's chariot, tipping as its wheel goes down. Draw the ground after it so the earth covers the wheel.
const Sinking: React.FC<{ x: number; y: number; s: number; frame: number; sink: number; children?: React.ReactNode }> = ({ x, y, s, frame, sink, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${-7 * sink}) translate(0 ${66 * sink})`}><Chariot x={0} y={0} frame={frame} moving={false}>{children}</Chariot></g>
);

// Arjuna's chariot, facing left, with Krishna at the front.
const Rival: React.FC<{ x: number; y: number; s: number; frame: number; draw: number; hit?: number; speak?: boolean; o?: number }> = ({ x, y, s, frame, draw, hit = 0, speak, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${-s} ${s})`} opacity={o}>
    <Chariot x={0} y={0} frame={frame} moving={false} flag={BLUE}>
      <Person x={92} y={-104} h={305} who="krishna" pose={speak ? "ask" : "stand"} flip={speak} />
      <Person x={-75} y={-104} h={505} who="arjuna" pose={hit > 0 ? "stand" : "draw"} draw={draw} bend={-15 * hit} />
    </Chariot>
  </g>
);

const Dust: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g fill="#8f86a0" opacity={0.6 * Math.min(1, t * 8) * (1 - t)}>{[-3, -2, -1, 0, 1, 2, 3].map((i) => <circle key={i} cx={x + i * (26 + 44 * t)} cy={y - 60 * t * (1 + (Math.abs(i) % 3) * 0.5)} r={14 + 28 * t} />)}</g>
);

const Pillars: React.FC = () => (
  <g fill={SHADE} stroke={GOLD} strokeWidth={3}>{[440, 1030].map((x) => <g key={x}><rect x={x - 34} y={290} width={68} height={800} /><path d={`M${x - 54} 290 h108 l-14 -40 h-80 Z M${x - 50} 1090 h100 v-32 h-100 Z`} /></g>)}</g>
);

// Frame numbers follow the narration.
export const karnasWheel: ((p: P) => React.ReactNode)[] = [
  // Hook: a raised palm, a drawn bow, and Krishna's question
  (p) => {
    const k = ramp(p.frame, 92, 108);
    return <><Sun x={540} y={450} r={220} frame={p.frame} red={0.35} /><Wheel x={95} y={1030} r={135} turn={14} /><Ground y={1085} />
      <Person x={265} y={1108} h={610} who="karna" pose="refuse" />
      <Person x={910} y={1100} h={560} who="arjuna" pose="draw" flip draw={0.55 + 0.4 * ramp(p.frame, 0, 60)} o={1 - 0.45 * k} />
      <Person x={660 + 40 * (1 - k)} y={1112} h={640} who="krishna" pose="ask" flip o={k} /></>;
  },
  // The last duel; the earth takes the wheel
  (p) => {
    const f = p.frame, b = ramp(f, 96, 108), sink = ramp(f, 128, 194);
    return <><Sun x={540} y={430} r={205} frame={f} red={0.2 + 0.2 * b} />
      <g opacity={1 - b}><Ground y={1085} /><g transform="translate(212 1100) scale(.6)"><Chariot x={0} y={0} frame={f} moving={false}><Person x={-40} y={-104} h={450} who="karna" pose="draw" draw={(f % 24) / 24} /></Chariot></g><Rival x={868} y={1100} s={0.6} frame={f} draw={((f + 12) % 24) / 24} />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const t = ramp(f, 4 + i * 12, 22 + i * 12), right = i % 2 === 0; return t > 0 && t < 1 ? <Arrow key={i} x={right ? 330 + 430 * t : 750 - 430 * t} y={850 - 190 * Math.sin(Math.PI * t) - (right ? 0 : 40)} len={120} angle={right ? -38 + 76 * t : 218 - 76 * t} trail={0.5} /> : null; })}</g>
      <g opacity={b}><Sinking x={345} y={1082} s={1} frame={f} sink={sink}><Person x={-20} y={-108} h={480} who="karna" bend={interpolate(f, [130, 150, 194], [0, -9, 8], held)} /></Sinking><Ground y={1082} /><Dust x={340} y={1088} t={ramp(f, 132, 212)} /></g></>;
  },
  // He heaves, and the earth rises with her trees and waters (MB-08-090-002k)
  (p) => {
    const f = p.frame, land = ramp(f, 0, 16), lift = interpolate(f, [62, 118, 146, 164], [0, 1, 1, 0.3], held), strain = f > 22 && f < 150 ? Math.sin(f / 2.2) * 2.5 : 0, up = 100 * lift, weep = ramp(f, 208, 220);
    return <><Sun x={420} y={400} r={190} frame={f} red={0.45} />
      <g transform={`translate(0 ${-up}) rotate(-5 700 900)`}><path d="M500 760 L455 500 C640 575 900 575 1120 470 V760 Z" fill="#17285e" stroke={GOLD} strokeWidth={5} /><path d="M482 640 C660 700 900 700 1120 610 M690 566 L694 760 M900 560 L896 760" fill="none" stroke={GOLD} strokeWidth={3} /></g>
      <Wheel x={735} y={925 - up} r={245} turn={8 + strain * 0.5} />
      <g>
        <path d={`M300 1125 C430 ${1100 - up * 0.5} 560 ${1050 - up * 1.1} 740 ${1048 - up * 1.1} C920 ${1050 - up * 1.1} 1010 ${1080 - up * 0.8} 1120 ${1080 - up * 0.6} V1920 H300 Z`} fill="#13204e" stroke={GOLD} strokeWidth={4} />
        {[[590, 104], [650, 78], [905, 96], [965, 120]].map(([x, h]) => <Tree key={x} x={x} y={1075 - up} h={h} o={ramp(f, 58, 84)} />)}
        <path d={`M690 ${1090 - up} q50 -16 100 0 t100 0 q-20 34 -100 34 t-100 -34 Z`} fill="#2b57a8" stroke={LIGHT} strokeOpacity={0.6} strokeWidth={2.5} opacity={ramp(f, 58, 84)} />
      </g>
      <Ground y={1128} />
      <Person x={interpolate(land, [0, 1], [480, 405])} y={1130 - 330 * (1 - land ** 2)} h={620} who="karna" pose="kneel" bend={interpolate(f, [16, 40, 118, 164, 206, 226], [4, 10, -6, 4, 4, 17], held) + strain} />
      <g fill="#cfe4ff" opacity={weep}>{[0, 1, 2].map((i) => { const t = ((f + i * 13) % 39) / 39; return <path key={i} transform={`translate(${488 + (i % 2) * 20} ${722 + 330 * t * t}) scale(1.7)`} d="M0 -15 C9 0 8 11 0 11 C-8 11 -9 0 0 -15 Z" stroke="#2b57a8" strokeWidth={1.5} opacity={1 - t * 0.7} />; })}</g></>;
  },
  // Wait. Good warriors lower the bow
  (p) => {
    const f = p.frame, v = ramp(f, 72, 88), low = f > 134;
    return <><Sun x={460} y={430} r={195} frame={f} />
      <g opacity={v}><Person x={390} y={582} h={245} who="prince" pose={low ? "stand" : "draw"} draw={0.8} /><Person x={542} y={582} h={245} who="prince" flip bend={8} /><Bow x={476} y={578} s={0.5} angle={86} /></g>
      <Wheel x={50} y={1030} r={125} turn={14} /><Ground y={1085} />
      <Rival x={835} y={1100} s={0.76} frame={f} draw={0.9} />
      <Person x={215} y={1118} h={540} who="karna" pose={f < 74 ? "refuse" : "ask"} /><g opacity={0.95}><Bow x={315} y={1116} s={1.2} angle={86} /></g></>;
  },
  // Krishna's answer: the hall, and the man who laughed
  (p) => {
    const f = p.frame, hall = ramp(f, 126, 142), laugh = ramp(f, 212, 224);
    return <><Sun x={600} y={430} r={205} frame={f} red={0.3 + 0.35 * hall} />
      <g opacity={1 - hall}><Wheel x={1000} y={1035} r={125} turn={14} /></g>
      <g opacity={hall}><Pillars /></g><Ground y={1085} />
      <g opacity={0.75 * hall}>{[530, 610, 860, 945].map((x, i) => <Person key={x} x={x} y={1068} h={350} who="prince" flip={i > 1} />)}</g>
      <Person x={800} y={1108} h={560} who="karna" flip bend={interpolate(f, [44, 90], [0, 5], held)} o={1 - hall} />
      <Person x={690} y={1108} h={540} who="draupadi" o={hall} />
      <g opacity={laugh}><Person x={925} y={1114 + Math.sin(f / 2.4) * 5} h={550} who="karna" flip bend={-6} /><g stroke={LIGHT} strokeWidth={6} strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 5))}><path d="M868 598 L826 574 M860 630 L812 630" /></g></g>
      <Person x={215} y={1112} h={650} who="krishna" pose="ask" /></>;
  },
  // Many against one boy
  (p) => {
    const f = p.frame, close = ramp(f, 0, 62), gone = ramp(f, 112, 134);
    return <><Sky {...p} moon={[540, 520, 240]} /><Ground y={1040} />
      {[45, 165, 285, 795, 915, 1035].map((x, i) => <Person key={x} x={x + (i < 3 ? -90 : 90) * (1 - close)} y={1035} h={430} who="prince" flip={i > 2} o={0.7 * ramp(f, i * 4, 14 + i * 4)} />)}
      <circle cx={540} cy={930} r={290} fill="url(#halo)" opacity={1 - gone} />
      <Person x={540} y={1105} h={450} who="abhimanyu" pose={gone > 0.4 ? "kneel" : "draw"} draw={(f % 26) / 26} flip={f > 84 && f < 116} bend={22 * gone} o={1 - 0.55 * gone} />
      {[90, 225, 855, 990].map((x, i) => <Person key={x} x={x + (i < 2 ? -110 : 110) * (1 - close)} y={1135 + (i % 3 ? 20 : 0)} h={540} who="prince" pose="draw" draw={0.6 + 0.4 * ramp(f, 60, 108)} flip={i > 1} o={ramp(f, 10 + i * 6, 26 + i * 6)} />)}</>;
  },
  // Shame, then one great shot, then the wheel again
  (p) => {
    const f = p.frame, b = ramp(f, 62, 74), fly = ramp(f, 116, 132), hit = ramp(f, 131, 142), jump = ramp(f, 184, 206), drop = ramp(f, 146, 172);
    return <><Sun x={540} y={430} r={195} frame={f} red={0.4} />
      <g opacity={1 - b}><Wheel x={800} y={1000} r={170} turn={14} /><Ground y={1085} /><Person x={420} y={1108} h={660} who="karna" bend={interpolate(f, [4, 40], [0, 19], held)} /></g>
      <g opacity={b}><Sinking x={225} y={1090} s={0.6} frame={f} sink={1}>{jump === 0 ? <Person x={-40} y={-104} h={450} who="karna" pose="draw" draw={f < 116 ? ramp(f, 72, 112) : 0} /> : null}</Sinking>
        <Ground y={1088} /><Rival x={868} y={1100} s={0.6} frame={f} draw={0.5} hit={hit * (1 + 0.15 * Math.sin(f / 4))} />
        {hit > 0 ? <g transform={`translate(${868 - 45 * drop} ${840 + 262 * drop * drop}) rotate(${180 - 94 * drop})`}><Bow x={0} y={0} s={0.85} angle={0} /></g> : null}
        {fly > 0 && fly < 1 ? <Arrow x={330 + 540 * fly} y={835 - 60 * Math.sin(Math.PI * fly)} len={150} angle={-14 + 28 * fly} trail={0.35} /> : null}
        <circle cx={890} cy={830} r={120 * hit} fill="url(#halo)" opacity={1 - ramp(f, 142, 160)} />
        {jump > 0 ? <Person x={201 - 91 * jump} y={1028 + 97 * jump - 120 * Math.sin(Math.PI * jump)} h={290} who="karna" pose={jump < 1 ? "stand" : "kneel"} bend={jump < 1 ? 0 : 8 + Math.sin(f / 2.2) * 4} /> : null}</g></>;
  },
  // The shot; a light goes home to the sun (MB-08-091-002i)
  (p) => {
    const f = p.frame, fly = ramp(f, 130, 146), fall = ramp(f, 146, 168), rise = ramp(f, 196, 274), e = rise * rise * (3 - 2 * rise), home = ramp(f, 268, 288);
    return <><Sun x={560} y={425} r={185 + 22 * home} frame={f} red={0.55 * (1 - home)} /><circle cx={560} cy={425} r={520} fill="url(#halo)" opacity={home} />
      <Wheel x={335} y={1015} r={122} turn={14 + (f < 38 ? Math.sin(f / 2.2) * 2 : 0)} /><Ground y={1085} />
      <Rival x={882} y={1100} s={0.67} frame={f} draw={f < 130 ? 0.15 + 0.85 * ramp(f, 72, 122) : 0} speak={f > 38 && f < 110} o={1 - 0.65 * ramp(f, 168, 196)} />
      {fall < 1 ? <Person x={160} y={1116} h={540} who="karna" pose="kneel" bend={(f < 38 ? 8 + Math.sin(f / 2.2) * 4 : 8) - 24 * fall} o={1 - ramp(fall, 0.4, 1)} /> : null}
      <g transform={`translate(600 1118) rotate(${-90 + 26 * (1 - fall)})`} opacity={ramp(fall, 0.4, 1)}><Person x={0} y={0} h={530} who="karna" /></g>
      {fly > 0 && fly < 1 ? <Arrow x={760 - 530 * fly} y={790 + 80 * fly} len={190} angle={170} trail={1} /> : null}
      <g opacity={ramp(f, 190, 204) * (1 - home)}>{[0, 1, 2, 3, 4].map((i) => { const q = Math.max(0, e - i * 0.05); return <circle key={i} cx={300 + 260 * q - 90 * Math.sin(Math.PI * q)} cy={1070 - 645 * q} r={(34 - i * 5)} fill="#fff3c9" opacity={1 - i * 0.2} filter="url(#glow)" />; })}<circle cx={300 + 260 * e - 90 * Math.sin(Math.PI * e)} cy={1070 - 645 * e} r={130} fill="url(#halo)" /></g></>;
  },
  // The question: the wheel between them
  (p) => <><Sun x={540} y={500} r={250} frame={p.frame} red={0.3} /><Wheel x={540} y={965} r={195} turn={14} /><Ground y={1080} />
    <Person x={190} y={1105} h={540} who="karna" pose="refuse" /><Person x={890} y={1105} h={540} who="arjuna" pose="draw" flip draw={0.9} /></>,
  // Teaser: heaven's chariot, and a dog
  (p) => {
    const f = p.frame, open = ramp(f, 14, 60), y = 610 + Math.sin(f / 14) * 8;
    return <><Sky {...p} moon={[250, 400, 75]} />
      <path d="M0 960 L150 700 L260 830 L420 560 L560 800 L700 660 L860 880 L980 740 L1080 850 V1920 H0 Z" fill="#1c2c66" stroke={GOLD} strokeOpacity={0.5} strokeWidth={3} /><path d="M150 700 L108 773 L150 758 L182 782 L200 760 Z M420 560 L356 668 L400 645 L436 680 L478 660 Z M700 660 L642 720 L700 708 L752 734 Z M980 740 L930 798 L984 782 L1030 798 Z" fill="#eef0f6" opacity={0.85} />
      <g opacity={open}><circle cx={690} cy={430} r={470} fill="url(#halo)" /><path d="M650 545 L800 545 L760 1100 L170 1100 Z" fill="url(#door)" opacity={0.3} /><g transform={`translate(745 ${y}) scale(-.62 .62)`}><Chariot x={0} y={0} frame={f} moving={false} flag={LIGHT}><Person x={0} y={-104} h={430} who="indra" pose="ask" /></Chariot></g></g>
      <Ground y={1085} /><Person x={270} y={1105} h={560} who="yudhishthira" bend={interpolate(f, [104, 124], [0, 5], held)} />
      <circle cx={600} cy={1000} r={250} fill="url(#halo)" opacity={open} /><Dog x={560} y={1108} s={1.75} /></>;
  },
];
