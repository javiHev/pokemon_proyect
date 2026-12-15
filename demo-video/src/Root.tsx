import { Composition } from "remotion";
import { Demo, DemoProps } from "./Demo";
import { FPS, T } from "./data";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DemoPokeBattle"
      component={Demo}
      durationInFrames={Math.round(T.end * FPS)}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{ aviso: true } satisfies DemoProps}
    />
  );
};
