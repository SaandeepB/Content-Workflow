// The painted sheet every drawn scene sits on. Each episode has its own file in scenes/.
import { BLOCK, Inks } from "./Block";
import { Cut } from "./Paper";
import { SCROLL } from "./Scroll";
import { amba } from "./scenes/amba";
import { arrowInTheDark } from "./scenes/arrow-in-the-dark";
import { ashwatthamaIsDead } from "./scenes/ashwatthama-is-dead";
import { bharatasRefusal } from "./scenes/bharatas-refusal";
import { bhimasFoulBlow } from "./scenes/bhimas-foul-blow";
import { bhishmasSecret } from "./scenes/bhishmas-secret";
import { bhishmasVow } from "./scenes/bhishmas-vow";
import { draupadisQuestion } from "./scenes/draupadis-question";
import { elephantAtThePit } from "./scenes/elephant-at-the-pit";
import { ekalavyaThumb } from "./scenes/ekalavya-thumb";
import { karnaRefusesKrishna } from "./scenes/karna-refuses-krishna";
import { karnasWheel } from "./scenes/karnas-wheel";
import { kumbhakarnaFights } from "./scenes/kumbhakarna-fights";
import { marichasChoice } from "./scenes/marichas-choice";
import { nightAttack } from "./scenes/night-attack";
import { ramaAcceptsExile } from "./scenes/rama-accepts-exile";
import { ramaShootsVali } from "./scenes/rama-shoots-vali";
import { shalyasPromise } from "./scenes/shalyas-promise";
import { truthThatKilled } from "./scenes/truth-that-killed";
import { vibhishanaLeaves } from "./scenes/vibhishana-leaves";
import { vishvamitraStartsAgain } from "./scenes/vishvamitra-starts-again";
import { yakshaAtTheLake } from "./scenes/yaksha-at-the-lake";
import { yayatisYouth } from "./scenes/yayatis-youth";
import { yudhishthiraDog } from "./scenes/yudhishthira-dog";
import { draupadisJustice } from "./scenes/draupadis-justice";
import { gandharisCurse } from "./scenes/gandharis-curse";
import { heavenWithoutThem } from "./scenes/heaven-without-them";
import { karnasArmour } from "./scenes/karnas-armour";
import { karnasLie } from "./scenes/karnas-lie";
import { krishnaDances } from "./scenes/krishna-dances";
import { kuntiAndKarna } from "./scenes/kunti-and-karna";
import { lakshmanaLeavesSita } from "./scenes/lakshmana-leaves-sita";
import { theMiddleSon } from "./scenes/the-middle-son";
import { yudhishthiraDogPainted } from "./scenes/yudhishthira-dog-painted";
import { GOLD, LIGHT, type P, Puppets } from "./scenes/parts";

const art: Record<string, ((p: P) => React.ReactNode)[]> = {
  "ekalavya-thumb": ekalavyaThumb,
  "ashwatthama-is-dead": ashwatthamaIsDead,
  "draupadis-question": draupadisQuestion,
  "yaksha-at-the-lake": yakshaAtTheLake,
  "karna-refuses-krishna": karnaRefusesKrishna,
  "karnas-wheel": karnasWheel,
  "yudhishthira-dog": yudhishthiraDog,
  "rama-accepts-exile": ramaAcceptsExile,
  "rama-shoots-vali": ramaShootsVali,
  "vibhishana-leaves": vibhishanaLeaves,
  "bhishmas-vow": bhishmasVow,
  amba,
  "shalyas-promise": shalyasPromise,
  "kumbhakarna-fights": kumbhakarnaFights,
  "bharatas-refusal": bharatasRefusal,
  "bhishmas-secret": bhishmasSecret,
  "truth-that-killed": truthThatKilled,
  "bhimas-foul-blow": bhimasFoulBlow,
  "night-attack": nightAttack,
  "arrow-in-the-dark": arrowInTheDark,
  "marichas-choice": marichasChoice,
  "yayatis-youth": yayatisYouth,
  "elephant-at-the-pit": elephantAtThePit,
  "vishvamitra-starts-again": vishvamitraStartsAgain,
};

// Shadow puppets on a lit cloth. The cloth, curtain and stage are in Puppet.tsx and stand still while the scenes slide.
export const PuppetScene: React.FC<P & { id: string }> = ({ id, ...p }) => (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%" style={{ "--ink": "#2b100a", "--shade": "#5a2412", "--gold": "#f3c86a", "--light": "#fff0c4" } as React.CSSProperties}>
    <defs>
      <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a3415" /><stop offset=".3" stopColor="#4a160c" /></linearGradient>
      <linearGradient id="door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff0c4" stopOpacity=".9" /><stop offset="1" stopColor="#f3b04a" stopOpacity=".5" /></linearGradient>
      <radialGradient id="moon"><stop offset="0" stopColor="#fffbe6" /><stop offset=".7" stopColor="#ffe9a8" /><stop offset="1" stopColor="#f3b04a" /></radialGradient>
      <radialGradient id="halo"><stop offset="0" stopColor="#fff3cf" stopOpacity=".8" /><stop offset="1" stopColor="#fff3cf" stopOpacity="0" /></radialGradient>
      <radialGradient id="wrath"><stop offset="0" stopColor="#c2210f" stopOpacity=".75" /><stop offset="1" stopColor="#c2210f" stopOpacity="0" /></radialGradient>
      <filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      <filter id="cloth" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation="7" /><feOffset dx="13" dy="9" /><feComponentTransfer><feFuncA type="linear" slope=".38" /></feComponentTransfer><feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge></filter>
    </defs>
    <g filter="url(#cloth)"><g transform="translate(0 400)"><Puppets.Provider value="rods">{art[id]?.[p.index]?.(p)}</Puppets.Provider></g></g>
  </svg>
);

// Painted on the scroll in Scroll.tsx. Every gold or light outline becomes ink.
export const ScrollScene: React.FC<P & { id: string }> = ({ id, ...p }) => (
  <svg className="scroll" viewBox="0 0 1080 1920" width="100%" height="100%" style={{ "--ink": SCROLL.ink, "--shade": "#8c5a34", "--gold": SCROLL.mustard, "--light": "#fff3d2" } as React.CSSProperties}>
    <style>{`.scroll [stroke="${GOLD}"], .scroll [stroke="${LIGHT}"] { stroke: ${SCROLL.ink}; stroke-opacity: 1 } .scroll .grey > g { fill: #8f9aa6 }`}</style>
    <defs>
      <linearGradient id="door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff3d2" /><stop offset="1" stopColor={SCROLL.mustard} /></linearGradient>
      <radialGradient id="moon"><stop offset="0" stopColor="#fff8e2" /><stop offset="1" stopColor="#f3cf7e" /></radialGradient>
      <radialGradient id="halo"><stop offset="0" stopColor="#f3b83f" stopOpacity=".75" /><stop offset="1" stopColor="#f3b83f" stopOpacity="0" /></radialGradient>
      <radialGradient id="wrath"><stop offset="0" stopColor={SCROLL.madder} stopOpacity=".7" /><stop offset="1" stopColor={SCROLL.madder} stopOpacity="0" /></radialGradient>
      <pattern id="motif" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M4.5 1.8 L6 4.5 L4.5 7.2 L3 4.5 Z" fill="#fff3d2" opacity=".6" /><circle cx="0" cy="0" r="1" fill="#2b1a12" opacity=".45" /><circle cx="9" cy="0" r="1" fill="#2b1a12" opacity=".45" /><circle cx="0" cy="9" r="1" fill="#2b1a12" opacity=".45" /><circle cx="9" cy="9" r="1" fill="#2b1a12" opacity=".45" /></pattern>
      <filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      <filter id="hand" x="0" y="0" width="1" height="1"><feTurbulence type="fractalNoise" baseFrequency="0.022" numOctaves="2" seed="4" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="5" /></filter>
    </defs>
    <g filter="url(#hand)"><g transform="translate(0 70)"><Puppets.Provider value="scroll">{art[id]?.[p.index]?.(p)}</Puppets.Provider></g></g>
  </svg>
);

// Cut from paper. The hall behind is in Paper.tsx.
export const PaperScene: React.FC<P & { id: string }> = ({ id, ...p }) => <svg viewBox="0 0 1080 1920" width="100%" height="100%"><defs><Cut /></defs>{art[id]?.[p.index]?.(p)}</svg>;

// Printed from a carved block. The paper and the worn ink are in Block.tsx.
export const BlockScene: React.FC<P & { id: string }> = ({ id, ...p }) => (
  <svg className="block" viewBox="0 0 1080 1920" width="100%" height="100%"><Inks /><g filter="url(#carve)"><g clipPath="url(#plate)">{art[id]?.[p.index]?.(p)}</g><rect x={36} y={566} width={1008} height={1322} fill="none" stroke={BLOCK.ink} strokeWidth={20} /></g></svg>
);

// Whole pictures made from SB's own characters, chosen by `art` in topics.json. They fill the frame and bring their own paper.
const painted: Record<string, ((p: P) => React.ReactNode)[]> = { "draupadis-justice": draupadisJustice, "gandharis-curse": gandharisCurse, "heaven-without-them": heavenWithoutThem, "karnas-armour": karnasArmour, "karnas-lie": karnasLie, "krishna-dances": krishnaDances, "kunti-and-karna": kuntiAndKarna, "lakshmana-leaves-sita": lakshmanaLeavesSita, "the-middle-son": theMiddleSon, "yudhishthira-dog-painted": yudhishthiraDogPainted };

export const Placeholder: React.FC<P & { id: string }> = ({ id, ...p }) => painted[id]?.[p.index] ? <>{painted[id][p.index](p)}</> : (
  <svg viewBox="0 0 1080 1920" width="100%" height="100%">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0a1338" /><stop offset=".35" stopColor="#1b2f6b" /><stop offset=".58" stopColor="#24386f" /><stop offset="1" stopColor="#060b1f" /></linearGradient>
      <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#101c47" /><stop offset=".3" stopColor="#070d24" /></linearGradient>
      <linearGradient id="door" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f3d58c" stopOpacity=".85" /><stop offset="1" stopColor="#b98a3c" stopOpacity=".35" /></linearGradient>
      <radialGradient id="moon"><stop offset="0" stopColor="#fbe9b7" /><stop offset=".7" stopColor="#e3bd6d" /><stop offset="1" stopColor="#b98a3c" /></radialGradient>
      <radialGradient id="halo"><stop offset="0" stopColor="#e3bd6d" stopOpacity=".55" /><stop offset="1" stopColor="#e3bd6d" stopOpacity="0" /></radialGradient>
      <filter id="glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
      <filter id="brush" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .03" numOctaves={3} seed={p.index} /><feDisplacementMap in="SourceGraphic" scale={13} xChannelSelector="R" yChannelSelector="G" /></filter>
      <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9 .35" numOctaves={2} seed={3} /><feColorMatrix values="0 0 0 0 .95  0 0 0 0 .85  0 0 0 0 .6  .55 0 0 0 -.2" /></filter>
    </defs>
    <rect width={1080} height={1920} fill="url(#sky)" />
    <g filter="url(#brush)"><g transform="translate(0 150)">{art[id]?.[p.index]?.(p)}</g></g>
    <rect width={1080} height={1920} filter="url(#grain)" opacity={0.3} />
  </svg>
);
