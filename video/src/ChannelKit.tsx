// Profile picture and YouTube banner for each language's channel. The words are in channel/kit.json; python3 -m engine.channel makes the files.
import { loadFont as loadTitle } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadHindi } from "@remotion/google-fonts/NotoSerifDevanagari";
import { loadFont as loadKannada } from "@remotion/google-fonts/NotoSerifKannada";
import { loadFont as loadTamil } from "@remotion/google-fonts/NotoSerifTamil";
import { loadFont as loadTelugu } from "@remotion/google-fonts/NotoSerifTelugu";
import { AbsoluteFill } from "remotion";
import { Beams, Cloud, Defs, Fig, Palace, Range } from "./scenes/yudhishthira-dog-painted";

export type KitProps = { lang: string; letter: string; series: string; tagline: string; sub: string };
const INK = "#1d130d";
// deep and bright: the channel's own colour. type: sizes of the three lines on the banner. letter: size and drop on the profile picture.
const STYLE: Record<string, { font: () => string; deep: string; bright: string; type: [number, number, number]; letter: [number, number] }> = {
  en: { font: () => loadTitle("normal", { weights: ["800"], subsets: ["latin"] }).fontFamily, deep: "#101b4b", bright: "#3450b4", type: [68, 47, 32], letter: [430, 0] },
  hi: { font: () => loadHindi("normal", { weights: ["800"], subsets: ["devanagari", "latin"] }).fontFamily, deep: "#8a2c08", bright: "#e8731c", type: [126, 72, 40], letter: [450, 62] },
  te: { font: () => loadTelugu("normal", { weights: ["800"], subsets: ["telugu", "latin"] }).fontFamily, deep: "#053f3e", bright: "#12857c", type: [108, 68, 37], letter: [420, 10] },
  ta: { font: () => loadTamil("normal", { weights: ["800"], subsets: ["tamil", "latin"] }).fontFamily, deep: "#450f42", bright: "#93308b", type: [74, 40, 32], letter: [420, 0] },
  kn: { font: () => loadKannada("normal", { weights: ["800"], subsets: ["kannada", "latin"] }).fontFamily, deep: "#7a0f12", bright: "#cf2f2a", type: [128, 62, 38], letter: [420, 10] },
};

// A gold chariot wheel around the first letter of "dharma" in the channel's own script. It must read inside a small circle.
export const Profile: React.FC<KitProps> = ({ lang, letter }) => {
  const s = STYLE[lang] ?? STYLE.en;
  return (
    <AbsoluteFill>
      <svg viewBox="0 0 1000 1000" width="1000" height="1000">
        <Defs /><defs><radialGradient id="k-bg"><stop offset="0" stopColor={s.bright} /><stop offset="1" stopColor={s.deep} /></radialGradient></defs>
        <rect width={1000} height={1000} fill="url(#k-bg)" />
        <g transform="translate(500 500)" stroke={INK} strokeWidth={7} strokeLinejoin="round">
          <circle r={452} fill="url(#p-gold)" /><circle r={392} fill={s.deep} />
          {Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M-15 -286 L-22 -394 H22 L15 -286 Z" fill="url(#p-gold)" />)}
          {Array.from({ length: 16 }, (_, i) => <circle key={i} transform={`rotate(${i * 22.5 + 11.25}) translate(0 -422)`} r={13} fill="#fff0b8" strokeWidth={4} />)}
          <circle r={304} fill="url(#p-gold)" /><circle r={276} fill="url(#k-bg)" />
        </g>
      </svg>
      <div style={{ position: "absolute", inset: 0, top: s.letter[1], height: 1000, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: s.font(), fontWeight: 800, fontSize: s.letter[0], lineHeight: 1, color: "#fff3cf", textShadow: `0 8px 0 ${INK}, 0 0 60px rgba(255,226,140,.55)` }}>{letter}</div>
    </AbsoluteFill>
  );
};

// 2560 x 1440. Televisions show all of it, computers the middle strip, phones only the middle 1544 x 423, so the words and three faces stay in there.
export const SAFE = { x: 508, y: 508, w: 1544, h: 423 };
export const Banner: React.FC<KitProps> = ({ lang, series, tagline, sub }) => {
  const s = STYLE[lang] ?? STYLE.en, base = 985;
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <svg viewBox="0 0 2560 1440" width="2560" height="1440" style={{ position: "absolute" }}>
        <Defs />
        <defs>
          <linearGradient id="k-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={s.deep} /><stop offset=".42" stopColor={s.bright} /><stop offset=".68" stopColor="#ffd58a" /></linearGradient>
          <radialGradient id="k-plate"><stop offset="0" stopColor={s.deep} stopOpacity=".97" /><stop offset=".62" stopColor={s.deep} stopOpacity=".9" /><stop offset="1" stopColor={s.deep} stopOpacity="0" /></radialGradient>
          <linearGradient id="k-low" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={s.bright} /><stop offset="1" stopColor={s.deep} /></linearGradient>
        </defs>
        <rect width={2560} height={1440} fill="url(#k-sky)" /><Beams x={1280} y={720} frame={0} o={0.35} />
        <Palace x={1280} y={440} s={0.52} frame={0} />
        <g transform="translate(-60 -330)"><Range warm top={520} /></g><g transform="translate(2620 -330) scale(-1 1)"><Range warm top={520} /></g>
        <ellipse cx={1235} cy={724} rx={760} ry={330} fill="url(#k-plate)" />
      </svg>
      {/* only on computers and televisions */}
      <Fig who="nakula" pose="face1" x={150} y={base} h={400} /><Fig who="arjuna" pose="face4" x={420} y={base} h={430} />
      <Fig who="dharma" pose="face1" x={2420} y={base} h={420} /><Fig who="indra" pose="face1" x={2180} y={base} h={450} />
      {/* on phones too */}
      <Fig who="draupadi" pose="face1" x={690} y={base} h={430} /><Fig who="yudhishthira" pose="face1" x={1900} y={base} h={440} /><Fig who="dog" pose="face4" x={1752} y={base + 10} h={290} />
      <svg viewBox="0 0 2560 1440" width="2560" height="1440" style={{ position: "absolute" }}>
        {Array.from({ length: 9 }, (_, i) => <Cloud key={i} x={60 + i * 305} y={985 + (i % 2) * 14} s={1} fill="#fff3d6" />)}
        <path d="M0 1010 H2560 V1440 H0 Z" fill="url(#k-low)" /><path d="M0 1012 H2560" stroke={INK} strokeWidth={6} /><path d="M0 1022 H2560" stroke="#e2ae4a" strokeWidth={10} />
        <g transform="translate(1280 1230)" stroke={INK} strokeWidth={5} opacity={0.9}><circle r={120} fill="url(#p-gold)" /><circle r={98} fill={s.deep} />{Array.from({ length: 16 }, (_, i) => <path key={i} transform={`rotate(${i * 22.5})`} d="M-5 -30 L-7 -99 H7 L5 -30 Z" fill="url(#p-gold)" strokeWidth={2.5} />)}<circle r={34} fill="url(#p-gold)" /></g>
      </svg>
      <div style={{ position: "absolute", left: SAFE.x + 312, width: 810, top: SAFE.y, height: SAFE.h - 14, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, fontFamily: s.font(), textAlign: "center", whiteSpace: "nowrap", color: "#fff6dc", textShadow: "0 4px 0 rgba(20,8,4,.8), 0 0 26px rgba(20,8,4,.7)" }}>
        <div style={{ fontSize: s.type[0], fontWeight: 800, lineHeight: 1.35, color: "#ffd77a" }}>{series}</div>
        <div style={{ fontSize: s.type[1], fontWeight: 800, lineHeight: 1.4 }}>{tagline}</div>
        <div style={{ fontSize: s.type[2], fontWeight: 800, lineHeight: 1.4, opacity: 0.95, whiteSpace: "normal", textWrap: "balance" }}>{sub}</div>
      </div>
    </AbsoluteFill>
  );
};
