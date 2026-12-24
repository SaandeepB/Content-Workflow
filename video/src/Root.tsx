import { Composition } from "remotion";
import { Episode, type EpisodeProps } from "./Episode";

const FPS = 30;
const empty: EpisodeProps = { id: "", telling: "", series: null, tail: 1, scenes: [], audio: "narration.wav" };

export const Root: React.FC = () => (
  <Composition
    id="Episode"
    component={Episode}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={FPS}
    defaultProps={empty}
    calculateMetadata={({ props }) => ({
      durationInFrames: Math.max(1, Math.ceil(((props.scenes.at(-1)?.end ?? 0) + props.tail) * FPS)),
    })}
  />
);
