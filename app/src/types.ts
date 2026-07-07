// ゲーム全体で使う型定義

export type Category = 'vocab' | 'grammar' | 'phrase';

// 1: 中1相当, 2: 中2相当, 3: 中3相当, 4: 高校基礎相当
export type StageLevel = 1 | 2 | 3 | 4;

export interface Question {
  id: string;
  level: StageLevel;
  category: Category;
  /** 出題文(日本語の指示 or 英文の穴埋め) */
  prompt: string;
  choices: string[];
  answerIndex: number;
  explanation: string;
}

export type ElementType = 'leaf' | 'flame' | 'aqua' | 'spark';

export interface CreatureStageDef {
  stage: number; // 0=たまご/幼体 ... 3=最終形態
  name: string;
  emoji: string;
  flavor: string;
  requiredLevel: number; // このステージに到達するのに必要な幻獣レベル
}

export interface CreatureSpecies {
  id: string;
  name: string;
  element: ElementType;
  description: string;
  /** このステージ(ダンジョン)をクリアすると孵化できるようになる */
  unlockStage: StageLevel;
  stages: CreatureStageDef[];
}

export interface OwnedCreature {
  speciesId: string;
  level: number;
  exp: number;
  nickname?: string;
}

export interface QuestionRecord {
  correctCount: number;
  wrongCount: number;
  lastSeenAt: number;
  lastResult: 'correct' | 'wrong' | null;
}

export interface DailyMissionDef {
  id: string;
  title: string;
  description: string;
  target: number;
  reward: { coins: number; exp: number };
}

export interface DailyMissionProgress {
  id: string;
  progress: number;
  claimed: boolean;
}

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  check: (ctx: AchievementCheckCtx) => boolean;
}

export interface AchievementCheckCtx {
  playerLevel: number;
  totalCorrect: number;
  bestStreak: number;
  loginStreak: number;
  clearedBosses: number[];
  ownedCreatureCount: number;
  maxCreatureStage: number;
}

export type StagePhase = 'battle' | 'boss';

export type Tab = 'home' | 'map' | 'zukan' | 'achievements';
