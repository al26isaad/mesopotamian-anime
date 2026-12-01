
import React from "react";
import { Composition } from "remotion";
import { GilgameshVideo } from "./video";

export const Root: React.FC = () => {
  return (
    <Composition
      id="Gilgamesh"
      component={GilgameshVideo}
      durationInFrames={1500}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
