import { Audio } from "@remotion/media";
import { loadFont as loadTitle } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadBody } from "@remotion/google-fonts/EBGaramond";
import { loadFont as loadPuppet } from "@remotion/google-fonts/Eczar";
import { loadFont as loadHindi } from "@remotion/google-fonts/NotoSerifDevanagari";
import { loadFont as loadTamil } from "@remotion/google-fonts/NotoSerifTamil";
import { loadFont as loadTelugu } from "@remotion/google-fonts/NotoSerifTelugu";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Placeholder, PuppetScene } from "./Placeholder";
import { Cloth, Stage } from "./Puppet";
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

// The shadow-puppet look sets its words on the curtain at the top, in a carved-looking face. `long` as above.
const CURTAIN: Record<"en" | Lang, { size: number; big: number; height: number; long: [number, number] }> = {
  en: { size: 76, big: 78, height: 1.1, long: [30, 68] }, hi: { size: 70, big: 66, height: 1.3, long: [50, 56] },
  te: { size: 66, big: 62, height: 1.38, long: [60, 53] }, ta: { size: 58, big: 55, height: 1.4, long: [60, 47] },
};
const carved = () => loadPuppet("normal", { weights: ["600"], subsets: ["latin", "devanagari"] }).fontFamily;

export type Caption = { text: string; start: number; end: number };
export type Scene = { line: string; start: number; end: number; image: string | null; captions: Caption[]; clock?: [number, number][] };
export type EpisodeProps = { id: string; telling: string; series: string | null; lang?: Lang; look?: "puppet" | null; tail: number; scenes: Scene[]; audio: string };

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

// One puppet scene pushes the last one off the cloth.
const Slide: React.FC<{ id: string; scene: Scene; index: number; length: number; last: boolean }> = ({ id, scene, index, length, last }) => {
  const frame = useCurrentFrame(), { fps } = useVideoConfig(), ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };
  const x = (index === 0 ? 0 : interpolate(frame, [0, FADE], [1080, 0], ease)) - (last ? 0 : interpolate(frame, [length - FADE, length], [0, 1080], ease));
  return <AbsoluteFill style={{ transform: `translateX(${x}px)` }}><PuppetScene id={id} index={index} frame={artFrame(frame, index, fps, scene.clock)} length={length} /></AbsoluteFill>;
};

const CurtainWords: React.FC<{ caption: Caption; big: boolean; length: number; lang?: Lang }> = ({ caption, big, length, lang }) => {
  const frame = useCurrentFrame(), c = CURTAIN[lang ?? "en"], opacity = interpolate(frame, [0, 4], [0, 1], clamp) * (big ? 1 : interpolate(frame, [length - 3, length], [1, 0], clamp));
  return (
    <AbsoluteFill style={{ top: 268, height: 256, left: 70, width: 940, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: lang === "te" || lang === "ta" ? SCRIPT[lang].load().fontFamily : carved(), fontWeight: 600, fontSize: !big ? c.size : caption.text.length > c.long[0] ? c.long[1] : c.big, lineHeight: c.height, textAlign: "center", color: big ? "#ffd987" : "#fff6e0", opacity, transform: `scale(${interpolate(frame, [0, 5], [0.95, 1], clamp)})`, textWrap: "balance", textShadow: "0 4px 0 rgba(30,4,8,.85), 0 0 18px rgba(30,4,8,.9)" }}>
        {caption.text.split(" ").map((w, i) => <span key={i}>{i ? " " : ""}<span style={{ whiteSpace: "nowrap" }}>{w}</span></span>)}
      </div>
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

export const Episode: React.FC<EpisodeProps> = ({ id, telling, series, lang, look, scenes, audio }) => {
  const puppet = look === "puppet", Caption = puppet ? CurtainWords : Words;
  const local = lang ? SCRIPT[lang].load().fontFamily : puppet ? carved() : null;
  const { fps, durationInFrames } = useVideoConfig();
  const at = (s: number) => Math.round(s * fps);
  return (
    <AbsoluteFill style={{ backgroundColor: "#060b1f" }}>
      {puppet ? <Cloth /> : null}
      {scenes.map((s, i) => {
        const from = i === 0 ? 0 : at(s.start) - LEAD;
        const until = i === scenes.length - 1 ? durationInFrames : at(scenes[i + 1].start) - LEAD + FADE;
        return (
          <Sequence key={s.line} from={from} durationInFrames={until - from} name={s.line}>
            {puppet ? <Slide id={id} scene={s} index={i} length={until - from} last={i === scenes.length - 1} /> : <Picture id={id} scene={s} index={i} length={until - from} />}
          </Sequence>
        );
      })}
      {puppet ? <Stage /> : <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,24,.62) 0%, rgba(4,8,24,0) 16%, rgba(4,8,24,0) 56%, rgba(4,8,24,.72) 70%, rgba(4,8,24,.88) 100%)" }} />}
      <div style={{ position: "absolute", top: puppet ? 142 : 150, lineHeight: puppet ? 1.2 : undefined, width: "100%", textAlign: "center", fontFamily: local ?? title, fontWeight: 600, fontSize: local ? 46 : 40, letterSpacing: local ? 0 : 3, color: GOLD, textShadow: "0 2px 14px rgba(4,8,24,.95)" }}>
        {telling}
        {series ? <div style={{ marginTop: 8, fontFamily: local ?? body, fontSize: local ? 38 : 34, letterSpacing: local ? 0 : 1.5, color: LIGHT, opacity: 0.9 }}>{series}</div> : null}
        {puppet ? null : <div style={{ margin: "16px auto 0", width: 150, height: 2, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />}
      </div>
      {scenes.flatMap((s, i) =>
        s.captions.map((c, j) => {
          const last = i === scenes.length - 1 && j === s.captions.length - 1;
          const length = last ? durationInFrames - at(c.start) : Math.max(1, at(c.end) - at(c.start));
          return (
            <Sequence key={`${i}-${j}`} from={at(c.start)} durationInFrames={length} name={c.text}>
              <Caption caption={c} big={s.line === "closing question" || s.line === "teaser"} length={length} lang={lang} />
            </Sequence>
          );
        }),
      )}
      {scenes.length ? <Audio src={staticFile(audio)} /> : null}
    </AbsoluteFill>
  );
};
