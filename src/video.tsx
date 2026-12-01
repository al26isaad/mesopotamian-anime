
import React from "react";
import {
  AbsoluteFill,
  Img,
  useCurrentFrame,
  interpolate,
  Easing,
} from "remotion";

import gilgameshImage from "../assets/characters/Gilgamesh-reference.png";
import enkiduImage from "../assets/characters/enkidu-reference.png";

const scenes = [
  {
    title: "أوروك",
    text: "قبل آلاف السنين، قامت في بلاد الرافدين مدينة عظيمة...",
    character: null,
    color: "#a87942",
  },
  {
    title: "كلكامش",
    text: "ملك أوروك، صاحب القوة التي تجاوزت حدود البشر.",
    character: "gilgamesh",
    color: "#b58a4e",
  },
  {
    title: "ملك لا يشبه الملوك",
    text: "ثلثاه من الآلهة، وثلثه من البشر، كما تروي الملحمة.",
    character: "gilgamesh",
    color: "#a87942",
  },
  {
    title: "إنكيدو",
    text: "ظهر رجل البرية الذي سيغيّر مصير الملك إلى الأبد.",
    character: "enkidu",
    color: "#71805b",
  },
  {
    title: "البحث عن الخلود",
    text: "لكن هل يستطيع الإنسان أن يهزم الموت؟",
    character: "gilgamesh",
    color: "#bd8750",
  },
];

export const GilgameshVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneDuration = 300;

  const sceneIndex = Math.min(
    Math.floor(frame / sceneDuration),
    scenes.length - 1
  );

  const localFrame = frame - sceneIndex * sceneDuration;
  const scene = scenes[sceneIndex];

  const opacity = interpolate(
    localFrame,
    [0, 35, 255, 300],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const zoom = interpolate(
    localFrame,
    [0, 300],
    [1, 1.13],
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

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(145deg, #101722, #34291f 55%, #090b10)",
        color: "#f3dfb2",
        fontFamily: "Noto Naskh Arabic, Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      {/* Cinematic background light */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 40%, ${scene.color}55, transparent 65%)`,
        }}
      />

      {/* Character artwork */}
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
              height: "88%",
              width: "95%",
              objectFit: "contain",
              transform: `scale(${zoom})`,
              filter: "drop-shadow(0 15px 35px #00000099)",
            }}
          />
        </AbsoluteFill>
      )}

      {/* Dark cinematic overlay */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(to bottom, #00000020 0%, transparent 35%, #080909dd 100%)",
        }}
      />

      {/* Scene title and narration */}
      <AbsoluteFill
        style={{
          justifyContent: "flex-end",
          alignItems: "center",
          padding: "0 65px 170px",
          opacity,
          transform: `translateY(${interpolate(
            localFrame,
            [0, 300],
            [25, -10]
          )}px)`,
        }}
      >
        <div
          style={{
            fontSize: 82,
            fontWeight: 900,
            textAlign: "center",
            textShadow: "0 5px 25px #000",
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
            textShadow: "0 3px 15px #000",
          }}
        >
          {scene.text}
        </div>
      </AbsoluteFill>

      {/* Project identity */}
      <div
        style={{
          position: "absolute",
          bottom: 55,
          width: "100%",
          textAlign: "center",
          fontSize: 21,
          color: "#c9a875",
          letterSpacing: 4,
        }}
      >
        أساطير بلاد الرافدين
      </div>
    </AbsoluteFill>
  );
};
