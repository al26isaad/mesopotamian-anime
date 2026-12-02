import React from "react";
import {
  AbsoluteFill,
  Img,
  useCurrentFrame,
  interpolate,
  Easing,
  staticFile,
} from "remotion";

import episode from "../production/current-episode.json";

export const GilgameshVideo: React.FC = () => {
  const frame = useCurrentFrame();

  let elapsed = 0;
  let sceneIndex = episode.scenes.length - 1;

  for (let i = 0; i < episode.scenes.length; i++) {
    const duration = Math.ceil(
      episode.scenes[i].durationSeconds * episode.fps
    );

    if (frame < elapsed + duration) {
      sceneIndex = i;
      break;
    }

    elapsed += duration;
  }

  const scene = episode.scenes[sceneIndex];
  const duration = Math.ceil(scene.durationSeconds * episode.fps);
  const localFrame = frame - elapsed;

  const fadeFrames = Math.min(30, Math.floor(duration / 4));

  const opacity = interpolate(
    localFrame,
    [0, fadeFrames, duration - fadeFrames, duration],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const zoom = interpolate(
    localFrame,
    [0, duration],
    [1, 1.12],
    {
      easing: Easing.inOut(Easing.ease),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const backgroundTransform =
    scene.camera.movement === "pan-left"
      ? `translateX(${(1 - zoom) * 250}px) scale(${zoom})`
      : scene.camera.movement === "pan-right"
      ? `translateX(${(zoom - 1) * 250}px) scale(${zoom})`
      : scene.camera.movement === "tilt-up"
      ? `translateY(${(zoom - 1) * -180}px) scale(${zoom})`
      : scene.camera.movement === "tilt-down"
      ? `translateY(${(zoom - 1) * 180}px) scale(${zoom})`
      : `scale(${
          scene.camera.movement === "static" ? 1 : zoom
        })`;

  const characterFiles = (
    scene.characters as Array<{
      characterId: string;
      action: string;
      file: string | null;
    }>
  ).map((item) => {
    const character = episode.characters.find(
      (entry) => entry.id === item.characterId
    );

    return {
      id: item.characterId,
      file: item.file || character?.referenceImage || null,
    };
  });

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(145deg, #101722, #34291f, #090b10)",
        color: "#f3dfb2",
        fontFamily: "Noto Naskh Arabic, Arial, sans-serif",
      }}
    >
      {scene.background.file && (
        <AbsoluteFill>
          <Img
            src={staticFile(scene.background.file)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: backgroundTransform,
            }}
          />
        </AbsoluteFill>
      )}

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to bottom, #00000055, #00000015 35%, #080909e8)",
        }}
      />

      {characterFiles.map((character) =>
        character.file ? (
          <AbsoluteFill
            key={character.id}
            style={{
              justifyContent: "center",
              alignItems: "center",
              opacity,
            }}
          >
            <Img
              src={staticFile(character.file)}
              style={{
                width: "95%",
                height: "88%",
                objectFit: "contain",
                transform: `scale(${zoom})`,
                filter: "drop-shadow(0 15px 35px #00000099)",
              }}
            />
          </AbsoluteFill>
        ) : null
      )}

      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          padding: "0 65px 170px",
          opacity,
        }}
      >
        <div
          style={{
            fontSize: 82,
            fontWeight: 900,
            textAlign: "center",
          }}
        >
          {scene.title}
        </div>

        <div
          style={{
            width: 170,
            height: 3,
            background: "#c99b55",
            margin: "25px 0",
          }}
        />

        <div
          style={{
            fontSize: 36,
            lineHeight: 1.8,
            textAlign: "center",
            maxWidth: 850,
          }}
        >
          {scene.narration}
        </div>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          bottom: 55,
          width: "100%",
          textAlign: "center",
          fontSize: 21,
          color: "#c9a875",
        }}
      >
        أساطير بلاد الرافدين
      </div>
    </AbsoluteFill>
  );
};
