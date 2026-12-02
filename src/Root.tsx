import React from "react";
import { Composition } from "remotion";
import { GilgameshVideo } from "./video";
import episode from "../production/current-episode.json";

const totalDuration = episode.scenes.reduce(
  (total, scene) => total + Math.ceil(scene.durationSeconds * episode.fps),
  0
);

export const Root: React.FC = () => {
  return (
    <Composition
      id="Gilgamesh"
      component={GilgameshVideo}
      durationInFrames={totalDuration}
      fps={episode.fps}
      width={episode.resolution.width}
      height={episode.resolution.height}
    />
  );
};
