import { Audio } from "@remotion/media";
import { loadFont as loadTitle } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadBody } from "@remotion/google-fonts/EBGaramond";
import { loadFont as loadHindi } from "@remotion/google-fonts/NotoSerifDevanagari";
import { AbsoluteFill, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Placeholder } from "./Placeholder";
import { GOLD, LIGHT } from "./scenes/parts";

const title = loadTitle("normal", { weights: ["600"], subsets: ["latin"] }).fontFamily;
const body = loadBody("normal", { weights: ["600"], subsets: ["latin"] }).fontFamily;
const hindiFont = loadHindi("normal", { weights: ["600"], subsets: ["devanagari", "latin"] }).fontFamily;

export type Caption = { text: string; start: number; end: number };
export type Scene = { line: string; start: number; end: number; image: string | null; captions: Caption[]; clock?: [number, number][] };
export type EpisodeProps = { id: string; telling: string; series: string | null; hindi?: boolean; tail: number; scenes: Scene[]; audio: string };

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

const Words: React.FC<{ caption: Caption; big: boolean; length: number; hindi?: boolean }> = ({ caption, big, length, hindi }) => {
  const frame = useCurrentFrame();
  const rise = interpolate(frame, [0, 5], [14, 0], { ...clamp, easing: Easing.out(Easing.cubic) });
  const opacity = interpolate(frame, [0, 4], [0, 1], clamp) * (big ? 1 : interpolate(frame, [length - 3, length], [1, 0.0], clamp));
  return (
    // Kept clear of the app buttons on the right and the post caption at the bottom.
    <AbsoluteFill style={{ top: big ? (caption.text.length > 34 ? 1285 : 1235) : 1280, height: 260, left: 90, width: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          fontFamily: hindi ? hindiFont : big ? title : body, fontWeight: 600, fontSize: hindi ? (big ? 70 : 72) : big ? (caption.text.length > 34 ? 74 : 84) : 76, lineHeight: hindi ? 1.4 : 1.16, textAlign: "center",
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

export const Episode: React.FC<EpisodeProps> = ({ id, telling, series, hindi, scenes, audio }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const at = (s: number) => Math.round(s * fps);
  return (
    <AbsoluteFill style={{ backgroundColor: "#060b1f" }}>
      {scenes.map((s, i) => {
        const from = i === 0 ? 0 : at(s.start) - LEAD;
        const until = i === scenes.length - 1 ? durationInFrames : at(scenes[i + 1].start) - LEAD + FADE;
        return (
          <Sequence key={s.line} from={from} durationInFrames={until - from} name={s.line}>
            <Picture id={id} scene={s} index={i} length={until - from} />
          </Sequence>
        );
      })}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, rgba(4,8,24,.62) 0%, rgba(4,8,24,0) 16%, rgba(4,8,24,0) 56%, rgba(4,8,24,.72) 70%, rgba(4,8,24,.88) 100%)" }} />
      <div style={{ position: "absolute", top: 150, width: "100%", textAlign: "center", fontFamily: hindi ? hindiFont : title, fontWeight: 600, fontSize: hindi ? 46 : 40, letterSpacing: hindi ? 0 : 3, color: GOLD, textShadow: "0 2px 14px rgba(4,8,24,.95)" }}>
        {telling}
        {series ? <div style={{ marginTop: 8, fontFamily: hindi ? hindiFont : body, fontSize: hindi ? 38 : 34, letterSpacing: hindi ? 0 : 1.5, color: LIGHT, opacity: 0.9 }}>{series}</div> : null}
        <div style={{ margin: "16px auto 0", width: 150, height: 2, background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)` }} />
      </div>
      {scenes.flatMap((s, i) =>
        s.captions.map((c, j) => {
          const last = i === scenes.length - 1 && j === s.captions.length - 1;
          const length = last ? durationInFrames - at(c.start) : Math.max(1, at(c.end) - at(c.start));
          return (
            <Sequence key={`${i}-${j}`} from={at(c.start)} durationInFrames={length} name={c.text}>
              <Words caption={c} big={s.line === "closing question" || s.line === "teaser"} length={length} hindi={hindi} />
            </Sequence>
          );
        }),
      )}
      {scenes.length ? <Audio src={staticFile(audio)} /> : null}
    </AbsoluteFill>
  );
};
