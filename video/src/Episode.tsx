import { Audio } from "@remotion/media";
import { loadFont as loadTitle } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadBody } from "@remotion/google-fonts/EBGaramond";
import { loadFont as loadPaper } from "@remotion/google-fonts/Baloo2";
import { loadFont as loadPuppet } from "@remotion/google-fonts/Eczar";
import { loadFont as loadScroll } from "@remotion/google-fonts/YatraOne";
import { loadFont as loadHindi } from "@remotion/google-fonts/NotoSerifDevanagari";
import { loadFont as loadTamil } from "@remotion/google-fonts/NotoSerifTamil";
import { loadFont as loadTelugu } from "@remotion/google-fonts/NotoSerifTelugu";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Fibre, Hall, PAPER } from "./Paper";
import { PaperScene, Placeholder, PuppetScene, ScrollScene } from "./Placeholder";
import { Cloth, Stage } from "./Puppet";
import { Rollers, SCROLL, ScrollCloth } from "./Scroll";
import { GOLD, LIGHT } from "./scenes/parts";

const title = loadTitle("normal", { weights: ["600"], subsets: ["latin"] }).fontFamily;
const body = loadBody("normal", { weights: ["600"], subsets: ["latin"] }).fontFamily;

// How each translated version is set: the font, and caption sizes for ordinary lines and for the closing lines.
// long: closing lines over this many characters get this smaller size, so they stay below the figures.
type Lang = "hi" | "te" | "ta";
const SCRIPT: Record<Lang, { load: () => { fontFamily: string }; size: number; big: number; height: number; long?: [number, number] }> = {
  hi: { load: () => loadHindi("normal", { weights: ["600"], subsets: ["devanagari", "latin"] }), size: 72, big: 70, height: 1.4, long: [75, 60] },
  te: { load: () => loadTelugu("normal", { weights: ["600"], subsets: ["telugu", "latin"] }), size: 66, big: 64, height: 1.45, long: [80, 54] },
  ta: { load: () => loadTamil("normal", { weights: ["600"], subsets: ["tamil", "latin"] }), size: 58, big: 56, height: 1.45, long: [60, 48] },
};

// Looks other than the first. Each has its own lettering, place for the words, and way of changing scene.
export type Look = "puppet" | "scroll" | "paper";
type Sizes = Record<"en" | Lang, { size: number; big: number; height: number; long: [number, number] }>; // `long` as above
const LOOKS: Record<Look, { font: () => string; top: number; header: number; color: string; big: string; title: string; series: string; shadow: string; turn: number; sizes: Sizes }> = {
  puppet: { // carved letters on the curtain at the top
    font: () => loadPuppet("normal", { weights: ["600"], subsets: ["latin", "devanagari"] }).fontFamily, top: 268, header: 142, color: "#fff6e0", big: "#ffd987", title: GOLD, series: LIGHT, shadow: "0 4px 0 rgba(30,4,8,.85), 0 0 18px rgba(30,4,8,.9)", turn: 12, sizes: {
      en: { size: 76, big: 78, height: 1.1, long: [30, 68] }, hi: { size: 70, big: 66, height: 1.3, long: [50, 56] },
      te: { size: 66, big: 62, height: 1.38, long: [60, 53] }, ta: { size: 58, big: 55, height: 1.4, long: [60, 47] },
    } },
  scroll: { // brush letters in ink, below the picture
    font: () => loadScroll("normal", { weights: ["400"], subsets: ["latin", "devanagari"] }).fontFamily, top: 1262, header: 150, color: SCROLL.ink, big: SCROLL.madder, title: SCROLL.madder, series: SCROLL.ink, shadow: `0 0 10px ${SCROLL.cloth}, 0 0 10px ${SCROLL.cloth}`, turn: 20, sizes: {
      en: { size: 84, big: 82, height: 1.12, long: [30, 72] }, hi: { size: 78, big: 74, height: 1.25, long: [50, 62] },
      te: { size: 68, big: 64, height: 1.38, long: [60, 55] }, ta: { size: 60, big: 57, height: 1.4, long: [60, 44] },
    } },
  paper: { // round letters on the dark front sheet at the top
    font: () => loadPaper("normal", { weights: ["800"], subsets: ["latin", "devanagari"] }).fontFamily, top: 262, header: 100, color: PAPER.cream, big: PAPER.gold, title: PAPER.gold, series: PAPER.cream, shadow: "0 5px 0 #02110f, 0 12px 18px rgba(0,0,0,.5)", turn: 10, sizes: {
      en: { size: 84, big: 80, height: 1.02, long: [50, 68] }, hi: { size: 76, big: 70, height: 1.2, long: [50, 60] },
      te: { size: 66, big: 62, height: 1.38, long: [60, 53] }, ta: { size: 58, big: 55, height: 1.4, long: [60, 47] },
    } },
};

export type Caption = { text: string; start: number; end: number; hook?: number[] }; // hook: when each sentence of the hook is spoken
export type Scene = { line: string; start: number; end: number; image: string | null; captions: Caption[]; clock?: [number, number][] };
export type EpisodeProps = { id: string; telling: string; series: string | null; lang?: Lang; look?: Look | null; tail: number; scenes: Scene[]; audio: string; sounds?: string[] };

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
        <Placeholder id={id} index={index} frame={artFrame(frame, index, fps, scene.clock)} length={length} />
      )}
    </AbsoluteFill>
  );
};

// One scene pushes the last one out sideways.
const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };
const Slide: React.FC<{ id: string; look: Look; scene: Scene; index: number; length: number; last: boolean }> = ({ id, look, scene, index, length, last }) => {
  const frame = useCurrentFrame(), { fps } = useVideoConfig(), { turn } = LOOKS[look], Art = look === "puppet" ? PuppetScene : look === "scroll" ? ScrollScene : PaperScene;
  const x = (index === 0 ? 0 : interpolate(frame, [0, turn], [1080, 0], ease)) - (last ? 0 : interpolate(frame, [length - turn, length], [0, 1080], ease));
  return <AbsoluteFill style={{ transform: `translateX(${x}px)` }}><Art id={id} index={index} frame={artFrame(frame, index, fps, scene.clock)} length={length} /></AbsoluteFill>;
};

const LookWords: React.FC<{ caption: Caption; big: boolean; length: number; lang?: Lang; look: Look }> = ({ caption, big, length, lang, look }) => {
  const frame = useCurrentFrame(), l = LOOKS[look], c = l.sizes[lang ?? "en"], opacity = interpolate(frame, [0, 4], [0, 1], clamp) * (big ? 1 : interpolate(frame, [length - 3, length], [1, 0], clamp));
  return (
    <AbsoluteFill style={{ top: l.top, height: 256, left: 70, width: 940, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: lang === "te" || lang === "ta" ? SCRIPT[lang].load().fontFamily : l.font(), fontWeight: look === "scroll" && lang !== "te" && lang !== "ta" ? 400 : 600, fontSize: !big ? c.size : caption.text.length > c.long[0] ? c.long[1] : c.big, lineHeight: c.height, textAlign: "center", color: big ? l.big : l.color, opacity, transform: `scale(${interpolate(frame, [0, 5], [0.95, 1], clamp)})`, textWrap: "balance", textShadow: l.shadow }}>
        {caption.text.split(" ").map((w, i) => <span key={i}>{i ? " " : ""}<span style={{ whiteSpace: "nowrap" }}>{w}</span></span>)}
      </div>
    </AbsoluteFill>
  );
};

// The hook: all of it, large, from the first frame. The last sentence is in the second colour and swells when it is spoken.
const HookWords: React.FC<{ caption: Caption; look: Look }> = ({ caption, look }) => {
  const frame = useCurrentFrame(), { fps } = useVideoConfig(), l = LOOKS[look], parts = caption.text.match(/[^.?!\u0964]+[.?!\u0964]+/g) ?? [caption.text];
  return (
    <AbsoluteFill style={{ top: l.top - 26, height: 350, left: 60, width: 960, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontFamily: l.font(), fontWeight: 800, fontSize: caption.text.length > 40 ? 96 : 114, lineHeight: 0.94, textAlign: "center", letterSpacing: -1, textShadow: l.shadow }}>
      {parts.map((t, i) => { const at = (caption.hook?.[i] ?? 0) * fps, last = i > 0 && i === parts.length - 1; return <div key={i} style={{ color: last ? l.big : l.color, textWrap: "balance", transform: last ? `scale(${1 + 0.1 * interpolate(frame, [at - 2, at + 3, at + 12], [0, 1, 0.35], clamp)})` : undefined }}>{t.trim()}</div>; })}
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

export const Episode: React.FC<EpisodeProps> = ({ id, telling, series, lang, look, scenes, audio, sounds }) => {
  const own = look ? LOOKS[look] : null, turn = own ? own.turn : FADE;
  const local = lang ? SCRIPT[lang].load().fontFamily : own ? own.font() : null;
  const { fps, durationInFrames } = useVideoConfig();
  const at = (s: number) => Math.round(s * fps), frame = useCurrentFrame();
  const wound = look === "scroll" ? scenes.slice(1).reduce((x, s) => x + interpolate(frame, [at(s.start) - LEAD, at(s.start) - LEAD + turn], [0, 1080], ease), 0) : 0; // how far the scroll has moved
  return (
    <AbsoluteFill style={{ backgroundColor: "#060b1f" }}>
      {look === "puppet" ? <Cloth /> : look === "scroll" ? <ScrollCloth at={wound} /> : look === "paper" ? <Hall frame={frame} /> : null}
      {scenes.map((s, i) => {
        const from = i === 0 ? 0 : at(s.start) - LEAD;
        const until = i === scenes.length - 1 ? durationInFrames : at(scenes[i + 1].start) - LEAD + turn;
        return (
          <Sequence key={s.line} from={from} durationInFrames={until - from} name={s.line}>
            {look ? <Slide id={id} look={look} scene={s} index={i} length={until - from} last={i === scenes.length - 1} /> : <Picture id={id} scene={s} index={i} length={until - from} />}
          </Sequence>
        );
      })}
      {look === "puppet" ? <Stage /> : look === "scroll" ? <Rollers at={wound} /> : look === "paper" ? <Fibre /> : <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,24,.62) 0%, rgba(4,8,24,0) 16%, rgba(4,8,24,0) 56%, rgba(4,8,24,.72) 70%, rgba(4,8,24,.88) 100%)" }} />}
      <div style={{ position: "absolute", top: own ? own.header : 150, lineHeight: own ? 1.2 : undefined, width: "100%", textAlign: "center", fontFamily: local ?? title, fontWeight: 600, fontSize: local ? 46 : 40, letterSpacing: local ? 0 : 3, color: own ? own.title : GOLD, textShadow: look === "scroll" ? "none" : "0 2px 14px rgba(4,8,24,.95)" }}>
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
              {look && c.hook ? <HookWords caption={c} look={look} /> : look ? <LookWords caption={c} big={s.line === "closing question" || s.line === "teaser"} length={length} lang={lang} look={look} /> : <Words caption={c} big={s.line === "closing question" || s.line === "teaser"} length={length} lang={lang} />}
            </Sequence>
          );
        }),
      )}
      {scenes.length ? <Audio src={staticFile(audio)} /> : null}
      {(sounds ?? []).map((s) => <Audio key={s} src={staticFile(s)} />)}
    </AbsoluteFill>
  );
};
