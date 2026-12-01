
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
