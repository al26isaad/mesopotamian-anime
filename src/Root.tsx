
import React from "react";
import { Composition } from "remotion";
import { GilgameshVideo } from "./video";
import { scenes } from "./scenes";

const totalDuration = scenes.reduce(
  (total, scene) => total + scene.duration,
  0
);

export const Root: React.FC = () => {
  return (
    <Composition
      id="Gilgamesh"
      component={GilgameshVideo}
      durationInFrames={totalDuration}
      fps={30}
      width={1080}
      height={1920}
    />
  );
};
