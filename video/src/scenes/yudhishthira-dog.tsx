import { interpolate, random } from "remotion";
import { Chariot, City, Crown, Gate, GOLD, Ground, held, INK, LIGHT, type P, Person, ramp, SHADE, Sky, Sun, Tree, Umbrella } from "./parts";

const TAN = "#c0925a", BROWN = "#7a5230";

// The dog, feet at the origin, facing right. `up` lifts its head.
const Hound: React.FC<{ x: number; y: number; s: number; frame: number; sit?: boolean; walk?: boolean; flip?: boolean; up?: number; o?: number }> = ({ x, y, s, frame, sit, walk, flip, up = 0, o = 1 }) => {
  const wag = Math.sin(frame / 4) * 9, leg = (k: number) => (walk ? Math.sin(frame / 4 + k) * 20 : 0);
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill={TAN} stroke={LIGHT} strokeWidth={1.3} strokeLinejoin="round" strokeLinecap="round" opacity={o}>
      <g transform={sit ? `rotate(${wag * 0.6} -32 -6)` : `rotate(${wag} -46 -56)`}><path d={sit ? "M-30 -10 C-46 -4 -60 -8 -64 -22 C-54 -16 -44 -18 -32 -22 Z" : "M-44 -60 C-58 -64 -66 -78 -62 -92 C-56 -80 -50 -72 -40 -66 Z"} /></g>
      {sit ? (
        <><path d="M-36 0 C-44 -26 -26 -52 2 -76 L32 -64 C37 -42 34 -20 36 0 L22 0 L19 -26 C15 -14 14 -6 14 0 Z" /><path d="M14 0 C16 -20 0 -32 -14 -26" fill="none" /></>
      ) : (
        <>{[[-38, 3.1], [30, 1.2], [-32, 0], [36, 4.2]].map(([lx, k], i) => <g key={i} transform={`translate(${lx} -42) rotate(${leg(k)})`}><path d="M-6 -6 L-4 42 L5 42 L6 -6 Z" fill={i < 2 ? BROWN : TAN} /></g>)}<path d="M-46 -62 C-24 -70 10 -66 34 -74 L50 -52 C46 -36 34 -32 24 -34 C6 -30 -18 -32 -36 -36 C-50 -40 -54 -54 -46 -62 Z" /></>
      )}
      <g transform={`translate(${sit ? 12 : 38} ${sit ? -84 : -72}) rotate(${-24 * up})`}>
        <path d="M-10 12 C-10 -8 0 -22 14 -24 C24 -26 32 -22 36 -14 L51 -8 C57 -4 53 3 44 4 L28 6 C22 11 20 17 19 25 Z" />
        <path d="M10 -23 C0 -24 -7 -8 -3 5 C6 3 13 -10 15 -21 Z" fill={BROWN} /><circle cx={27} cy={-13} r={2} fill={INK} stroke="none" /><circle cx={52} cy={-5} r={3} fill={INK} stroke="none" />
      </g>
    </g>
  );
};

// Snow peaks in two layers; `move` slides them past the walkers.
const RANGE = [[0, 700], [230, 560], [460, 690], [650, 510], [880, 660], [1090, 580], [1320, 690], [1520, 540]];
const Peaks: React.FC<{ move?: number }> = ({ move = 0 }) => (
  <g>
    {[[0.4, "#22367a", 0.35, -50], [1, "#17265c", 0.6, 40]].map(([k, fill, line, dy], n) => (
      <g key={n} transform={`translate(${-move * Number(k) - n * 120} ${dy})`}>
        {RANGE.map(([x, y], i) => <g key={i}><path d={`M${x - 300} 1100 L${x} ${y} L${x + 300} 1100 Z`} fill={String(fill)} stroke={GOLD} strokeOpacity={Number(line)} strokeWidth={3} strokeLinejoin="round" /><path d={`M${x} ${y} L${x - 72} ${y + 130} L${x - 30} ${y + 104} L${x + 4} ${y + 142} L${x + 34} ${y + 106} L${x + 72} ${y + 130} Z`} fill="#eef0f6" opacity={n ? 0.92 : 0.45} /></g>)}
      </g>
    ))}
  </g>
);

const Snow: React.FC<{ frame: number }> = ({ frame }) => <g fill="#eef0f6">{Array.from({ length: 60 }, (_, i) => <circle key={i} cx={(random(`a${i}`) * 1200 + 1200 - frame * (0.8 + random(`b${i}`))) % 1200 - 60} cy={(random(`c${i}`) * 1100 + frame * (2 + 2 * random(`d${i}`))) % 1100} r={2 + 3.5 * random(`e${i}`)} opacity={0.65} />)}</g>;

// A bright city on clouds.
const Heaven: React.FC<{ x?: number; y: number; s: number; o: number; frame: number }> = ({ x = 540, y, s, o, frame }) => (
  <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cy={-60} r={620} fill="url(#halo)" /><circle cy={-60} r={290} fill="url(#moon)" />
    <g fill="#fdf3d6" stroke="#9a6f2a" strokeWidth={4} strokeLinejoin="round">{[-3, 3, -2, 2, -1, 1, 0].map((i) => {
      const cx = i * 74, h = 255 - Math.abs(i) * 48, w = 40;
      return <g key={i}><path d={`M${cx - w} 40 V${-h} C${cx - w - 8} ${-h - 46} ${cx - 12} ${-h - 54} ${cx} ${-h - 92} C${cx + 12} ${-h - 54} ${cx + w + 8} ${-h - 46} ${cx + w} ${-h} V40 Z`} /><path d={`M${cx - 13} ${-h * 0.45} v-34 a13 13 0 0 1 26 0 v34 Z`} fill="#e3a73c" strokeWidth={2.5} /></g>;
    })}</g>
    <g fill="#fffaf0" stroke={GOLD} strokeWidth={2.5}>{[-3, 3, -2, 2, -1, 1, 0].map((i) => <ellipse key={i} cx={i * 98 + Math.sin(frame / 25 + i) * 9} cy={34 + (i % 2 ? 14 : 0)} rx={92} ry={42} />)}</g>
  </g>
);

const Skycar: React.FC<{ x: number; y: number; s: number; frame: number; o?: number; speak?: boolean }> = ({ x, y, s, frame, o = 1, speak }) => (
  <g opacity={o}><circle cx={x} cy={y - 330 * s} r={620 * s} fill="url(#halo)" /><g transform={`translate(${x} ${y + Math.sin(frame / 14) * 7}) scale(${-s} ${s})`}><Chariot x={0} y={0} frame={frame} moving={false} flag={LIGHT}><Person x={0} y={-104} h={470} who="indra" pose={speak ? "ask" : "stand"} /></Chariot></g></g>
);

const PARTY = ["draupadi", "twin", "nakula", "arjuna", "bhima"] as const; // last to first, in the order they fall

// Frame numbers follow the narration. The travellers have put off their ornaments (MB-17-001-006a), so no crowns.
export const yudhishthiraDog: ((p: P) => React.ReactNode)[] = [
  // Hook: heaven for him, not for the dog
  (p) => {
    const f = p.frame, no = ramp(f, 103, 122);
    return <><Sky {...p} moon={[540, -900, 10]} /><Peaks /><Heaven x={600} y={455} s={0.8} o={ramp(f, 0, 34)} frame={f} /><Ground y={1085} />
      <circle cx={330} cy={800} r={390} fill="url(#halo)" opacity={ramp(f, 20, 50)} />
      <Person x={300} y={1105} h={550} who="yudhishthira" bare /><Hound x={690} y={1112} s={2.7} frame={f} sit flip up={0.7} o={1 - 0.55 * no} /></>;
  },
  // They leave the city; a dog comes after them
  (p) => {
    const f = p.frame, go = ramp(f, 112, 211), off = ramp(f, 58, 108);
    return <><Sky {...p} moon={[640, 430, 190]} /><g transform={`translate(${-150 - 420 * go} 0)`}><Gate /></g><Ground y={1085} />
      {([...PARTY, "yudhishthira"] as const).map((w, i) => {
        const x = 230 + i * 142 + 40 * go, y = 1100 + (i % 2) * 10 + (go > 0 ? Math.sin(f / 4 + i * 1.7) * 5 : 0), h = 430 + (i > 3 ? 25 : 0);
        return <g key={w}><Person x={x} y={y} h={h} who={w} bare />{w === "draupadi" ? null : <g transform={`translate(${x} ${y - h * 0.925 - 150 * off}) scale(${h / 100})`} opacity={1 - off}><Crown /></g>}</g>;
      })}
      <Hound x={interpolate(f, [150, 206], [-140, 95], held)} y={1128} s={1.55} frame={f} walk /></>;
  },
  // One by one in the snow, until two are left
  (p) => {
    const f = p.frame, FALL = [94, 126, 158, 183, 210], alone = ramp(f, 233, 262);
    return <><Sky {...p} moon={[800, 380, 130]} /><Peaks move={f * 0.75} /><Ground y={1085} />
      {PARTY.map((w, i) => { const d = ramp(f, FALL[i], FALL[i] + 14); return <Person key={w} x={112 + i * 138 - 160 * alone} y={1098 + (i % 2) * 10 + (d ? 0 : Math.sin(f / 4 + i * 1.7) * 5)} h={430} who={w} bare pose={d > 0.35 ? "kneel" : "stand"} bend={d > 0.35 ? 34 * d : 20 * d} o={(1 - 0.68 * d) * (1 - alone)} />; })}
      <Person x={interpolate(f, [233, 300], [815, 610], held)} y={1102 + Math.sin(f / 4) * 5} h={460 + 60 * alone} who="yudhishthira" bare />
      <Hound x={interpolate(f, [0, 90, 225, 233, 300], [20, 40, 610, 610, 330], held)} y={1130} s={1.55 + 0.45 * alone} frame={f} walk /><Snow frame={f} /></>;
  },
  // Indra comes down
  (p) => {
    const f = p.frame, t = 1 - (1 - ramp(f, 4, 90)) ** 2;
    return <><Sky {...p} moon={[250, 390, 100]} /><Peaks /><Ground y={1085} />
      <Skycar x={interpolate(t, [0, 1], [1050, 800])} y={interpolate(t, [0, 1], [470, 1010])} s={0.72} frame={f} o={ramp(f, 2, 26)} speak={f > 112} />
      <Person x={150} y={1105} h={540} who="yudhishthira" bare /><Hound x={300} y={1130} s={1.75} frame={f} sit up={0.6} /><Snow frame={f} /></>;
  },
  // This dog is devoted to me
  (p) => {
    const f = p.frame;
    return <><Sky {...p} moon={[560, 470, 225]} /><Peaks /><Ground y={1085} /><circle cx={700} cy={920} r={390} fill="url(#halo)" opacity={ramp(f, 6, 40)} />
      <Person x={290} y={1108} h={690} who="yudhishthira" bare pose="ask" bend={interpolate(f, [0, 24, 92, 108], [0, 8, 8, 0], held)} /><Hound x={720} y={1118} s={3.7} frame={f} sit flip up={0.75 * ramp(f, 10, 34)} /></>;
  },
  // Indra refuses, and asks about the brothers
  (p) => {
    const f = p.frame, v = ramp(f, 120, 136) * (1 - ramp(f, 182, 194));
    return <><Sky {...p} moon={[430, 450, 215]} /><Peaks /><circle cx={430} cy={450} r={215} fill="url(#moon)" opacity={v} />
      <g opacity={v}>{PARTY.map((w, i) => <Person key={w} x={290 + i * 70} y={575 + (i % 2) * 8} h={235} who={w} bare />)}</g><Ground y={1085} />
      <circle cx={840} cy={740} r={430} fill="url(#halo)" /><Person x={840} y={1108} h={690} who="indra" flip pose={f > 122 ? "ask" : "refuse"} />
      <Person x={180} y={1105} h={530} who="yudhishthira" bare /><circle cx={420} cy={1010} r={210} fill="url(#halo)" opacity={ramp(f, 180, 194)} /><Hound x={410} y={1122} s={2.1} frame={f} sit up={0.8} /></>;
  },
  // They were dead. This one is alive
  (p) => {
    const f = p.frame, alive = ramp(f, 106, 124), stay = ramp(f, 170, 184), v = ramp(f, 0, 14) * (1 - stay);
    return <><Sky {...p} moon={[610, 455, 235]} /><Peaks /><circle cx={610} cy={455} r={235} fill="url(#moon)" opacity={v} />
      <g opacity={v * (1 - alive)}>{PARTY.map((w, i) => <Person key={w} x={474 + i * 66} y={590 + (i % 2) * 8} h={235} who={w} bare pose="kneel" bend={34} o={0.6} />)}</g>
      <g opacity={v * alive}>{([...PARTY, "yudhishthira"] as const).map((w, i) => <Person key={w} x={452 + i * 63} y={590 + (i % 2) * 8 + Math.sin(f / 4 + i * 1.7) * 3} h={240} who={w} bare />)}</g>
      <Ground y={1085} /><circle cx={580} cy={900} r={430} fill="url(#halo)" opacity={stay} />
      {stay < 0.5 ? <Person x={205} y={1108} h={570} who="yudhishthira" bare pose={f > 104 ? "ask" : "stand"} bend={interpolate(f, [0, 20, 100, 112], [0, 9, 9, 0], held)} /> : <Person x={385} y={1112} h={680} who="yudhishthira" bare pose="kneel" bend={9} />}
      <Hound x={690} y={1120} s={3.1} frame={f} sit flip up={0.7} /></>;
  },
  // The dog is Dharma
  (p) => {
    const f = p.frame, turn = ramp(f, 26, 62), praise = ramp(f, 168, 192);
    return <><Sky {...p} moon={[700, -900, 10]} /><Peaks /><Heaven x={330} y={415} s={0.56} o={praise} frame={f} /><Ground y={1085} />
      <circle cx={730} cy={760} r={300 + 260 * turn} fill="url(#halo)" opacity={ramp(f, 4, 34)} />
      <g stroke={LIGHT} strokeWidth={5} strokeLinecap="round" opacity={0.65 * turn} transform={`rotate(${f * 0.12} 730 700)`}>{Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12, q = 330 + (i % 2) * 30; return <line key={i} x1={730 + Math.cos(a) * q} y1={700 + Math.sin(a) * q} x2={730 + Math.cos(a) * (q + 60)} y2={700 + Math.sin(a) * (q + 60)} />; })}</g>
      <circle cx={225} cy={820} r={360} fill="url(#halo)" opacity={praise} />
      <Hound x={730} y={1118} s={2.9} frame={f} sit flip up={0.7} o={1 - ramp(f, 34, 54)} />
      <g filter="url(#glow)"><Person x={730} y={1112} h={440 + 300 * turn} who="dharma" flip pose={f > 128 ? "ask" : "refuse"} o={ramp(f, 34, 58)} /></g>
      <Person x={225} y={1110} h={560} who="yudhishthira" bare pose={f > 60 && f < 172 ? "pray" : "stand"} bend={interpolate(f, [58, 74, 168, 180], [0, 8, 8, 0], held)} /></>;
  },
  // The question
  (p) => <><Sky {...p} moon={[540, -900, 10]} /><Peaks /><Heaven y={500} s={0.88} o={1} frame={p.frame} /><Ground y={1085} /><Person x={400} y={1105} h={500} who="yudhishthira" bare /><Hound x={650} y={1112} s={2.4} frame={p.frame} sit flip up={0.7} /></>,
  // Teaser: Rama between the throne and the forest
  (p) => {
    const f = p.frame, off = ramp(f, 66, 100), go = ramp(f, 104, 160), x = 330 + 300 * go;
    return <g transform="translate(0 -80)"><Sun x={420} y={510} r={200} frame={f} red={0.3 * go} /><City y={1010} lit={1 - 0.85 * off} /><Ground y={1050} />
      <Umbrella x={330} y={1040} h={760} o={1 - 0.75 * off} /><path d="M130 1105 L160 1038 H500 L530 1105 Z" fill={SHADE} stroke={GOLD} strokeWidth={4} />
      {[[1010, 860], [860, 700], [1090, 640], [760, 560]].map(([tx, h], i) => <Tree key={i} x={tx + 260 * (1 - ramp(f, 96 + i * 6, 136 + i * 6))} y={1130} h={h} />)}
      <Person x={x} y={interpolate(go, [0, 0.5, 1], [1040, 1040, 1112]) + (go > 0 && go < 1 ? Math.sin(f / 3.5) * 5 : 0)} h={550} who="rama" bare /><g transform={`translate(330 ${1040 - 550 * 0.925 - 130 * off}) scale(5.5)`} opacity={1 - off}><Crown /></g></g>;
  },
];
