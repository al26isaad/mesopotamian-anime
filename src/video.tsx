import React from "react";
import {
  AbsoluteFill,
  Img,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";

import { scenes } from "./scenes";

import urukBackground from "../assets/generated/gilgamesh-episode-01/uruk-background.jpg";
import gilgameshImage from "../assets/characters/Gilgamesh-reference.png";
import enkiduImage from "../assets/characters/enkidu-reference.png";

export const GilgameshVideo: React.FC = () => {
  const frame = useCurrentFrame();

  let elapsed = 0;
  let sceneIndex = scenes.length - 1;

  for (let i = 0; i < scenes.length; i++) {
    if (frame < elapsed + scenes[i].duration) {
      sceneIndex = i;
      break;
    }
    elapsed += scenes[i].duration;
  }

  const scene = scenes[sceneIndex];
  const localFrame = frame - elapsed;

  const opacity = interpolate(
    localFrame,
    [0, 30, scene.duration - 30, scene.duration],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const zoom = interpolate(
    localFrame,
    [0, scene.duration],
    [1, 1.12],
    {
      easing: Easing.inOut(Easing.ease),
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }
  );

  const characterImage =
    scene.character === "gilgamesh"
      ? gilgameshImage
      : scene.character === "enkidu"
      ? enkiduImage
      : null;

  const backgroundImage =
    scene.id === "uruk" ? urukBackground : null;

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(145deg, #101722, #34291f, #090b10)",
        color: "#f3dfb2",
        fontFamily: "Noto Naskh Arabic, Arial, sans-serif",
      }}
    >
      {backgroundImage && (
        <AbsoluteFill>
          <Img
            src={backgroundImage}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${zoom})`,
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

      {characterImage && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            opacity,
          }}
        >
          <Img
            src={characterImage}
            style={{
              width: "95%",
              height: "88%",
              objectFit: "contain",
              transform: `scale(${zoom})`,
              filter: "drop-shadow(0 15px 35px #00000099)",
            }}
          />
        </AbsoluteFill>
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
