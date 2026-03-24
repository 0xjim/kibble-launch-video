import "./index.css";
import { Composition } from "remotion";
import { KibbleLaunchVideo } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="KibbleLaunchVideo"
        component={KibbleLaunchVideo}
        durationInFrames={853}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
