
import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
} from "remotion";

const scenes = [
  {
    title: "أوروك",
    text: "قبل آلاف السنين، قامت في بلاد الرافدين مدينة عظيمة...",
  },
  {
    title: "كلكامش",
    text: "ملك أوروك، صاحب القوة التي تجاوزت حدود البشر.",
  },
  {
    title: "ملك لا يشبه الملوك",
    text: "ثلثاه من الآلهة، وثلثه من البشر، كما تروي الملحمة.",
  },
  {
    title: "إنكيدو",
    text: "ظهر الرجل الذي سيغيّر مصير الملك إلى الأبد.",
  },
  {
    title: "البحث عن الخلود",
    text: "لكن هل يستطيع الإنسان أن يهزم الموت؟",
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

  const movement = interpolate(
    localFrame,
    [0, 300],
    [50, -20]
  );

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(160deg, #101b2b 0%, #513b2b 55%, #120e0b 100%)",
        color: "#f3dfb2",
        fontFamily: "Noto Naskh Arabic, Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          opacity,
          transform: `translateY(${movement}px)`,
          padding: 70,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 650,
            height: 650,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(211,145,66,0.25), transparent 70%)",
          }}
        />

        <div
          style={{
            fontSize: 86,
            fontWeight: 900,
            textAlign: "center",
            textShadow: "0 5px 25px #000",
            zIndex: 2,
          }}
        >
          {scene.title}
        </div>

        <div
          style={{
            width: 180,
            height: 3,
            background: "#c99b55",
            margin: "35px 0",
          }}
        />

        <div
          style={{
            fontSize: 39,
            lineHeight: 1.8,
            textAlign: "center",
            maxWidth: 850,
            zIndex: 2,
          }}
        >
          {scene.text}
        </div>
      </AbsoluteFill>

      <div
        style={{
          position: "absolute",
          bottom: 65,
          width: "100%",
          textAlign: "center",
          fontSize: 22,
          color: "#c9a875",
          letterSpacing: 5,
        }}
      >
        أساطير بلاد الرافدين
      </div>
    </AbsoluteFill>
  );
};
