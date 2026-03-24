import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { Audio, staticFile } from "remotion";
import { Scene1Terminal } from "./scenes/Scene1Terminal";
import { Scene2Fix } from "./scenes/Scene2Fix";
import { Scene3Demo } from "./scenes/Scene3Demo";
import { Scene4PayPage } from "./scenes/Scene4PayPage";
import { Scene5CTA } from "./scenes/Scene5CTA";
import {
  CROSSFADE_FRAMES,
  SCENE1_DURATION,
  SCENE2_DURATION,
  SCENE3_DURATION,
  SCENE4_DURATION,
  SCENE5_DURATION,
} from "./constants";

const crossfade = {
  presentation: fade(),
  timing: linearTiming({ durationInFrames: CROSSFADE_FRAMES }),
};

export const KibbleLaunchVideo: React.FC = () => {
  return (
    <>
    <Audio
      src={staticFile("raye-sped-up.mp3")}
      volume={0.5}
    />
    <TransitionSeries>
      <TransitionSeries.Sequence durationInFrames={SCENE1_DURATION}>
        <Scene1Terminal />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition {...crossfade} />

      <TransitionSeries.Sequence durationInFrames={SCENE2_DURATION}>
        <Scene2Fix />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition {...crossfade} />

      <TransitionSeries.Sequence durationInFrames={SCENE3_DURATION}>
        <Scene3Demo />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition {...crossfade} />

      <TransitionSeries.Sequence durationInFrames={SCENE4_DURATION}>
        <Scene4PayPage />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition {...crossfade} />

      <TransitionSeries.Sequence durationInFrames={SCENE5_DURATION}>
        <Scene5CTA />
      </TransitionSeries.Sequence>
    </TransitionSeries>
    </>
  );
};
