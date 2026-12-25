// Figures and scenery shared by every episode: navy night, gold outlines.
import { createContext, useContext } from "react";
import { interpolate, random, useCurrentFrame } from "remotion";

// A look can change these four; without one they are the night colours.
export const GOLD = "var(--gold, #d8b062)";
export const LIGHT = "var(--light, #f6e2a8)";
export const INK = "var(--ink, #070d24)";
export const SHADE = "var(--shade, #0b1536)";

// Set in the shadow-puppet look: figures are painted leather, with pierced patterns and eyes. "rods" also shows the stick each one is held up by.
// "scroll" is the painted-scroll look: the same faces, inked, in patterned cloth.
export const Puppets = createContext<"rods" | "plain" | "scroll" | null>(null);
const LEATHER = "#a9623a", OCHRE = "#cd8f4f";

export type P = { index: number; frame: number; length: number };

export type Who = "drona" | "arjuna" | "ekalavya" | "prince" | "clay" | "karna" | "krishna" | "yudhishthira" | "bhima" | "twin" | "duryodhana" | "kunti" | "adhiratha" | "radha" | "child" | "draupadi" | "dussasana" | "bhishma" | "vikarna" | "nakula" | "madri" | "yaksha" | "ashwatthama" | "dhrishtadyumna" | "abhimanyu" | "indra" | "dharma" | "rama" | "dasaratha" | "kaikeyi" | "bharat" | "vali" | "sugriva" | "tara" | "ruma" | "angad" | "vanar" | "ravana" | "vibhishana" | "sita" | "shantanu" | "devavrata" | "satyavati" | "fisherman" | "minister" | "amba" | "ambika" | "ambalika" | "salwa" | "kasi" | "teacher" | "brother" | "shiva" | "warrior" | "shalya";
export type Pose = "stand" | "draw" | "slung" | "refuse" | "ask" | "kneel" | "pray";

const LOOK: Record<Who, { robe: string; torso: string; skin: string; hair: string; edge: string; crown?: string; veil?: string }> = {
  drona: { robe: "#e6dfcc", torso: "#d3cab3", skin: INK, hair: "#fbf7ea", edge: GOLD }, // white robes, white hair and beard
  arjuna: { robe: "#2c55b8", torso: INK, skin: INK, hair: INK, edge: GOLD, crown: GOLD }, // blue and gold, crowned
  ekalavya: { robe: INK, torso: INK, skin: INK, hair: "#2a1a12", edge: LIGHT }, // black clothing, matted locks
  prince: { robe: SHADE, torso: SHADE, skin: SHADE, hair: SHADE, edge: GOLD },
  karna: { robe: "#a63a24", torso: INK, skin: INK, hair: INK, edge: LIGHT, crown: "#e8893a" }, // the red and orange of the sun
  krishna: { robe: "#e9b531", torso: "#2f66b0", skin: "#2f66b0", hair: INK, edge: GOLD, crown: GOLD }, // yellow robes, blue skin (MB-05-094-002g)
  yudhishthira: { robe: "#dfe6ee", torso: INK, skin: INK, hair: INK, edge: GOLD, crown: GOLD },
  bhima: { robe: "#2f7f86", torso: INK, skin: INK, hair: INK, edge: GOLD, crown: GOLD },
  twin: { robe: "#4b5fc9", torso: INK, skin: INK, hair: INK, edge: GOLD, crown: GOLD },
  duryodhana: { robe: "#5d2c78", torso: INK, skin: INK, hair: INK, edge: GOLD, crown: "#b9853a" },
  kunti: { robe: "#c9d3ea", torso: "#9fb0d6", skin: INK, hair: INK, edge: GOLD, veil: "#c9d3ea" },
  adhiratha: { robe: "#8f7350", torso: INK, skin: INK, hair: INK, edge: GOLD },
  radha: { robe: "#b5673c", torso: "#99532f", skin: INK, hair: INK, edge: GOLD, veil: "#b5673c" },
  draupadi: { robe: "#c8387a", torso: "#a92b66", skin: INK, hair: INK, edge: LIGHT, veil: "#150d1c" }, // always fully robed; long loose hair
  dussasana: { robe: "#5e2230", torso: INK, skin: INK, hair: INK, edge: GOLD, crown: "#94602f" },
  bhishma: { robe: "#aeb9d4", torso: "#8f9cbd", skin: INK, hair: "#fbf7ea", edge: GOLD },
  vikarna: { robe: "#3c9c86", torso: INK, skin: INK, hair: INK, edge: LIGHT, crown: GOLD },
  nakula: { robe: "#9a78e0", torso: INK, skin: INK, hair: INK, edge: LIGHT, crown: GOLD },
  madri: { robe: "#e2a9bd", torso: "#c4849c", skin: INK, hair: INK, edge: GOLD, veil: "#e2a9bd" },
  yaksha: { robe: "#a8401a", torso: "#d9772a", skin: "#d9772a", hair: INK, edge: LIGHT, crown: "#f0a03c" }, // "looking like fire or the Sun" (MB-03-311-002a)
  ashwatthama: { robe: "#7f9c3c", torso: INK, skin: INK, hair: INK, edge: LIGHT },
  dhrishtadyumna: { robe: "#40507e", torso: INK, skin: INK, hair: INK, edge: GOLD, crown: "#8d99bd" },
  abhimanyu: { robe: "#6fa3e8", torso: INK, skin: INK, hair: INK, edge: LIGHT, crown: GOLD }, // Arjuna's son, in a lighter blue
  indra: { robe: "#f3ecd9", torso: "#e9c46a", skin: "#e9c46a", hair: INK, edge: LIGHT, crown: LIGHT },
  dharma: { robe: "#fdf6df", torso: "#fbe9b7", skin: "#fbe9b7", hair: INK, edge: "#b98a3c", crown: GOLD }, // the god of righteousness
  rama: { robe: "#e8893a", torso: "#2f7f9e", skin: "#2f7f9e", hair: INK, edge: LIGHT, crown: GOLD },
  dasaratha: { robe: "#8a2f3d", torso: "#6d2431", skin: INK, hair: "#fbf7ea", edge: GOLD, crown: GOLD },
  kaikeyi: { robe: "#2f8f6b", torso: "#23704f", skin: INK, hair: INK, edge: LIGHT, veil: "#2f8f6b" },
  bharat: { robe: "#d9b13a", torso: "#3f8fa3", skin: "#3f8fa3", hair: INK, edge: LIGHT, crown: GOLD },
  vali: { robe: "#9c2f2a", torso: "#8a5a2c", skin: "#8a5a2c", hair: "#8a5a2c", edge: LIGHT, crown: GOLD },
  sugriva: { robe: "#3a6a4a", torso: "#a9763c", skin: "#a9763c", hair: "#a9763c", edge: GOLD },
  tara: { robe: "#8e4fb0", torso: "#74409a", skin: "#a9763c", hair: INK, edge: LIGHT, veil: "#8e4fb0" },
  ruma: { robe: "#d9824a", torso: "#b5673c", skin: "#a9763c", hair: INK, edge: LIGHT, veil: "#d9824a" },
  angad: { robe: "#d9b13a", torso: "#a9763c", skin: "#a9763c", hair: "#a9763c", edge: LIGHT },
  vanar: { robe: "#26386f", torso: "#7a5530", skin: "#7a5530", hair: "#7a5530", edge: GOLD },
  ravana: { robe: "#7a1626", torso: "#39415a", skin: "#39415a", hair: INK, edge: GOLD, crown: "#d99a2e" },
  vibhishana: { robe: "#d5dbe8", torso: "#56688f", skin: "#56688f", hair: INK, edge: LIGHT, crown: GOLD },
  sita: { robe: "#e8c04a", torso: "#c7982e", skin: INK, hair: INK, edge: LIGHT, veil: "#e8c04a" },
  shantanu: { robe: "#2e6f6a", torso: "#23544f", skin: INK, hair: "#aeb4c4", edge: GOLD, crown: GOLD },
  devavrata: { robe: "#aeb9d4", torso: "#8f9cbd", skin: INK, hair: INK, edge: LIGHT, crown: GOLD }, // the young Bhishma, in the same robes as the old one
  satyavati: { robe: "#4fb3c8", torso: "#2f8299", skin: INK, hair: INK, edge: LIGHT, veil: "#4fb3c8" },
  fisherman: { robe: "#6d7f3a", torso: INK, skin: INK, hair: INK, edge: GOLD },
  minister: { robe: "#a08a5a", torso: "#7c693f", skin: INK, hair: "#fbf7ea", edge: GOLD },
  amba: { robe: "#c8483f", torso: "#9e332c", skin: INK, hair: INK, edge: LIGHT, veil: "#c8483f" },
  ambika: { robe: "#d9a441", torso: "#b5832c", skin: INK, hair: INK, edge: GOLD, veil: "#d9a441" },
  ambalika: { robe: "#8c6fd0", torso: "#6d52ad", skin: INK, hair: INK, edge: GOLD, veil: "#8c6fd0" },
  salwa: { robe: "#4f8a3c", torso: INK, skin: INK, hair: INK, edge: LIGHT, crown: GOLD },
  kasi: { robe: "#7a3a7a", torso: "#5c2a5e", skin: INK, hair: "#e9e2d0", edge: GOLD, crown: GOLD }, // Amba's father
  teacher: { robe: "#8a5a2c", torso: "#6b431f", skin: INK, hair: "#f3ecd9", edge: GOLD }, // Bhishma's teacher: deer-skins and matted locks (MB-05-179-003a)
  brother: { robe: "#2f8f8a", torso: INK, skin: INK, hair: INK, edge: LIGHT, crown: GOLD },
  shiva: { robe: "#b5642a", torso: "#7d93b5", skin: "#7d93b5", hair: INK, edge: LIGHT },
  warrior: { robe: "#c8483f", torso: INK, skin: INK, hair: INK, edge: LIGHT, crown: GOLD }, // Amba reborn, in her colour
  shalya: { robe: "#3f6f3a", torso: INK, skin: INK, hair: INK, edge: LIGHT, crown: GOLD },
  child: { robe: "#a63a24", torso: INK, skin: INK, hair: INK, edge: LIGHT },
  clay: { robe: "#8a6840", torso: "#8a6840", skin: "#8a6840", hair: "#a37e50", edge: LIGHT },
};

export const Crown: React.FC<{ fill?: string }> = ({ fill = GOLD }) => (
  <path d="M-6 0 L-7 -7.5 L-3.3 -4.3 L0 -13.5 L3.3 -4.3 L7 -7.5 L6 0 C3 -1.5 -3 -1.5 -6 0 Z" fill={fill} stroke={LIGHT} strokeWidth={0.5} strokeLinejoin="round" />
);

const LOCKS = ["M-4 -95 C-10 -90 -9 -80 -13 -66", "M-5 -93 C-8 -86 -7 -76 -9 -62", "M4 -95 C10 -90 9 -80 13 -66", "M5 -93 C8 -86 7 -76 9 -62", "M-3 -96 C-7 -92 -6.5 -84 -5.5 -70", "M3 -96 C7 -92 6.5 -84 5.5 -70"];

export const Person: React.FC<{ x: number; y: number; h: number; who: Who; pose?: Pose; draw?: number; bend?: number; flip?: boolean; o?: number; bare?: boolean; kneel?: boolean }> = ({ x, y, h, who, pose = "stand", draw = 0, bend = 0, flip, o = 1, bare, kneel }) => {
  // Drawn 100 units tall with the feet at the origin, facing right. `draw` pulls the bowstring from 0 to 1.
  const down = kneel || pose === "kneel";
  const puppet = useContext(Puppets), scroll = puppet === "scroll", tan = scroll ? OCHRE : LEATHER, sway = (scroll ? 0.7 : 1.3) * Math.sin(useCurrentFrame() / 10 + x / 90);
  const look = LOOK[who], c = puppet ? { ...look, skin: look.skin === INK ? tan : look.skin, torso: look.torso === INK ? tan : look.torso } : look, old = who === "drona" || who === "dasaratha" || who === "clay" || who === "bhishma" || who === "shantanu" || who === "minister" || who === "kasi" || who === "teacher", grip = 22 - 13 * draw, royal = !!c.crown;
  const limb = (d: string) => <g fill="none" strokeLinecap="round"><path d={d} strokeWidth={4.2} /><path d={d} strokeWidth={2.8} stroke={old || c.veil ? c.torso : c.skin} /></g>;
  return (
    <g transform={`translate(${x} ${y}) scale(${((flip ? -1 : 1) * h) / 100} ${h / 100})${puppet ? ` rotate(${sway})` : ""}`} stroke={c.edge} strokeWidth={0.7} strokeLinejoin="round" opacity={o}>
      {puppet === "rods" ? <path d="M0 -4 V80" stroke="#4a1a0c" strokeWidth={1.7} /> : null}
      {pose === "slung" ? <g fill="none" transform="rotate(24 0 -66)"><path d="M-7 -104 C-20 -88 -20 -44 -7 -28" strokeWidth={1.7} /><path d="M-7 -104 L-7 -28" strokeWidth={0.4} /></g> : null}
      {down ? (
        <path d="M-24 0 C-25 -9 -16 -13 -9 -31 L9 -31 C13 -22 21 -15 19 0 Z" fill={c.robe} />
      ) : (
        <>
          <path d="M-15 0 C-14 -22 -11 -40 -9 -48 L9 -48 C11 -40 14 -22 16 0 Z" fill={c.robe} />
          {royal ? <path d="M-14.6 -5 C-5 -2.5 6 -2.5 15.5 -5 M1 -47 C4 -30 3 -15 5 -3" fill="none" strokeWidth={1.5} /> : null}
          {old ? <path d="M-4 -46 C-6 -30 -7 -15 -8 -2 M4 -46 C6 -30 7 -15 8 -2" fill="none" strokeWidth={0.5} opacity={0.7} /> : null}
        </>
      )}
      {scroll ? <g stroke="none"><path d={down ? "M-24 0 C-25 -9 -16 -13 -9 -31 L9 -31 C13 -22 21 -15 19 0 Z" : "M-15 0 C-14 -22 -11 -40 -9 -48 L9 -48 C11 -40 14 -22 16 0 Z"} fill="url(#motif)" /><path d={down ? "M-23 -2.4 C-8 0 6 0 18 -2.4" : "M-14.4 -2.6 C-5 -0.4 6 -0.4 15.4 -2.6"} fill="none" stroke="#e2ae3f" strokeWidth={3} /></g> : puppet ? <path d={down ? "M-20 -3.6 C-8 -1.6 6 -1.6 16 -3.6" : "M-12.6 -9 C-5 -6.6 6 -6.6 13.4 -9 M-11.8 -13.6 C-5 -11.2 6 -11.2 12.6 -13.6"} fill="none" stroke={LIGHT} strokeWidth={1.25} strokeDasharray="0.1 2.5" strokeLinecap="round" /> : null}
      <g transform={`translate(0 ${down ? 17 : 0}) rotate(${bend} 0 -48)`}>
        <path d="M-9.5 -46 C-12 -60 -12 -72 -7 -78 C-3 -80.5 3 -80.5 7 -78 C12 -72 12 -60 9.5 -46 Z" fill={c.torso} />
        <path d="M-9 -74 C-3 -62 4 -54 10 -47" fill="none" strokeWidth={1.1} />
        {royal ? <path d="M-9.7 -48 L9.7 -48 M-6 -78 C-3 -72 3 -72 6 -78" fill="none" strokeWidth={2} /> : null}
        <path d="M-2.6 -79 L-2.4 -84 L2.4 -84 L2.6 -79" fill={c.skin} />
        <ellipse cx={0} cy={-90} rx={5.6} ry={7} fill={c.skin} />
        {old ? (
          <g fill={c.hair} strokeWidth={0.5}>
            {royal ? null : <circle cx={0} cy={-100} r={2.7} />}
            <path d="M-6 -87 C-7.4 -100 7.4 -100 6 -87 C5.6 -92 4 -95 0 -95.2 C-4 -95 -5.6 -92 -6 -87 Z" />
            <path d="M-5.9 -87 C-5 -84.5 -3 -85.4 0 -85.4 C3 -85.4 5 -84.5 5.9 -87 C6.6 -79 3.6 -72 0 -66 C-3.6 -72 -6.6 -79 -5.9 -87 Z" />
          </g>
        ) : null}
        {who === "rama" || who === "bharat" || who === "shiva" || ((who === "vibhishana" || who === "devavrata") && bare) || (puppet && royal && !old) ? <g fill={INK} strokeWidth={0.6}>{bare ? <circle cx={0} cy={-99.5} r={3.3} /> : null}<path d="M-5.4 -84 C-8.5 -88 -8 -99 0 -99 C8 -99 8.5 -88 5.4 -84 C6 -90 4.4 -94 0 -94.4 C-4.4 -94 -6 -90 -5.4 -84 Z" /></g> : null}
        {who === "fisherman" ? <path d="M-7.4 -91 C-9.5 -98 -5 -101.5 0 -101.5 C5 -101.5 9.5 -98 7.4 -91 C4 -94 -4 -94 -7.4 -91 Z M-7 -94 C-2 -98 3 -98 7.5 -95" fill="#c8553d" strokeWidth={0.6} /> : null}
        {who === "ekalavya" ? (
          <g fill="none" strokeLinecap="round">
            <path d="M-5.8 -89 C-6.5 -100 6.5 -100 5.8 -89 C4 -94 -4 -94 -5.8 -89 Z" fill={c.hair} strokeWidth={0.5} />
            {LOCKS.map((d) => <g key={d}><path d={d} strokeWidth={2.7} strokeOpacity={0.75} /><path d={d} strokeWidth={1.9} stroke={c.hair} /></g>)}
          </g>
        ) : null}
        {royal && !bare ? <g transform="translate(0 -92.5)"><Crown fill={c.crown} /></g> : null}
        {who === "krishna" ? <g transform="translate(3 -103) rotate(16)"><path d="M0 0 C-5 -6 -4 -14 0 -18 C4 -14 5 -6 0 0 Z" fill="#1f8a7a" strokeWidth={0.5} /><ellipse cx={0} cy={-11} rx={2} ry={2.8} fill="#1b2f8f" stroke={LIGHT} strokeWidth={0.5} /></g> : null}
        {who === "yaksha" ? <g stroke="none"><ellipse cx={-2.3} cy={-90.5} rx={1.7} ry={1.2} fill="#fffbe0" /><ellipse cx={2.3} cy={-90.5} rx={1.7} ry={1.2} fill="#fffbe0" /><circle cx={-2.3} cy={-90.5} r={0.6} fill="#8c1c0c" /><circle cx={2.3} cy={-90.5} r={0.6} fill="#8c1c0c" /></g> : null}
        {c.veil ? <path d="M-6.2 -84 C-9 -102 9 -102 6.2 -84 C9 -72 13 -62 13 -46 L8 -46 C8.5 -60 7 -72 5 -84 C4.5 -95 -4.5 -95 -5 -84 C-7 -72 -8.5 -60 -8 -46 L-13 -46 C-13 -62 -9 -72 -6.2 -84 Z" fill={c.veil} strokeWidth={0.6} /> : null}
        {puppet && c.veil ? <path d="M-5.2 -87 C-5 -96.5 5 -96.5 5.2 -87 C3.4 -92.6 -1 -93.6 -5.2 -87 Z" fill={INK} stroke="none" /> : null}
        {scroll ? <g strokeWidth={0.6}><path d="M5 -94 C7 -92 9.8 -89.6 8.8 -88.6 L5.1 -88 Z" fill={c.skin} /><path d="M-2.4 -91 C0.4 -94.6 4.4 -94.2 6 -91.4 C3.8 -88.8 0.4 -88.8 -2.4 -91 Z" fill="#fffaf0" stroke="#2b1a12" strokeWidth={0.7} /><circle cx={2.5} cy={-91.4} r={1.35} fill="#2b1a12" stroke="none" /><path d="M-2.4 -95 C1 -97 4.4 -96.6 6 -95" fill="none" stroke="#2b1a12" strokeWidth={0.9} strokeLinecap="round" /><path d="M2.4 -86 C3.6 -85.2 4.8 -85.3 5.6 -86" fill="none" stroke="#a8321f" strokeWidth={1.2} strokeLinecap="round" />{royal && !old ? <path d="M1 -87.2 C3 -88.8 5.2 -88.4 7.4 -85.8" fill="none" stroke="#2b1a12" strokeWidth={1} strokeLinecap="round" /> : null}<path d="M-6 -75.5 C-3 -68.5 3 -68.5 6 -75.5" fill="none" stroke="#e2ae3f" strokeWidth={1.8} /></g> : puppet ? <g strokeWidth={0.5}><path d="M5 -93 C6.6 -91.4 8.2 -89.8 7.5 -88.9 L5.1 -88.2 Z" fill={c.skin} /><path d="M-1.2 -91 C1 -93.4 4 -93.2 5.2 -91.2 C3.6 -89.8 1 -89.7 -1.2 -91 Z" fill="#fff6dc" stroke={INK} strokeWidth={0.55} /><circle cx={2.5} cy={-91.4} r={1} fill="#1a0a08" stroke="none" /><path d="M-1.4 -94 C1.2 -95.7 4 -95.4 5.3 -94.1" fill="none" stroke={INK} strokeWidth={0.8} strokeLinecap="round" /><path d="M2.6 -86.4 C3.6 -85.8 4.6 -85.9 5.4 -86.5" fill="none" stroke="#7a1410" strokeWidth={0.9} strokeLinecap="round" />{royal && !old ? <path d="M1.4 -87.4 C3 -88.6 5 -88.4 6.6 -86.6" fill="none" stroke={INK} strokeWidth={0.9} strokeLinecap="round" /> : null}<path d="M-6 -75.5 C-3 -68.5 3 -68.5 6 -75.5" fill="none" stroke={LIGHT} strokeWidth={1.1} strokeDasharray="0.1 2" strokeLinecap="round" /></g> : null}
        {pose === "draw" ? (
          <>
            {limb(`M-8 -73 L${-10 - 7 * draw} -66 L${grip - 1} -70`)}
            {limb("M8 -73 L23 -70")}
            <g fill="none">
              <path d={`M${22 - 2 * draw} -101 C35 -88 35 -52 ${22 - 2 * draw} -39`} strokeWidth={1.7} />
              <path d={`M${22 - 2 * draw} -101 L${grip} -70 L${22 - 2 * draw} -39`} strokeWidth={0.5} />
              {draw > 0.05 ? <path d={`M${grip} -70 L${grip + 28} -70 m-3.5 -1.7 l3.5 1.7 l-3.5 1.7`} stroke={LIGHT} strokeWidth={0.9} /> : null}
            </g>
            {who === "arjuna" ? <path d="M12.5 -74.5 L13 -69.3" strokeWidth={1.6} /> : null}
          </>
        ) : pose === "refuse" ? (
          <>{limb("M-8 -72 C-14 -62 -12 -54 -9 -48")}{limb("M8 -73 L16 -62 L20 -77")}<ellipse cx={20.5} cy={-81} rx={2.2} ry={3.6} fill={c.skin} /></>
        ) : pose === "ask" ? (
          <>{limb("M-8 -72 C-14 -62 -12 -54 -9 -48")}{limb("M8 -73 L14 -60 L25 -64")}{who === "arjuna" ? <path d="M9.5 -66 L13.5 -68" strokeWidth={1.6} /> : null}</>
        ) : pose === "kneel" || pose === "pray" ? (
          <>{limb("M-7 -73 L-3 -59 L11 -65")}{limb("M8 -73 L10 -59 L13 -65")}<path d="M11 -64 C11 -70 13 -73 14.5 -74 C16 -71 16 -67 14.5 -63 Z" fill={c.skin} /></>
        ) : (
          limb("M-8 -72 C-15 -62 -12 -56 -3 -55")
        )}
      </g>
    </g>
  );
};

export const Arrow: React.FC<{ x: number; y: number; len: number; angle: number; o?: number; trail?: number }> = ({ x, y, len, angle, o = 1, trail = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`} stroke={LIGHT} fill={LIGHT} opacity={o}>
    {trail > 0 ? <line x1={-len - 420 * trail} y1={0} x2={-len} y2={0} strokeWidth={9} stroke={GOLD} opacity={0.45 * trail} /> : null}
    <line x1={-len} y1={0} x2={-10} y2={0} strokeWidth={7} />
    <path d="M0 0 L-32 -12 L-25 0 L-32 12 Z" />
    <path d={`M${-len} 0 l-22 -15 l32 0 l20 15 l-20 15 l-32 0 Z`} fill={GOLD} stroke="none" />
  </g>
);

export const Tree: React.FC<{ x: number; y: number; h: number; o?: number }> = ({ x, y, h, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${h / 100})`} fill={INK} opacity={o}>
    <path d="M-3.4 0 C-2 -30 -3 -50 -9 -66 L-6 -67 C-2 -58 0 -54 1 -48 C3 -58 7 -64 11 -68 L13 -66 C6 -54 3 -30 5 0 Z" />
    {[[-14, -74, 17, 12], [10, -78, 20, 14], [-2, -90, 18, 12], [-24, -66, 11, 7], [24, -68, 12, 8]].map(([cx, cy, rx, ry], i) => (
      <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={ry} stroke={GOLD} strokeOpacity={0.25} strokeWidth={0.4} />
    ))}
  </g>
);

const THUMB = "M31 -33 C38 -36 44 -45 49 -56 C53 -66 66 -63 65 -50 C63 -32 53 -13 39 1";

export const Hand: React.FC<{ x: number; y: number; s: number; thumb: number }> = ({ x, y, s, thumb }) => (
  // The palm of a right hand. `thumb` is 1 while it is there and 0 once only its outline is left.
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={GOLD} strokeWidth={1.4} fill={SHADE} strokeLinejoin="round" strokeLinecap="round">
    <defs>
      <linearGradient id="thumb" gradientUnits="userSpaceOnUse" x1="31" y1="-12" x2="57" y2="-56"><stop offset="0" stopColor={SHADE} /><stop offset=".3" stopColor="#8a6f3f" /><stop offset=".65" stopColor={LIGHT} /><stop offset="1" stopColor="#fff6d8" /></linearGradient>
    </defs>
    <rect x={-32} y={-103} width={13} height={62} rx={6.5} transform="rotate(-10 -25 -46)" />
    <rect x={-17} y={-121} width={15} height={78} rx={7.5} transform="rotate(-4 -9 -46)" />
    <rect x={-0.5} y={-127} width={15.5} height={84} rx={7.7} transform="rotate(1 7 -46)" />
    <rect x={16} y={-117} width={15} height={74} rx={7.5} transform="rotate(7 23 -46)" />
    <path d="M-34 -50 C-37 -28 -31 -4 -19 16 L-19 62 L19 62 L19 20 C28 15 35 8 39 1 L31 -33 C32 -40 32 -46 31 -52 C20 -57 -22 -57 -34 -50 Z" stroke="none" />
    <path d="M-34 -52 C-37 -28 -31 -4 -19 16 L-19 62 M19 62 L19 20 C28 15 35 8 39 1 M31 -33 C32 -40 32 -46 31 -52" fill="none" />
    <path d="M-29 -28 C-14 -38 6 -38 24 -46 M-28 -14 C-12 -16 8 -22 25 -33 M25 -33 C9 -26 2 -6 5 16" fill="none" strokeWidth={0.9} opacity={0.55} />
    <path d="M31 -33 C34 -22 37 -10 39 1" fill="none" opacity={1 - thumb} />
    <path d={THUMB} fill="none" strokeDasharray="4 4" opacity={(1 - thumb) * 0.9} />
    <g opacity={thumb}>
      <path d={`${THUMB} L25 8 L22 -28 Z`} fill="url(#thumb)" stroke="none" />
      <path d={THUMB} fill="none" stroke={LIGHT} filter="url(#glow)" />
    </g>
  </g>
);

export const Dog: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={INK} stroke={GOLD} strokeWidth={1.2} strokeLinejoin="round">
    <path d="M-62 0 L-58 -34 C-66 -46 -64 -58 -54 -62 C-66 -70 -78 -84 -80 -100 C-70 -86 -58 -76 -46 -70 C-22 -74 8 -72 26 -80 C34 -92 40 -104 50 -108 L48 -122 L60 -112 C68 -112 74 -108 78 -102 L100 -100 L98 -94 L80 -91 L96 -82 L92 -77 L72 -80 C64 -70 56 -60 50 -48 L50 0 L42 0 L38 -36 C16 -32 -14 -32 -36 -38 L-44 -22 L-46 0 L-53 0 L-51 -24 L-54 0 Z" />
  </g>
);

export const Bow: React.FC<{ x: number; y: number; s: number; angle: number }> = ({ x, y, s, angle }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${s})`} fill="none" stroke={GOLD}>
    <path d="M0 -100 C14 -92 12 -70 24 -44 C32 -22 32 22 24 44 C12 70 14 92 0 100" strokeWidth={6} strokeLinecap="round" />
    <path d="M0 -100 L0 100" strokeWidth={1.3} stroke={LIGHT} />
  </g>
);

export const Gate: React.FC = () => (
  <g fill={SHADE} stroke={GOLD} strokeWidth={3}>
    <path d="M250 1130 V560 H330 C330 420 440 380 540 270 C640 380 750 420 750 560 H830 V1130 H700 V700 C700 610 610 570 540 500 C470 570 380 610 380 700 V1130 Z" />
    <path d="M210 1130 V520 H280 V1130 Z M800 1130 V520 H870 V1130 Z" />
    <path d="M204 520 L245 440 L286 520 Z M794 520 L835 440 L876 520 Z" />
    <path d="M380 1130 V700 C380 610 470 570 540 500 C610 570 700 610 700 700 V1130 Z" fill="url(#door)" stroke="none" />
  </g>
);

export const Sky: React.FC<{ index: number; frame: number; moon?: [number, number, number] }> = ({ index, frame, moon = [540, 560, 250] }) => (
  <g>
    <circle cx={moon[0]} cy={moon[1]} r={moon[2] * 2.3} fill="url(#halo)" />
    <circle cx={moon[0]} cy={moon[1]} r={moon[2]} fill="url(#moon)" />
    <circle cx={moon[0]} cy={moon[1]} r={moon[2] + 26} fill="none" stroke={GOLD} strokeWidth={2} strokeDasharray="2 15" opacity={0.8} transform={`rotate(${frame * 0.05} ${moon[0]} ${moon[1]})`} />
    {Array.from({ length: 46 }, (_, i) => {
      const y = ((random(`y${index}-${i}`) * 1400 - frame * (0.15 + 0.3 * random(`v${i}`)) + 1400) % 1400) - 150;
      return <circle key={i} cx={random(`x${index}-${i}`) * 1080} cy={y} r={1.5 + 2.8 * random(`r${i}`)} fill={LIGHT} opacity={0.2 + 0.45 * Math.abs(Math.sin(frame / 34 + i))} />;
    })}
  </g>
);

export const Ground: React.FC<{ y?: number }> = ({ y = 1080 }) => (
  <g>
    <path d={`M0 ${y} C260 ${y - 46} 520 ${y + 34} 780 ${y - 12} C900 ${y - 34} 1000 ${y - 10} 1080 ${y - 22} V1920 H0 Z`} fill="url(#ground)" stroke={GOLD} strokeOpacity={0.55} strokeWidth={3} />
  </g>
);

export const held = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// 0 before `from`, 1 after `to`.
export const ramp = (frame: number, from: number, to: number) => interpolate(frame, [from, to], [0, 1], held);

// The rising sun, Karna's sign in the pictures.
export const Sun: React.FC<{ x: number; y: number; r: number; frame: number; red?: number }> = ({ x, y, r, frame, red = 0 }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.2} fill="url(#halo)" />
    <g transform={`rotate(${frame * 0.06} ${x} ${y})`} stroke={GOLD} strokeWidth={4} strokeLinecap="round" opacity={0.75}>
      {Array.from({ length: 28 }, (_, i) => { const a = (i * Math.PI) / 14, far = i % 2 ? 1.2 : 1.32; return <line key={i} x1={x + Math.cos(a) * r * 1.09} y1={y + Math.sin(a) * r * 1.09} x2={x + Math.cos(a) * r * far} y2={y + Math.sin(a) * r * far} />; })}
    </g>
    <circle cx={x} cy={y} r={r} fill="url(#moon)" />
    <circle cx={x} cy={y} r={r} fill="#a8301c" opacity={red} />
  </g>
);

export const Wheel: React.FC<{ x: number; y: number; r: number; turn?: number }> = ({ x, y, r, turn = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn})`} stroke={GOLD} fill="none">
    <circle r={r} fill={INK} fillOpacity={0.55} strokeWidth={r * 0.13} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={0} x2={Math.cos((i * Math.PI) / 4) * r} y2={Math.sin((i * Math.PI) / 4) * r} strokeWidth={r * 0.06} />)}
    <circle r={r * 0.17} fill={GOLD} />
  </g>
);

const LEGS = [[-34, 0], [-26, Math.PI], [30, Math.PI * 0.9], [38, Math.PI * 1.9]];

export const Horse: React.FC<{ x: number; y: number; s: number; frame: number; fill?: string; moving?: boolean }> = ({ x, y, s, frame, fill = "#d9dbe6", moving = true }) => (
  // Feet at the origin, facing right.
  <g transform={`translate(${x} ${y + (moving ? Math.sin(frame / 3.2) * 4 : 0)}) scale(${s})`} fill={fill} stroke={GOLD} strokeWidth={1.4} strokeLinejoin="round">
    <path d="M-44 -72 C-62 -70 -66 -46 -60 -24 C-55 -36 -52 -50 -43 -58 Z" fill={INK} />
    {LEGS.map(([lx, phase], i) => (
      <g key={i} transform={`translate(${lx} -42) rotate(${moving ? Math.sin(frame / 3.2 + phase) * 22 : 0})`}><path d="M-5.5 -8 L-3 22 L-4 42 L4 42 L3 22 L6 -8 Z" /></g>
    ))}
    <path d="M-46 -62 C-46 -80 -26 -80 -8 -76 C8 -74 20 -78 30 -90 C36 -102 42 -112 52 -118 L54 -126 L60 -119 C68 -114 76 -104 82 -95 C84 -90 78 -86 73 -88 L60 -94 C56 -84 52 -70 46 -56 C40 -38 20 -38 0 -38 C-20 -36 -44 -36 -46 -62 Z" />
    <path d="M52 -119 C40 -114 32 -102 24 -86 C32 -88 40 -98 50 -108 Z" fill={INK} />
    <circle cx={64} cy={-107} r={1.8} fill={INK} stroke="none" />
    <path d="M73 -88 L66 -104 M70 -95 L44 -74" fill="none" />
  </g>
);

// A chariot facing right with its wheel on the ground at the origin. Riders are drawn as children, behind the rail.
export const Chariot: React.FC<{ x: number; y: number; frame: number; moving?: boolean; flag?: string; children?: React.ReactNode }> = ({ x, y, frame, moving = true, flag = "#e8893a", children }) => (
  <g transform={`translate(${x} ${y})`} stroke={GOLD} strokeWidth={3} strokeLinejoin="round">
    <line x1={-150} y1={-120} x2={-150} y2={-560} strokeWidth={7} />
    <path d={`M-150 -560 C-200 ${-575 + Math.sin(frame / 7) * 10} -240 ${-535 + Math.sin(frame / 7 + 1) * 12} -300 ${-555 + Math.sin(frame / 7 + 2) * 14} L-285 -500 C-240 -485 -200 -520 -150 -500 Z`} fill={flag} />
    <path d="M120 -110 C200 -120 260 -150 330 -160" fill="none" strokeWidth={9} />
    <Horse x={415} y={-8} s={2.15} frame={frame + 5} fill="#aab0c8" moving={moving} />
    <Horse x={345} y={12} s={2.25} frame={frame} moving={moving} />
    {children}
    <path d="M-175 -105 L-190 -235 C-120 -205 60 -205 150 -290 C168 -235 160 -160 140 -105 Z" fill="#17285e" />
    <path d="M-172 -190 C-100 -170 60 -168 152 -240 M-20 -200 L-20 -105 M-100 -200 L-96 -105 M70 -222 L66 -105" fill="none" strokeWidth={2} />
    <path d="M100 -215 L470 -190" fill="none" strokeWidth={2} />
    <Wheel x={-10} y={-80} r={84} turn={moving ? frame * 4 : 0} />
  </g>
);

// A royal umbrella; the pole's foot is at the origin.
export const Umbrella: React.FC<{ x: number; y: number; h: number; o?: number }> = ({ x, y, h, o = 1 }) => (
  <g transform={`translate(${x} ${y})`} opacity={o} stroke={GOLD} strokeWidth={4} strokeLinejoin="round">
    <line x1={0} y1={0} x2={0} y2={-h} />
    <path d={`M-150 ${-h + 62} C-135 ${-h - 28} 135 ${-h - 28} 150 ${-h + 62} C110 ${-h + 40} 90 ${-h + 40} 75 ${-h + 62} C50 ${-h + 40} 25 ${-h + 40} 0 ${-h + 62} C-25 ${-h + 40} -50 ${-h + 40} -75 ${-h + 62} C-90 ${-h + 40} -110 ${-h + 40} -150 ${-h + 62} Z`} fill="#f3ecd9" />
    <circle cx={0} cy={-h - 16} r={9} fill={GOLD} />
  </g>
);

// Lit towers on the horizon. `lit` is how many of the windows glow, 0 to 1.
export const City: React.FC<{ y: number; lit: number }> = ({ y, lit }) => (
  <g>
    {Array.from({ length: 15 }, (_, i) => {
      const x = i * 78 - 6, h = 70 + 130 * random(`c${i}`), on = Math.min(1, Math.max(0, lit * 15 - i * 0.9));
      return (
        <g key={i} fill={SHADE} stroke={GOLD} strokeOpacity={0.35 + 0.65 * on} strokeWidth={2.5}>
          <path d={`M${x - 30} ${y} V${y - h} C${x - 30} ${y - h - 34} ${x - 8} ${y - h - 34} ${x} ${y - h - 62} C${x + 8} ${y - h - 34} ${x + 30} ${y - h - 34} ${x + 30} ${y - h} V${y} Z`} />
          {[0.25, 0.6].map((k) => <path key={k} d={`M${x - 9} ${y - h * k} v-20 a9 9 0 0 1 18 0 v20 Z`} fill={LIGHT} opacity={on} stroke="none" />)}
        </g>
      );
    })}
  </g>
);

export const Die: React.FC<{ x: number; y: number; s: number; turn: number; dots: 1 | 2 | 3 | 4 }> = ({ x, y, s, turn, dots }) => (
  <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${s})`} stroke={GOLD} strokeWidth={2}>
    <rect x={-50} y={-24} width={100} height={48} rx={10} fill="#f3e6c4" />
    {([[[0, 0]], [[-24, 0], [24, 0]], [[-28, 0], [0, 0], [28, 0]], [[-24, -10], [24, -10], [-24, 10], [24, 10]]] as number[][][])[dots - 1].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={5.5} fill="#8c2a1c" stroke="none" />)}
  </g>
);

// Two long dice thrown across the board between frames `from` and `from + 30`.
export const Dice: React.FC<{ frame: number; from: number; x?: number; y?: number; s?: number }> = ({ frame, from, x = 540, y = 1120, s = 1.3 }) => {
  const t = ramp(frame, from, from + 30), k = 1 - (1 - t) ** 3, hop = Math.abs(Math.sin(t * Math.PI * 2.5)) * (1 - t) * 160;
  return <g opacity={ramp(frame, from, from + 4)}><Die x={x - 420 + 340 * k} y={y - hop} s={s} turn={-520 * (1 - k) - 14} dots={3} /><Die x={x - 340 + 440 * k} y={y + 26 - hop * 0.7} s={s} turn={430 * (1 - k) + 22} dots={1} /></g>;
};

// A figure lying on the ground, head to the right.
export const Fallen: React.FC<{ x: number; y: number; h: number; who: Who }> = ({ x, y, h, who }) => <g transform={`translate(${x} ${y}) rotate(90)`}><Person x={0} y={0} h={h} who={who} /></g>;

export const Elephant: React.FC<{ x: number; y: number; s: number; o?: number }> = ({ x, y, s, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={INK} stroke={GOLD} strokeWidth={1} strokeLinejoin="round" opacity={o}>
    <path d="M-60 -60 C-68 -50 -68 -36 -65 -28" fill="none" strokeWidth={2} />
    <path d="M-60 -40 C-66 -80 -40 -98 -5 -96 C10 -100 22 -106 36 -104 C56 -102 66 -86 66 -70 C67 -50 70 -36 74 -24 C77 -14 84 -12 88 -18 L93 -15 C90 -2 74 -2 67 -12 C60 -24 58 -38 54 -50 C50 -46 46 -44 40 -43 L40 0 L23 0 L22 -32 C8 -27 -14 -27 -27 -32 L-28 0 L-46 0 L-47 -30 C-54 -32 -58 -36 -60 -40 Z" />
    <path d="M30 -94 C12 -94 6 -70 15 -54 C25 -47 39 -61 41 -78 C41 -88 37 -94 30 -94 Z" fill={SHADE} />
    <path d="M55 -54 C61 -44 70 -41 80 -46 C71 -47 64 -52 60 -60 Z" fill="#f3e6c4" />
    <circle cx={51} cy={-83} r={1.8} fill={LIGHT} stroke="none" />
  </g>
);

export const Crane: React.FC<{ x: number; y: number; s: number; flip?: boolean; o?: number }> = ({ x, y, s, flip, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill="#eef0f6" stroke={GOLD} strokeWidth={1.2} strokeLinejoin="round" strokeLinecap="round" opacity={o}>
    <path d="M-2 0 L-3 -38 M7 0 L5 -22 L4 -38" fill="none" strokeWidth={2} />
    <path d="M-34 -40 C-26 -58 -6 -66 12 -60 C22 -66 24 -78 18 -88 C14 -98 22 -108 32 -104 L58 -97 L34 -96 C28 -96 26 -92 29 -84 C33 -70 28 -54 16 -46 C4 -36 -16 -34 -34 -40 Z" />
    <path d="M-34 -40 C-24 -50 -8 -54 6 -50" fill="none" />
    <path d="M22 -105 C26 -109 33 -108 36 -103" fill="none" stroke="#c0392b" strokeWidth={3} />
    <circle cx={29} cy={-100} r={1.5} fill={INK} stroke="none" />
  </g>
);

// Rings of sound from a shout, going left.
export const Cry: React.FC<{ x: number; y: number; frame: number; o: number; s: number }> = ({ x, y, frame, o, s }) => <g transform={`translate(${x} ${y}) scale(${-s} ${s})`} fill="none" stroke={LIGHT} strokeWidth={7} strokeLinecap="round" opacity={o}>{[0, 1, 2].map((i) => { const r = 40 + ((frame * 2.4 + i * 60) % 180); return <path key={i} d={`M${r * 0.8} ${-r * 0.6} A${r} ${r} 0 0 1 ${r * 0.8} ${r * 0.6}`} opacity={1 - (r - 40) / 185} />; })}</g>;

const FUR: Partial<Record<Who, string>> = { vali: "#8a5a2c", vanar: "#7a5530" };

// One of the forest people: a person with a long tail and round ears. Vali wears Indra's gold chain. `struck` shows the arrow in the chest.
export const Vanara: React.FC<{ x: number; y: number; h: number; who: Who; flip?: boolean; bend?: number; pose?: Pose; kneel?: boolean; struck?: number; o?: number }> = ({ x, y, h, who, flip, bend = 0, pose = "stand", kneel, struck = 0, o = 1 }) => {
  const c = FUR[who] ?? "#a9763c", d = "M-8 -34 C-34 -30 -46 -52 -36 -74 C-30 -88 -44 -96 -50 -86", at = `translate(${x} ${y}) scale(${((flip ? -1 : 1) * h) / 100} ${h / 100})`, body = `translate(0 ${kneel || pose === "kneel" ? 17 : 0}) rotate(${bend} 0 -48)`;
  return (
    <g opacity={o}>
      <g transform={at} fill="none" strokeLinecap="round"><path d={d} stroke={LIGHT} strokeWidth={5.4} /><path d={d} stroke={c} strokeWidth={4} /><g transform={body} fill={c} stroke={LIGHT} strokeWidth={0.7}><circle cx={-6} cy={-91} r={2.8} /><circle cx={6} cy={-91} r={2.8} /></g></g>
      <Person x={x} y={y} h={h} who={who} flip={flip} bend={bend} pose={pose} kneel={kneel} />
      <g transform={at}><g transform={body} fill="none" strokeLinecap="round">
        {who === "vali" ? <path d="M-6.5 -77 C-6 -60 6 -60 6.5 -77" stroke={GOLD} strokeWidth={2} strokeDasharray="0.1 2.6" /> : null}
        {struck > 0 ? <g opacity={struck}><path d="M2 -67 L29 -70" stroke={LIGHT} strokeWidth={1.4} /><path d="M25 -69.6 l3 -3.2 l5 -0.5 l-3 3 l3.6 2.4 l-5 0.9 Z" fill={GOLD} stroke="none" /><circle cx={2} cy={-67} r={1.7} fill="#c0392b" /></g> : null}
      </g></g>
    </g>
  );
};

// Two hanging lamps between two pillars.
export const Hall: React.FC<{ frame: number; lit?: number }> = ({ frame, lit = 1 }) => (
  <g>
    {[250, 830].map((x) => <g key={x} opacity={0.35 + 0.65 * lit}><line x1={x} y1={60} x2={x} y2={300} stroke={GOLD} strokeWidth={3} /><circle cx={x} cy={325} r={95} fill="url(#halo)" /><path d={`M${x - 30} 312 C${x - 22} 344 ${x + 22} 344 ${x + 30} 312 Z`} fill="#8a6840" stroke={GOLD} strokeWidth={3} /><path d={`M${x} 312 C${x - 13} 296 ${x + Math.sin(frame / 5 + x) * 4} 284 ${x} 268 C${x + 6} 284 ${x + 13} 296 ${x} 312 Z`} fill={LIGHT} /></g>)}
    <g fill={SHADE} stroke={GOLD} strokeWidth={3}>{[45, 1035].map((x) => <g key={x}><rect x={x - 42} y={210} width={84} height={890} /><path d={`M${x - 66} 210 h132 l-16 -46 h-100 Z M${x - 60} 1100 h120 v-36 h-120 Z`} /></g>)}</g>
  </g>
);

// A picture inside a bright disc.
export const Vision: React.FC<{ id: string; x: number; y: number; r: number; o: number; children: React.ReactNode }> = ({ id, x, y, r, o, children }) => (
  <g opacity={o}><clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath><circle cx={x} cy={y} r={r * 1.6} fill="url(#halo)" /><circle cx={x} cy={y} r={r} fill="url(#moon)" stroke={GOLD} strokeWidth={4} /><g clipPath={`url(#${id})`}>{children}</g></g>
);

// Ravana, with his ten heads.
export const TenHeads: React.FC<{ x: number; y: number; h: number; o?: number; pose?: Pose; flip?: boolean }> = ({ x, y, h, o = 1, pose = "refuse", flip }) => (
  <g opacity={o}><g transform={`translate(${x} ${y}) scale(${h / 100})`} fill="#39415a" stroke={GOLD} strokeWidth={0.7}>{[5, -4, 4, -3, 3, -2, 2, -1, 1].map((i) => <g key={i} transform={`translate(${i * 8.6} ${Math.abs(i) * 0.7})`}><path d="M-2 -80 L-2 -85 L2 -85 L2 -80" /><ellipse cx={0} cy={-89.5} rx={4.6} ry={5.8} /><g transform="translate(0 -92) scale(.72)"><Crown fill="#d99a2e" /></g></g>)}</g><Person x={x} y={y} h={h} who="ravana" pose={pose} flip={flip} /></g>
);

// The sea between Lanka, on the left, and Rama's shore.
export const Strait: React.FC<{ frame: number; lit?: number }> = ({ frame: f, lit = 1 }) => (
  <g><g opacity={0.9}><g transform="translate(-60 250) scale(.72)"><City y={1010} lit={lit} /></g></g>
    <path d="M0 985 H1080 V1920 H0 Z" fill="#16306e" stroke={GOLD} strokeOpacity={0.5} strokeWidth={3} />{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${((i * 173 + f * 1.1) % 1300) - 150} ${1010 + (i % 3) * 22} q30 -12 60 0 t60 0`} fill="none" stroke={LIGHT} strokeOpacity={0.45} strokeWidth={3} />)}
    <path d="M0 1010 C150 995 330 1030 430 1110 C450 1140 440 1170 430 1200 H0 Z M1080 1010 C960 1000 800 1040 740 1110 C720 1140 730 1170 740 1200 H1080 Z" fill={INK} stroke={GOLD} strokeOpacity={0.55} strokeWidth={3} /></g>
);

// Moving water across the whole width.
export const River: React.FC<{ frame: number }> = ({ frame }) => (
  <g>
    <path d="M0 1010 C260 975 520 1035 780 1000 C900 985 1000 1000 1080 990 V1920 H0 Z" fill="#16306e" stroke={GOLD} strokeOpacity={0.5} strokeWidth={3} />
    {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${((i * 173 + frame * 1.3) % 1300) - 150} ${1035 + (i % 4) * 22} q30 -12 60 0 t60 0`} fill="none" stroke={LIGHT} strokeOpacity={0.45} strokeWidth={3} />)}
  </g>
);

export const Throne: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d="M-70 -60 V-220 C-70 -274 -26 -280 0 -322 C26 -280 70 -274 70 -220 V-60 Z" fill="#8c2a3a" /><path d="M-48 -90 V-210 C-48 -246 -18 -254 0 -280 C18 -254 48 -246 48 -210 V-90 Z" fill="#b5473f" /><path d="M-92 -100 H-66 V0 H-92 Z M66 -100 H92 V0 H66 Z M-92 -72 H92 V-34 H-92 Z" fill="#a8741f" /></g>;

export const Flame: React.FC<{ x: number; y: number; s: number; frame: number }> = ({ x, y, s, frame }) => (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 + 0.14 * Math.sin(frame / 3 + x))})`} strokeLinejoin="round"><path d="M0 0 C-34 -8 -36 -50 -10 -80 C-10 -58 10 -62 4 -102 C36 -72 38 -12 0 0 Z" fill="#d9571f" stroke={LIGHT} strokeWidth={2} /><path d="M0 -4 C-16 -10 -16 -34 -2 -50 C2 -36 16 -30 0 -4 Z" fill="#f6c65a" /></g>
);
