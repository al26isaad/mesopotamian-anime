
import { scenes } from "./scenes";

export type AssetType =
  | "character"
  | "background"
  | "voice"
  | "music"
  | "sound-effect";

export type AssetStatus =
  | "pending"
  | "generated"
  | "approved"
  | "failed";

export type ProductionAsset = {
  id: string;
  type: AssetType;
  prompt: string;
  file?: string;
  status: AssetStatus;
};

export type SceneProduction = {
  sceneId: string;
  assets: ProductionAsset[];
};

export type EpisodeProduction = {
  episodeId: string;
  title: string;
  scenes: SceneProduction[];
};

export const createEpisodeProduction = (): EpisodeProduction => {
  return {
    episodeId: "gilgamesh-episode-01",
    title: "الحلقة الأولى",

    scenes: scenes.map((scene) => {
      const assets: ProductionAsset[] = [
        {
          id: `${scene.id}-background`,
          type: "background",
          prompt: scene.backgroundPrompt,
          status: "pending",
        },
      ];

      if (scene.character) {
        assets.push({
          id: `${scene.id}-${scene.character}`,
          type: "character",
          prompt: `Cinematic scene featuring ${scene.character}`,
          status: "pending",
        });
      }

      return {
        sceneId: scene.id,
        assets,
      };
    }),
  };
};
