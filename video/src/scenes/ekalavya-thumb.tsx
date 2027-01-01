import { interpolate } from "remotion";
import { Person, Arrow, Tree, Hand, Dog, Bow, Gate, Sky, Ground, GOLD, LIGHT, held, Dice, ramp, type P } from "./parts";

// Frame numbers below follow the narration of ekalavya-thumb.
export const ekalavyaThumb: ((p: P) => React.ReactNode)[] = [
  // Hook: the right hand, and the thumb that is given away
  (p) => <><Sky {...p} moon={[445, 560, 225]} /><Hand x={500} y={760} s={4.1} thumb={interpolate(p.frame, [58, 92], [1, 0], held)} /></>,
  // Drona and Arjuna, with the other princes behind
  (p) => <><Sky {...p} moon={[560, 480, 200]} /><Ground />{[95, 205, 925, 1020].map((x) => <Person key={x} x={x} y={1075} h={330} who="prince" o={0.6} />)}<Person x={375} y={1100} h={640} who="drona" /><Person x={670} y={1100} h={560} who="arjuna" pose="draw" draw={interpolate(p.frame, [70, 120], [0, 1], held)} /></>,
  // Turned away at the gate
  (p) => <><Sky {...p} moon={[540, 420, 170]} /><Gate /><Ground y={1110} /><Person x={520} y={1108} h={420} who="drona" pose={p.frame > 125 ? "refuse" : "stand"} /><Person x={interpolate(p.frame, [125, p.length], [745, 925], held)} y={1165} h={480} who="ekalavya" pose="slung" flip={p.frame <= 125} bend={interpolate(p.frame, [125, 160], [0, 6], held)} /></>,
  // The clay teacher in the forest, watching over his practice
  (p) => <><Sky {...p} moon={[560, 480, 190]} /><Tree x={40} y={1130} h={880} o={0.9} /><Tree x={1040} y={1130} h={980} o={0.9} /><Ground /><rect x={225} y={1010} width={250} height={90} rx={8} fill="#7a5a35" stroke={LIGHT} strokeWidth={3} /><Person x={350} y={1014} h={480} who="clay" /><Person x={690} y={1105} h={540} who="ekalavya" pose="draw" draw={p.frame < 110 ? 0 : interpolate((p.frame - 110) % 44, [0, 26, 34, 36], [0, 1, 1, 0], held)} /></>,
  // Seven arrows, landing as the line is spoken; then the princes
  (p) => <><Sky {...p} moon={[300, 440, 150]} /><Tree x={1010} y={1120} h={800} o={0.85} /><Ground />
    {[790, 885, 980].map((x, i) => <Person key={x} x={x} y={1085} h={215} who={i === 1 ? "arjuna" : "prince"} o={interpolate(p.frame, [168, 182], [0, 1], held)} />)}
    {Array.from({ length: 7 }, (_, i) => {
      const t = interpolate(p.frame, [66 + i * 5, 84 + i * 5], [0, 1], held);
      const a = 180 - 50 + i * 9.5, r = (a * Math.PI) / 180, back = (1 - t) * 900;
      return <Arrow key={i} x={606 - Math.cos(r) * back} y={816 - Math.sin(r) * back} len={330} angle={a} o={t > 0 ? 1 : 0} trail={1 - t} />;
    })}
    <Dog x={350} y={1090} s={3} />
    {p.frame < 66 ? <g fill="none" stroke={LIGHT} strokeWidth={6} strokeLinecap="round" opacity={0.35 + 0.65 * Math.abs(Math.sin(p.frame / 6))}><path d="M690 780 L745 758 M698 818 L760 818 M690 856 L745 878" /></g> : null}</>,
  // Arjuna speaks to Drona alone
  (p) => <><Sky {...p} moon={[540, 500, 150]} /><Ground /><Person x={320} y={1100} h={650} who="drona" /><Person x={760} y={1100} h={590} who="arjuna" pose="ask" flip bend={5} /><g transform="translate(540 1085)"><path d="M-46 0 C-46 -26 46 -26 46 0 C30 18 -30 18 -46 0 Z" fill={GOLD} /><path d={`M0 -22 C-22 -52 ${Math.sin(p.frame / 5) * 5} -78 0 -104 C${8 + Math.sin(p.frame / 4) * 5} -74 22 -50 0 -22 Z`} fill={LIGHT} filter="url(#glow)" /></g></>,
  // The fee is named
  (p) => <><Sky {...p} moon={[560, 470, 200]} /><Tree x={1020} y={1130} h={900} o={0.85} /><Ground /><Person x={350} y={1100} h={690} who="drona" pose={p.frame > 195 ? "ask" : "stand"} /><Person x={740} y={1105} h={560} who="ekalavya" pose="kneel" flip bend={8} /></>,
  // The bow laid down, and the arrow that falls short
  (p) => <><Sky {...p} moon={[540, 480, 190]} /><Ground y={1000} /><Bow x={440} y={940} s={2.9} angle={82} /><Arrow x={interpolate(p.frame, [104, 150], [-20, 940], held)} y={interpolate(p.frame, [104, 118, 150], [720, 690, 985], held)} len={230} angle={interpolate(p.frame, [104, 118, 150], [-14, 8, 62], held)} /></>,
  // The question
  (p) => <><Sky {...p} moon={[455, 600, 225]} /><Hand x={505} y={790} s={3.7} thumb={0} /></>,
  // Teaser: the dice game
  (p) => <><Sky {...p} moon={[660, 480, 230]} /><Ground /><Person x={330} y={1085} h={600} who="yudhishthira" bend={interpolate(p.frame, [70, 100], [0, 9], held)} /><Person x={680} y={1070} h={520} who="draupadi" o={ramp(p.frame, 62, 82)} /><Dice frame={p.frame} from={12} x={560} y={1050} s={1.15} /></>,
];
