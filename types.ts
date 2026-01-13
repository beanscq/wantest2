
export enum CharacterId {
  WenFu = 'wenfu',
  SongYu = 'songyu',
  LaoGe = 'laoge',
  YiChen = 'yichen',
  Narrator = 'narrator',
  Player = 'player'
}

export interface AffectionState {
  wenfu: number;
  songyu: number;
  laoge: number;
  yichen: number;
}

export enum RebuttalType {
  Logic = 'logic',
  Emotion = 'emotion',
  Data = 'data',
  Special = 'special'
}

export enum MiniGameType {
  Debate = 'debate',
  LogicMatch = 'logic_match'
}

export interface Choice {
  text: string;
  nextSceneId: string;
  affectionImpact?: Partial<AffectionState>;
  rebuttalType?: RebuttalType;
  isImportant?: boolean;
}

export interface Scene {
  id: string;
  background: string;
  character?: CharacterId;
  expression?: string;
  speakerName?: string;
  text: string;
  choices?: Choice[];
  nextSceneId?: string;
  isMiniGame?: boolean;
  miniGameType?: MiniGameType;
  miniGameTarget?: CharacterId;
  miniGameStatement?: string;
  chapterName?: string;
  location?: string;
}

export interface GameSaveData {
  currentSceneId: string;
  affection: AffectionState;
  playerName: string;
  timestamp: number;
}
