import { interpolate } from "remotion";
import { Dice, Fallen, Gate, GOLD, Ground, held, INK, LIGHT, type P, Person, ramp, SHADE, Sky } from "./parts";

const Pillars: React.FC = () => (
  <g fill={SHADE} stroke={GOLD} strokeWidth={3}>{[60, 1020].map((x) => <g key={x}><rect x={x - 42} y={250} width={84} height={850} /><path d={`M${x - 66} 250 h132 l-16 -46 h-100 Z M${x - 60} 1100 h120 v-36 h-120 Z`} /></g>)}</g>
);

// The seated court behind the action. `down` lowers their heads.
const Court: React.FC<{ down?: number; o?: number }> = ({ down = 0, o = 0.75 }) => (
  <g opacity={o}>{[165, 290, 415, 665, 790, 915].map((x, i) => <Person key={x} x={x} y={1065} h={360} who="prince" flip={i > 2} bend={down * 20} />)}</g>
);

const CLOTH = ["#c8387a", "#e9b531", "#3c9c86", "#4b6fd9", "#e8893a", "#8a4fc0", "#f3ecd9", "#d9553f"];

// The cloth that runs to the hand pulling it.
const Pulled: React.FC<{ frame: number; grow: number; o: number }> = ({ frame, grow, o }) => (
  <g fill="none" strokeLinecap="round" opacity={o}>
    {CLOTH.slice(0, 1 + Math.round(grow * 5)).map((c, i) => {
      const w = (n: number) => Math.sin(frame / 8 + i + n) * 34;
      return <path key={c} d={`M600 ${880 + i * 26} C500 ${840 + i * 30 + w(0)} 400 ${900 + i * 22 + w(1.5)} 268 ${742 + i * 9}`} stroke={c} strokeWidth={26} />;
    })}
  </g>
);

// Robe after robe: layers of cloth that keep arriving at her waist and falling to the ground.
const Robes: React.FC<{ frame: number; grow: number; flowing: boolean }> = ({ frame, grow, flowing }) => {
  const shift = Math.floor((flowing ? frame : 236) / 14);
  return (
    <g stroke={GOLD} strokeWidth={3} strokeLinejoin="round">
      {Array.from({ length: 6 }, (_, i) => {
        const on = Math.min(1, Math.max(0, grow * 7 - i)), hem = 1092 - i * 38, top = hem - 92, r = (222 - i * 24) * (0.55 + 0.45 * on), t = r * 0.62, sway = Math.sin(frame / 11 + i * 0.7) * 9;
        if (!on) return null;
        const n = 6, step = (2 * r) / n;
        const scallops = Array.from({ length: n }, () => `q${-step / 2} 26 ${-step} 0`).join(" ");
        return (
          <g key={i} opacity={on}>
            <path d={`M${600 - t} ${top} Q600 ${top + 16} ${600 + t} ${top} C${600 + t + 14} ${top + 30} ${600 + r + sway - 8} ${hem - 40} ${600 + r + sway} ${hem} ${scallops} C${600 - r + sway + 8} ${hem - 40} ${600 - t - 14} ${top + 30} ${600 - t} ${top} Z`} fill={CLOTH[(i + 80 - shift) % CLOTH.length]} />
            {[-0.6, -0.2, 0.2, 0.6].map((k) => <path key={k} d={`M${600 + t * k} ${top + 14} Q${600 + r * k * 0.9} ${hem - 45} ${600 + r * k + sway} ${hem + 4}`} fill="none" strokeWidth={1.6} opacity={0.55} />)}
          </g>
        );
      })}
    </g>
  );
};

// Frame numbers follow the narration.
export const draupadisQuestion: ((p: P) => React.ReactNode)[] = [
  // Hook: one after another, they are lost
  (p) => {
    const lost = (a: number) => 1 - 0.78 * ramp(p.frame, a, a + 12);
    return <><Sky {...p} moon={[540, 470, 225]} /><Ground y={1070} />
      {(["bhima", "arjuna", "twin", "twin"] as const).map((w, i) => <Person key={i} x={105 + i * 150} y={1075} h={480} who={w} o={lost(18 + i * 9)} />)}
      <Person x={730} y={1085} h={560} who="yudhishthira" o={lost(74)} /><Person x={935} y={1085} h={530} who="draupadi" o={lost(112)} />
      <Dice frame={p.frame} from={0} y={1075} s={1.15} /></>;
  },
  // Duryodhana sends for her; her question comes back
  (p) => {
    const b = ramp(p.frame, 100, 114);
    return <><Sky {...p} moon={[560, 440, 225]} />
      <g opacity={1 - b}><Pillars /><Ground y={1085} /><path d="M190 1100 L215 1035 H505 L530 1100 Z" fill={SHADE} stroke={GOLD} strokeWidth={4} /><Person x={360} y={1037} h={600} who="duryodhana" pose={p.frame > 50 ? "ask" : "stand"} /><Person x={interpolate(p.frame, [56, 104], [640, 900], held)} y={1100} h={440} who="prince" /></g>
      <g opacity={b}><Ground y={1085} /><Person x={250} y={1105} h={640} who="draupadi" pose="ask" /><Person x={900} y={1105} h={440} who="prince" flip />
        <Person x={490} y={600} h={330} who="yudhishthira" o={ramp(p.frame, 161, 178) * (1 - 0.6 * ramp(p.frame, 256, 266))} /><Person x={640} y={600} h={315} who="draupadi" o={ramp(p.frame, 256, 268)} /></g></>;
  },
  // The tie between them snaps; he is silent; the hall looks down
  (p) => {
    const snap = ramp(p.frame, 84, 112);
    return <><Sky {...p} moon={[540, 440, 200]} /><Pillars /><Ground y={1070} /><Court down={ramp(p.frame, 201, 228)} />
      <Person x={285} y={1110} h={620} who="yudhishthira" bare={p.frame > 40} bend={interpolate(p.frame, [139, 170], [0, 13], held)} /><Person x={800} y={1110} h={590} who="draupadi" />
      <g fill="none" stroke={LIGHT} strokeWidth={8} strokeLinecap="round" filter="url(#glow)" opacity={ramp(p.frame, 4, 20) * (1 - ramp(p.frame, 118, 138))}>
        <path d={`M350 800 Q${450 - 40 * snap} ${830 + 120 * snap} ${540 - 120 * snap} ${828 + 150 * snap}`} /><path d={`M735 800 Q${640 + 40 * snap} ${830 + 120 * snap} ${540 + 120 * snap} ${828 + 150 * snap}`} />
      </g></>;
  },
  // Dragged into the hall; Karna laughs
  (p) => {
    const x = interpolate(p.frame, [0, 108], [610, 440], held), step = Math.sin(p.frame / 4) * (p.frame < 108 ? 5 : 0);
    return <><Sky {...p} moon={[600, 430, 190]} /><g transform="translate(330 0)"><Gate /></g><Ground y={1085} />
      <path d={`M${x + 146} ${715 + step} C${x + 200} ${690 + step} ${x + 230} ${640} ${x + 262} ${610}`} fill="none" stroke={LIGHT} strokeWidth={22} strokeLinecap="round" /><path d={`M${x + 146} ${715 + step} C${x + 200} ${690 + step} ${x + 230} ${640} ${x + 262} ${610}`} fill="none" stroke="#150d1c" strokeWidth={16} strokeLinecap="round" />
      <Person x={x + 350} y={1105 + step} h={560} who="draupadi" bend={-14} pose="pray" flip={false} />
      <Person x={x} y={1105 - step} h={620} who="dussasana" pose="ask" bend={-5} />
      <g opacity={ramp(p.frame, 106, 118)}><Person x={135} y={1110 + Math.sin(p.frame / 2.4) * 5} h={560} who="karna" bend={-6} /><g stroke={LIGHT} strokeWidth={6} strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(p.frame / 5))}><path d="M190 590 L232 566 M198 622 L246 622" /></g></g></>;
  },
  // Bhishma weighs it, and cannot decide
  (p) => {
    const tilt = interpolate(p.frame, [20, 60, 205, 245, 268, 285, 300, 315], [0, -9, -9, 9, 3, -3, 1.5, 0], held), r = (tilt * Math.PI) / 180;
    const pan = (side: number, child: React.ReactNode) => { const x = 540 + side * 330 * Math.cos(r), y = 430 + side * 330 * Math.sin(r); return <g transform={`translate(${x} ${y})`} stroke={GOLD} strokeWidth={4}><path d="M0 0 L-105 330 M0 0 L105 330" fill="none" />{child}<path d="M-125 330 C-90 392 90 392 125 330 Z" fill={SHADE} /></g>; };
    return <><Sky {...p} moon={[540, 520, 235]} /><Ground y={1085} />
      <path d="M540 430 V1085" stroke={GOLD} strokeWidth={12} />
      <line x1={540 - 330 * Math.cos(r)} y1={430 - 330 * Math.sin(r)} x2={540 + 330 * Math.cos(r)} y2={430 + 330 * Math.sin(r)} stroke={GOLD} strokeWidth={13} strokeLinecap="round" /><circle cx={540} cy={430} r={20} fill={GOLD} />
      {pan(-1, <Person x={0} y={334} h={235} who="yudhishthira" bare />)}
      {pan(1, <g opacity={ramp(p.frame, 178, 194)}><Person x={-38} y={334} h={235} who="yudhishthira" /><Person x={42} y={334} h={220} who="draupadi" /></g>)}
      <Person x={540} y={1105} h={600} who="bhishma" bend={interpolate(p.frame, [265, 295], [0, 7], held)} /></>;
  },
  // Vikarna stands up alone
  (p) => <><Sky {...p} moon={[500, 520, 200 + 45 * ramp(p.frame, 60, 90)]} /><Pillars /><Ground y={1070} /><Court down={1} o={0.5} />
    <Person x={190} y={1100} h={480} who="draupadi" /><Person x={500} y={1108} h={590} who="vikarna" pose={p.frame > 60 ? "refuse" : "stand"} />
    <Person x={interpolate(p.frame, [146, 164], [990, 850], held)} y={1112} h={620} who="karna" pose="ask" flip bend={6} o={ramp(p.frame, 146, 156)} /></>,
  // Endless robes protect her
  (p) => {
    const grow = ramp(p.frame, 122, 225), sat = ramp(p.frame, 236, 250);
    return <><Sky {...p} moon={[600, 390, 200]} /><Ground y={1085} />
      <circle cx={600} cy={820} r={430} fill="url(#halo)" opacity={0.9 * grow} />
      <Person x={600} y={535} h={290} who="krishna" pose="refuse" o={ramp(p.frame, 76, 100)} />
      <Pulled frame={p.frame} grow={grow} o={1 - sat} />
      <Person x={600} y={1105} h={550} who="draupadi" pose={p.frame > 62 ? "pray" : "stand"} />
      <Robes frame={p.frame} grow={grow} flowing={p.frame < 236} />
      {CLOTH.map((c, i) => <path key={c} d={`M${40 + i * 14} ${1118 - i * 13} C${120 + i * 8} ${1086 - i * 15} ${260 - i * 6} ${1092 - i * 14} ${345 - i * 13} ${1118 - i * 13} Z`} fill={c} stroke={INK} strokeWidth={2} opacity={ramp(p.frame, 150 + i * 10, 160 + i * 10)} />)}
      {sat < 0.5 ? <Person x={120 + Math.sin(p.frame / 6) * 6} y={1105} h={580} who="dussasana" pose="ask" bend={-7} /> : <Person x={170} y={1112} h={540} who="dussasana" pose="kneel" bend={16} />}</>;
  },
  // Applause, but no answer
  (p) => {
    const quiet = ramp(p.frame, 54, 76);
    return <><Sky {...p} moon={[540, 470, 215]} /><Pillars /><Ground y={1070} />
      <g opacity={0.85 - 0.45 * quiet}>{[165, 290, 790, 915].map((x, i) => <Person key={x} x={x} y={1065 + (quiet < 1 ? Math.sin(p.frame / 3 + i) * 5 * (1 - quiet) : 0)} h={400} who="prince" pose={quiet < 0.5 ? "refuse" : "stand"} flip={i > 1} />)}</g>
      <Person x={540} y={1105} h={590} who="draupadi" pose={p.frame > 60 ? "ask" : "stand"} />
      <Person x={855} y={1112} h={560} who="duryodhana" bend={13 * quiet} o={quiet} /><Person x={215} y={1112} h={540} who="dussasana" flip bend={13 * quiet} o={quiet} /></>;
  },
  // The question
  (p) => <><Sky {...p} moon={[540, 560, 260]} /><Ground y={1070} /><Person x={200} y={1075} h={380} who="yudhishthira" bare bend={13} flip o={0.65} /><Person x={540} y={1100} h={620} who="draupadi" /><Dice frame={99} from={0} x={850} y={1045} s={0.95} /></>,
  // Teaser: four brothers at the lake
  (p) => {
    const down = (i: number) => ramp(p.frame, 24 + i * 14, 36 + i * 14);
    return <><Sky {...p} moon={[700, 430, 170]} />
      <path d="M0 790 C300 770 760 775 1080 795 V1920 H0 Z" fill="#16306e" stroke={GOLD} strokeOpacity={0.5} strokeWidth={3} />
      {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={700 + Math.sin(p.frame / 9 + i) * 8} cy={808 + i * 15} rx={150 - i * 16} ry={5} fill={LIGHT} opacity={0.55 - i * 0.08} />)}
      <path d="M0 895 C260 870 640 925 1080 890 V1920 H0 Z" fill={INK} stroke={GOLD} strokeOpacity={0.5} strokeWidth={3} />
      {(["twin", "twin", "arjuna", "bhima"] as const).map((w, i) => <g key={i} opacity={down(i)}><Fallen x={[70, 430, 700, 260][i]} y={[935, 955, 1010, 1055][i]} h={270 + i * 12} who={w} /></g>)}
      <Person x={150} y={795} h={210} who="yudhishthira" o={ramp(p.frame, 92, 116)} /></>;
  },
];
