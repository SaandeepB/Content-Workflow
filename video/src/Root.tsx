import { Composition, Still } from "remotion";
import { Banner, type KitProps, Profile } from "./ChannelKit";
import { type Job, Wardrobe } from "./Wardrobe";
import { Episode, type EpisodeProps } from "./Episode";

const FPS = 30;
const empty: EpisodeProps = { id: "", telling: "", series: null, tail: 1, scenes: [], audio: "narration.wav" };

const kit: KitProps = { lang: "en", word: "DAILY", series: "", tagline: "", sub: "" };

export const Root: React.FC = () => (
  <>
  <Composition id="Wardrobe" component={Wardrobe} width={720} height={960} fps={30} durationInFrames={1} defaultProps={{ jobs: [] as Job[] }} calculateMetadata={({ props }) => ({ durationInFrames: Math.max(1, props.jobs.length) })} />
  <Still id="Profile" component={Profile} width={1000} height={1000} defaultProps={kit} />
  <Still id="Banner" component={Banner} width={2560} height={1440} defaultProps={kit} />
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
  </>
);
