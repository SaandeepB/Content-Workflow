import { Audio } from "@remotion/media";
import { loadFont as loadTitle } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadBody } from "@remotion/google-fonts/EBGaramond";
import { loadFont as loadPaper } from "@remotion/google-fonts/Baloo2";
import { loadFont as loadBlock } from "@remotion/google-fonts/RozhaOne";
import { loadFont as loadPuppet } from "@remotion/google-fonts/Eczar";
import { loadFont as loadScroll } from "@remotion/google-fonts/YatraOne";
import { loadFont as loadHindi } from "@remotion/google-fonts/NotoSerifDevanagari";
import { loadFont as loadKannada } from "@remotion/google-fonts/NotoSerifKannada";
import { loadFont as loadTamil } from "@remotion/google-fonts/NotoSerifTamil";
import { loadFont as loadTelugu } from "@remotion/google-fonts/NotoSerifTelugu";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BLOCK, Page, Roller, Worn } from "./Block";
import { Fibre, Hall, PAPER } from "./Paper";
import { BlockScene, PaperScene, Placeholder, PuppetScene, ScrollScene } from "./Placeholder";
import { Cloth, Stage } from "./Puppet";
import { Rollers, SCROLL, ScrollCloth } from "./Scroll";
import { GOLD, LIGHT } from "./scenes/parts";

const title = loadTitle("normal", { weights: ["600"], subsets: ["latin"] }).fontFamily;
const body = loadBody("normal", { weights: ["600", "800"], subsets: ["latin"] }).fontFamily;

// How each translated version is set: the font, and caption sizes for ordinary lines and for the closing lines.
// long: closing lines over this many characters get this smaller size, so they stay below the figures.
type Lang = "hi" | "te" | "ta" | "kn";
const SCRIPT: Record<Lang, { load: () => { fontFamily: string }; size: number; big: number; height: number; long?: [number, number] }> = {
  hi: { load: () => loadHindi("normal", { weights: ["600"], subsets: ["devanagari", "latin"] }), size: 72, big: 70, height: 1.4, long: [75, 60] },
  te: { load: () => loadTelugu("normal", { weights: ["600"], subsets: ["telugu", "latin"] }), size: 66, big: 64, height: 1.45, long: [80, 54] },
  ta: { load: () => loadTamil("normal", { weights: ["600"], subsets: ["tamil", "latin"] }), size: 58, big: 56, height: 1.45, long: [60, 48] },
  kn: { load: () => loadKannada("normal", { weights: ["600"], subsets: ["kannada", "latin"] }), size: 64, big: 62, height: 1.45, long: [80, 52] },
};

// Looks other than the first. Each has its own lettering, place for the words, and way of changing scene.
export type Look = "puppet" | "scroll" | "paper" | "block";
type Sizes = Record<"en" | Lang, { size: number; big: number; height: number; long: [number, number] }>; // `long` as above
const LOOKS: Record<Look, { font: () => string; top: number; header: number; color: string; big: string; title: string; series: string; shadow: string; turn: number; sizes: Sizes }> = {
  puppet: { // carved letters on the curtain at the top
    font: () => loadPuppet("normal", { weights: ["600"], subsets: ["latin", "devanagari"] }).fontFamily, top: 268, header: 142, color: "#fff6e0", big: "#ffd987", title: GOLD, series: LIGHT, shadow: "0 4px 0 rgba(30,4,8,.85), 0 0 18px rgba(30,4,8,.9)", turn: 12, sizes: {
      en: { size: 76, big: 78, height: 1.1, long: [30, 68] }, hi: { size: 70, big: 66, height: 1.3, long: [50, 56] },
      te: { size: 66, big: 62, height: 1.38, long: [60, 53] }, ta: { size: 58, big: 55, height: 1.4, long: [60, 47] }, kn: { size: 64, big: 60, height: 1.38, long: [60, 51] },
    } },
  scroll: { // brush letters in ink, below the picture
    font: () => loadScroll("normal", { weights: ["400"], subsets: ["latin", "devanagari"] }).fontFamily, top: 1262, header: 150, color: SCROLL.ink, big: SCROLL.madder, title: SCROLL.madder, series: SCROLL.ink, shadow: `0 0 10px ${SCROLL.cloth}, 0 0 10px ${SCROLL.cloth}`, turn: 20, sizes: {
      en: { size: 84, big: 82, height: 1.12, long: [30, 72] }, hi: { size: 78, big: 74, height: 1.25, long: [50, 62] },
      te: { size: 68, big: 64, height: 1.38, long: [60, 55] }, ta: { size: 60, big: 57, height: 1.4, long: [60, 44] }, kn: { size: 66, big: 62, height: 1.38, long: [60, 53] },
    } },
  paper: { // round letters on the dark front sheet at the top
    font: () => loadPaper("normal", { weights: ["800"], subsets: ["latin", "devanagari"] }).fontFamily, top: 262, header: 100, color: PAPER.cream, big: PAPER.gold, title: PAPER.gold, series: PAPER.cream, shadow: "0 5px 0 #02110f, 0 12px 18px rgba(0,0,0,.5)", turn: 10, sizes: {
      en: { size: 84, big: 80, height: 1.02, long: [50, 68] }, hi: { size: 76, big: 70, height: 1.2, long: [50, 60] },
      te: { size: 66, big: 62, height: 1.38, long: [60, 53] }, ta: { size: 58, big: 55, height: 1.4, long: [60, 47] }, kn: { size: 64, big: 60, height: 1.38, long: [60, 51] },
    } },
  block: { // wood type in black ink, on the bare paper above the print
    font: () => loadBlock("normal", { weights: ["400"], subsets: ["latin", "devanagari"] }).fontFamily, top: 272, header: 96, color: BLOCK.ink, big: BLOCK.red, title: BLOCK.red, series: BLOCK.ink, shadow: "none", turn: 9, sizes: {
      en: { size: 86, big: 82, height: 1.04, long: [50, 68] }, hi: { size: 78, big: 72, height: 1.22, long: [50, 60] },
      te: { size: 66, big: 62, height: 1.38, long: [60, 53] }, ta: { size: 58, big: 55, height: 1.4, long: [60, 47] }, kn: { size: 64, big: 60, height: 1.38, long: [60, 51] },
    } },
};

export type Caption = { text: string; start: number; end: number; hook?: number[] }; // hook: when each sentence of the hook is spoken
export type Scene = { line: string; start: number; end: number; image: string | null; captions: Caption[]; clock?: [number, number][] };
export type EpisodeProps = { id: string; telling: string; series: string | null; lang?: Lang; look?: Look | null; art?: string | null; tail: number; scenes: Scene[]; audio: string; sounds?: string[] };

const FADE = 12; // frames
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// The art is drawn against the English narration. In another language, look up the matching English moment.
const LEAD = 6; // frames a picture starts before its line
const artFrame = (frame: number, index: number, fps: number, clock?: [number, number][]) => {
  if (!clock) return frame;
  const lead = index === 0 ? 0 : LEAD, t = (frame - lead) / fps, end = clock[clock.length - 1];
  const k = clock.findIndex(([a], i) => i > 0 && t < a);
  const at = t <= 0 ? t : k < 0 ? end[1] + t - end[0] : clock[k - 1][1] + ((t - clock[k - 1][0]) * (clock[k][1] - clock[k - 1][1])) / (clock[k][0] - clock[k - 1][0]);
  return Math.max(0, at * fps + lead);
};

const Picture: React.FC<{ id: string; scene: Scene; index: number; length: number }> = ({ id, scene, index, length }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = index === 0 ? 1 : interpolate(frame, [0, FADE], [0, 1], clamp);
  const t = interpolate(frame, [0, length], [0, 1], { ...clamp, easing: Easing.inOut(Easing.sin) });
  const zoom = index % 2 ? 1.09 - 0.07 * t : 1.02 + 0.07 * t;
  return (
    <AbsoluteFill style={{ opacity, transform: `scale(${zoom})`, transformOrigin: "50% 42%" }}>
      {scene.image ? (
        <Img src={staticFile(scene.image)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <Placeholder id={id} index={index} frame={artFrame(frame, index, fps, scene.clock)} length={artFrame(length, index, fps, scene.clock)} />
      )}
    </AbsoluteFill>
  );
};

// One scene pushes the last one out sideways.
const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };
const Slide: React.FC<{ id: string; look: Look; scene: Scene; index: number; length: number; last: boolean }> = ({ id, look, scene, index, length, last }) => {
  const frame = useCurrentFrame(), { fps } = useVideoConfig(), { turn } = LOOKS[look], Art = look === "puppet" ? PuppetScene : look === "scroll" ? ScrollScene : look === "block" ? BlockScene : PaperScene;
  const x = (index === 0 ? 0 : interpolate(frame, [0, turn], [1080, 0], ease)) - (last ? 0 : interpolate(frame, [length - turn, length], [0, 1080], ease));
  if (look === "block") { // the next print is rolled on over the last one
    const t = index === 0 ? 1 : interpolate(frame, [0, turn], [0, 1], clamp);
    return <><AbsoluteFill style={{ clipPath: t < 1 ? `inset(0 ${100 - 100 * t}% 0 0)` : undefined }}><Page /><AbsoluteFill><Art id={id} index={index} frame={artFrame(frame, index, fps, scene.clock)} length={length} /></AbsoluteFill></AbsoluteFill><Roller t={t} /></>;
  }
  return <AbsoluteFill style={{ transform: `translateX(${x}px)` }}><Art id={id} index={index} frame={artFrame(frame, index, fps, scene.clock)} length={length} /></AbsoluteFill>;
};

const LookWords: React.FC<{ caption: Caption; big: boolean; length: number; lang?: Lang; look: Look }> = ({ caption, big, length, lang, look }) => {
  const frame = useCurrentFrame(), l = LOOKS[look], c = l.sizes[lang ?? "en"], opacity = interpolate(frame, [0, 4], [0, 1], clamp) * (big ? 1 : interpolate(frame, [length - 3, length], [1, 0], clamp));
  return (
    <AbsoluteFill style={{ top: l.top, height: 256, left: 70, width: 940, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: lang && lang !== "hi" ? SCRIPT[lang].load().fontFamily : l.font(), fontWeight: (look === "scroll" || look === "block") && (!lang || lang === "hi") ? 400 : 600, fontSize: !big ? c.size : caption.text.length > c.long[0] ? c.long[1] * (look === "block" && caption.text.length > 100 ? 0.86 : 1) : c.big, lineHeight: c.height, textAlign: "center", color: big ? l.big : l.color, opacity, transform: `scale(${interpolate(frame, [0, 5], [0.95, 1], clamp)})`, textWrap: "balance", textShadow: l.shadow }}>
        {caption.text.split(" ").map((w, i) => <span key={i}>{i ? " " : ""}<span style={{ whiteSpace: "nowrap" }}>{w}</span></span>)}
      </div>
    </AbsoluteFill>
  );
};

// Each look's own lettering, on the part of the picture its captions use.
const HOOKS: Record<Look | "first", { font: () => string; weight: number; top: number; height: number; color: string; big: string; shadow: string }> = {
  first: { font: () => body, weight: 800, top: 304, height: 350, color: "#fffaf0", big: "#ffcf5c", shadow: "0 4px 0 #060b1f, 0 0 26px rgba(4,8,24,.95), 0 0 60px rgba(4,8,24,.8)" },
  puppet: { font: LOOKS.puppet.font, weight: 600, top: 276, height: 262, color: LOOKS.puppet.color, big: LOOKS.puppet.big, shadow: LOOKS.puppet.shadow },
  scroll: { font: LOOKS.scroll.font, weight: 400, top: 1244, height: 300, color: LOOKS.scroll.color, big: LOOKS.scroll.big, shadow: LOOKS.scroll.shadow },
  block: { font: LOOKS.block.font, weight: 400, top: 238, height: 300, color: LOOKS.block.color, big: LOOKS.block.big, shadow: "none" },
  paper: { font: LOOKS.paper.font, weight: 800, top: 236, height: 350, color: LOOKS.paper.color, big: LOOKS.paper.big, shadow: LOOKS.paper.shadow },
};
// The largest size at which every sentence fits: [average letter width, line height] for each script.
const LETTERS = { en: [0.5, 0.94], hi: [0.47, 1.26], te: [0.55, 1.34], ta: [0.92, 1.28], kn: [0.6, 1.34] } as const;
const hookSize = (parts: string[], height: number, lang: Lang | "en") => {
  const [w, h] = LETTERS[lang];
  for (let size = 114; size > 50; size -= 2) {
    const lines = parts.map((p) => p.trim().split(" ").reduce(([n, x], word) => { const l = word.length * w * size; return x && x + w * size * 0.6 + l > 940 ? [n + 1, l] : [n, x ? x + w * size * 0.6 + l : l]; }, [1, 0])[0]).reduce((a, b) => a + b, 0);
    if (lines * size * h <= height && Math.max(...parts.join(" ").split(" ").map((x) => x.length)) * w * size < 940) return size;
  }
  return 50;
};

// The hook: all of it, large, from the first frame. The last sentence is in the second colour and swells when it is spoken.
const HookWords: React.FC<{ caption: Caption; look?: Look | null; lang?: Lang }> = ({ caption, look, lang }) => {
  const frame = useCurrentFrame(), { fps } = useVideoConfig(), l = HOOKS[look ?? "first"], parts = caption.text.match(/[^.?!\u0964]+[.?!\u0964]+/g) ?? [caption.text];
  const own = lang && (!look || lang !== "hi") ? SCRIPT[lang].load().fontFamily : null, size = look === "paper" && !lang ? (caption.text.length > 40 ? 96 : 114) : hookSize(parts, l.height, lang ?? "en");
  return (
    <AbsoluteFill style={{ top: l.top, height: l.height, left: 60, width: 960, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: own ?? l.font(), fontWeight: own ? 600 : l.weight, fontSize: size, lineHeight: LETTERS[lang ?? "en"][1], textAlign: "center", letterSpacing: lang ? 0 : -1, textShadow: l.shadow }}>
      {parts.map((t, i) => { const at = (caption.hook?.[i] ?? 0) * fps, last = i > 0 && i === parts.length - 1; return <div key={i} style={{ color: last ? l.big : l.color, textWrap: "balance", transform: last ? `scale(${1 + (size > 90 ? 0.1 : 0.06) * interpolate(frame, [at - 2, at + 3, at + 12], [0, 1, 0.35], clamp)})` : undefined }}>{t.trim()}</div>; })}
    </AbsoluteFill>
  );
};

const Words: React.FC<{ caption: Caption; big: boolean; length: number; lang?: Lang }> = ({ caption, big, length, lang }) => {
  const frame = useCurrentFrame(), script = lang ? SCRIPT[lang] : null;
  const rise = interpolate(frame, [0, 5], [14, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const opacity = interpolate(frame, [0, 4], [0, 1], clamp) * (big ? 1 : interpolate(frame, [length - 3, length], [1, 0.0], clamp));
  return (
    // Kept clear of the app buttons on the right and the post caption at the bottom.
    <AbsoluteFill style={{ top: big ? (caption.text.length > 34 ? 1285 : 1235) : 1280, height: 260, left: 90, width: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          fontFamily: script ? script.load().fontFamily : big ? title : body, fontWeight: 600, fontSize: script ? (big ? (script.long && caption.text.length > script.long[0] ? script.long[1] : script.big) : script.size) : big ? (caption.text.length > 34 ? 74 : 84) : 76, lineHeight: script ? script.height : 1.16, textAlign: "center",
          color: big ? LIGHT : "#fffaf0", opacity, transform: `translateY(${rise}px)`, textWrap: "balance",
          textShadow: "0 0 6px rgba(4,8,24,.95), 0 3px 22px rgba(4,8,24,.95), 0 0 60px rgba(4,8,24,.8)",
        }}
      >
        {caption.text.split(" ").map((w, i) => (
          <span key={i}>{i ? " " : ""}<span style={{ whiteSpace: "nowrap" }}>{w}</span></span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const Episode: React.FC<EpisodeProps> = ({ id, telling, series, lang, look, art, scenes, audio, sounds }) => {
  const own = look ? LOOKS[look] : null, turn = own ? own.turn : FADE;
  const local = lang ? SCRIPT[lang].load().fontFamily : own ? own.font() : null;
  const { fps, durationInFrames } = useVideoConfig();
  const at = (s: number) => Math.round(s * fps), frame = useCurrentFrame();
  const wound = look === "scroll" ? scenes.slice(1).reduce((x, s) => x + interpolate(frame, [at(s.start) - LEAD, at(s.start) - LEAD + turn], [0, 1080], ease), 0) : 0; // how far the scroll has moved
  // In the first look the hook sits above a close-up, so the shade moves from the bottom to the top.
  const opening = scenes[0]?.captions[0]?.hook && scenes[1] ? interpolate(frame, [at(scenes[1].start) - LEAD, at(scenes[1].start) - LEAD + FADE], [1, 0], clamp) : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#060b1f" }}>
      {look === "puppet" ? <Cloth /> : look === "scroll" ? <ScrollCloth at={wound} /> : look === "paper" ? <Hall frame={frame} /> : look === "block" ? <Page /> : null}
      {scenes.map((s, i) => {
        const from = i === 0 ? 0 : at(s.start) - LEAD;
        const until = i === scenes.length - 1 ? durationInFrames : at(scenes[i + 1].start) - LEAD + turn;
        return (
          <Sequence key={s.line} from={from} durationInFrames={until - from} name={s.line}>
            {look ? <Slide id={id} look={look} scene={s} index={i} length={until - from} last={i === scenes.length - 1} /> : <Picture id={art ?? id} scene={s} index={i} length={until - from} />}
          </Sequence>
        );
      })}
      {look === "puppet" ? <Stage /> : look === "scroll" ? <Rollers at={wound} /> : look === "paper" ? <Fibre /> : look === "block" ? <Worn /> : <>
        <AbsoluteFill style={{ opacity: 1 - opening, background: "linear-gradient(180deg, rgba(4,8,24,.62) 0%, rgba(4,8,24,0) 16%, rgba(4,8,24,0) 56%, rgba(4,8,24,.72) 70%, rgba(4,8,24,.88) 100%)" }} />
        <AbsoluteFill style={{ opacity: opening, background: "linear-gradient(180deg, rgba(4,8,24,.8) 0%, rgba(4,8,24,.72) 30%, rgba(4,8,24,0) 40%, rgba(4,8,24,0) 78%, rgba(4,8,24,.7) 100%)" }} />
      </>}
      <div style={{ position: "absolute", top: own ? own.header : 150, lineHeight: own ? 1.2 : undefined, width: "100%", textAlign: "center", fontFamily: local ?? title, fontWeight: 600, fontSize: local ? 46 : 40, letterSpacing: local ? 0 : 3, color: own ? own.title : GOLD, textShadow: look === "scroll" || look === "block" ? "none" : "0 2px 14px rgba(4,8,24,.95)" }}>
        {telling}
        {series ? <div style={{ marginTop: 8, fontFamily: local ?? body, fontSize: local ? 38 : 34, letterSpacing: local ? 0 : 1.5, color: own ? own.series : LIGHT, opacity: 0.9 }}>{series}</div> : null}
        {own ? null : <div style={{ margin: "16px auto 0", width: 150, height: 2, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />}
      </div>
      {scenes.flatMap((s, i) =>
        s.captions.map((c, j) => {
          const last = i === scenes.length - 1 && j === s.captions.length - 1;
          const length = last ? durationInFrames - at(c.start) : Math.max(1, at(c.end) - at(c.start));
          return (
            <Sequence key={`${i}-${j}`} from={at(c.start)} durationInFrames={length} name={c.text}>
              {c.hook ? <HookWords caption={c} look={look} lang={lang} /> : look ? <LookWords caption={c} big={s.line === "closing question" || s.line === "teaser"} length={length} lang={lang} look={look} /> : <Words caption={c} big={s.line === "closing question" || s.line === "teaser"} length={length} lang={lang} />}
            </Sequence>
          );
        }),
      )}
      {scenes.length ? <Audio src={staticFile(audio)} /> : null}
      {(sounds ?? []).map((s) => <Audio key={s} src={staticFile(s)} />)}
    </AbsoluteFill>
  );
};
