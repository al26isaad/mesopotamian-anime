
export type Scene = {
  id: string;
  title: string;
  narration: string;
  backgroundPrompt: string;
  character: "gilgamesh" | "enkidu" | null;
  camera: "wide" | "medium" | "close";
  duration: number;
};

export const scenes: Scene[] = [
  {
    id: "uruk",
    title: "أوروك",
    narration: "قبل آلاف السنين، قامت في بلاد الرافدين مدينة عظيمة.",
    backgroundPrompt:
      "Ancient Mesopotamian city of Uruk at sunrise, cinematic Japanese anime, realistic environment",
    character: null,
    camera: "wide",
    duration: 300,
  },
  {
    id: "gilgamesh",
    title: "كلكامش",
    narration: "في أوروك وُلد رجل لم يكن كغيره من البشر.",
    backgroundPrompt:
      "Ancient Mesopotamian royal palace, cinematic Japanese anime, dramatic lighting",
    character: "gilgamesh",
    camera: "medium",
    duration: 300,
  },
];
