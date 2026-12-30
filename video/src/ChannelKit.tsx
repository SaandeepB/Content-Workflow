// Profile picture and YouTube banner for each language's channel. The words are in channel/kit.json; python3 -m engine.channel makes the files.
import { loadFont as loadTitle } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadCaps } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadHindi } from "@remotion/google-fonts/NotoSerifDevanagari";
import { loadFont as loadKannada } from "@remotion/google-fonts/NotoSerifKannada";
import { loadFont as loadTamil } from "@remotion/google-fonts/NotoSerifTamil";
import { loadFont as loadTelugu } from "@remotion/google-fonts/NotoSerifTelugu";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Beams, Cloud, Defs, Fig, Palace, Range } from "./scenes/painted-parts";

export type KitProps = { lang: string; word: string; caps?: string | null; series: string; tagline: string; sub: string };
const INK = "#1d130d";
// deep and bright: the channel's own colour. type: sizes of the three lines on the banner. logo: its background, and the size, baseline and letter gap of the language's name (none in Hindi, whose letters hang from one line).
const STYLE: Record<string, { font: () => string; deep: string; bright: string; type: [number, number, number]; logo?: { color: string; size: number; r: number; gap: number } }> = {
  en: { font: () => loadTitle("normal", { weights: ["800"], subsets: ["latin"] }).fontFamily, deep: "#101b4b", bright: "#3450b4", type: [68, 47, 32] },
  hi: { font: () => loadHindi("normal", { weights: ["800"], subsets: ["devanagari", "latin"] }).fontFamily, deep: "#8a2c08", bright: "#e8731c", type: [126, 72, 40], logo: { color: "#7d3203", size: 186, r: 648, gap: 0 } },
  te: { font: () => loadTelugu("normal", { weights: ["800"], subsets: ["telugu", "latin"] }).fontFamily, deep: "#053f3e", bright: "#12857c", type: [108, 68, 37], logo: { color: "#04403f", size: 198, r: 640, gap: 16 } },
  ta: { font: () => loadTamil("normal", { weights: ["800"], subsets: ["tamil", "latin"] }).fontFamily, deep: "#450f42", bright: "#93308b", type: [74, 40, 32], logo: { color: "#430f45", size: 168, r: 640, gap: 12 } },
  kn: { font: () => loadKannada("normal", { weights: ["800"], subsets: ["kannada", "latin"] }).fontFamily, deep: "#7a0f12", bright: "#cf2f2a", type: [128, 62, 38], logo: { color: "#6e0b16", size: 172, r: 614, gap: 13 } },
};

// The language's name in English capitals, like the "DAILY" it replaces: size and letter gap.
const CAPS: Record<string, [number, number]> = { hi: [178, 30], te: [152, 20], ta: [178, 30], kn: [128, 14] };
// SB's own SlokaSteps logo (data/brand/logo.jpeg, not in the repo). The English channel uses it as it is. For the others the navy becomes the
// channel's colour and "DAILY" gives way to the language's name: `caps` in English capitals, otherwise `word` in its own script. The numbers are places on the picture, 1932 across.
const NAVY = [14 / 255, 21 / 255, 39 / 255];
export const Logo: React.FC<{ lang: string; word: string; caps?: string | null; size: number }> = ({ lang, word, caps, size }) => {
  const s = STYLE[lang] ?? STYLE.en, img = { position: "absolute", left: 0, top: 0, width: 1932, height: 1932 } as const, at = (r: number, a: number) => `${966 + r * Math.sin((a * Math.PI) / 180)} ${966 + r * Math.cos((a * Math.PI) / 180)}`;
  return (
    <div style={{ position: "relative", width: size, height: size, overflow: "hidden", isolation: "isolate", background: s.logo ? s.logo.color : "#0e1527" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1932, height: 1932, transformOrigin: "0 0", transform: `scale(${size / 1932}) ${s.logo ? "translate(966px, 966px) scale(1.12) translate(-966px, -966px)" : ""}` }}>
        {s.logo ? <>
          <svg width="0" height="0" style={{ position: "absolute" }}><filter id="k-black" colorInterpolationFilters="sRGB"><feComponentTransfer><feFuncR type="linear" slope={1 / (1 - NAVY[0])} intercept={-NAVY[0] / (1 - NAVY[0]) - 0.02} /><feFuncG type="linear" slope={1 / (1 - NAVY[1])} intercept={-NAVY[1] / (1 - NAVY[1]) - 0.02} /><feFuncB type="linear" slope={1 / (1 - NAVY[2])} intercept={-NAVY[2] / (1 - NAVY[2]) - 0.02} /></feComponentTransfer></filter></svg>
          <Img src={staticFile("logo.jpeg")} style={{ ...img, filter: "url(#k-black)" }} />
          <svg viewBox="0 0 1932 1932" style={{ ...img, overflow: "visible" }}><path d={`M${at(488, -35)} A488 488 0 0 0 ${at(488, 35)} L${at(690, 35)} A690 690 0 0 1 ${at(690, -35)} Z`} fill="#000" /></svg>
          <div style={{ ...img, left: -300, top: -300, width: 2532, height: 2532, background: s.logo.color, mixBlendMode: "lighten" }} />
          <svg viewBox="0 0 1932 1932" style={{ ...img, overflow: "visible" }}>
            <defs><linearGradient id="k-word" gradientUnits="userSpaceOnUse" x1="640" y1="1420" x2="1290" y2="1640"><stop offset="0" stopColor="#f0cd78" /><stop offset="1" stopColor="#d8a552" /></linearGradient><path id="k-arc" d={`M${at(caps ? 655 : s.logo.r, -80)} A${caps ? 655 : s.logo.r} ${caps ? 655 : s.logo.r} 0 0 0 ${at(caps ? 655 : s.logo.r, 80)}`} /></defs>
            <text fontFamily={caps ? loadCaps("normal", { weights: ["600"], subsets: ["latin"] }).fontFamily : s.font()} fontWeight={caps ? 600 : 800} fontSize={caps ? CAPS[lang][0] : s.logo.size} letterSpacing={caps ? CAPS[lang][1] : s.logo.gap} fill="url(#k-word)" textAnchor="middle"><textPath href="#k-arc" startOffset="50%">{caps ?? word}</textPath></text>
          </svg>
        </> : <Img src={staticFile("logo.jpeg")} style={img} />}
      </div>
    </div>
  );
};
export const Profile: React.FC<KitProps> = ({ lang, word, caps }) => <Logo lang={lang} word={word} caps={caps} size={1000} />;

// 2560 x 1440. Televisions show all of it, computers the middle strip, phones only the middle 1544 x 423, so the words and three faces stay in there.
export const SAFE = { x: 508, y: 508, w: 1544, h: 423 };
export const Banner: React.FC<KitProps> = ({ lang, word, caps, series, tagline, sub }) => {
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
      </svg>
      {/* only on televisions */}
      <div style={{ position: "absolute", left: 1280 - 190, top: 1230 - 190, width: 380, height: 380, clipPath: `circle(${lang === "en" ? 41.8 : 46.8}%)` }}><Logo lang={lang} word={word} caps={caps} size={380} /></div>
      <div style={{ position: "absolute", left: SAFE.x + 312, width: 810, top: SAFE.y, height: SAFE.h - 14, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, fontFamily: s.font(), textAlign: "center", whiteSpace: "nowrap", color: "#fff6dc", textShadow: "0 4px 0 rgba(20,8,4,.8), 0 0 26px rgba(20,8,4,.7)" }}>
        <div style={{ fontSize: s.type[0], fontWeight: 800, lineHeight: 1.35, color: "#ffd77a" }}>{series}</div>
        <div style={{ fontSize: s.type[1], fontWeight: 800, lineHeight: 1.4 }}>{tagline}</div>
        <div style={{ fontSize: s.type[2], fontWeight: 800, lineHeight: 1.4, opacity: 0.95, whiteSpace: "normal", textWrap: "balance" }}>{sub}</div>
      </div>
    </AbsoluteFill>
  );
};
