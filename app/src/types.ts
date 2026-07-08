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

// 進化の分岐先。成長期第3段階への進化時にプレイヤーが4方向から選ぶ。
// valor=勇壮(かっこよさ) / grace=気高さ(かっこよさ) / bloom=可憐(可愛さ) / twinkle=きらめき(可愛さ)
export type EvolutionBranch = 'valor' | 'grace' | 'bloom' | 'twinkle';

export interface CreatureStageDef {
  stage: number; // 0=卵/種 1=幼生 2=成長期 3=成長期(分岐後) 4=成獣(最終形態)
  name: string;
  emoji: string;
  flavor: string;
  requiredLevel: number; // このステージに到達するのに必要な幻獣レベル
}

/** 1つの分岐ルートが持つ、成長期第3段階→成獣最終形態の2形態 */
export interface BranchForms {
  stage3: CreatureStageDef;
  stage4: CreatureStageDef;
}

export interface CreatureSpecies {
  id: string;
  name: string;
  element: ElementType;
  description: string;
  /** このステージ(ダンジョン)をクリアすると孵化できるようになる */
  unlockStage: StageLevel;
  /** 卵/種→幼生→成長期の共通ルート(stage 0〜2) */
  stages: CreatureStageDef[];
  /** 成長期第3段階で分岐する4ルート。選んだ後は最終形態まで自動で進む */
  branches: Record<EvolutionBranch, BranchForms>;
}

export interface OwnedCreature {
  speciesId: string;
  level: number;
  exp: number;
  /** 選んだ進化ルート。未選択のうちはundefined(成長期のまま足踏みする) */
  branch?: EvolutionBranch;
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

// 和文英訳のお題
export interface CompositionPrompt {
  id: string;
  level: StageLevel;
  japanese: string; // 和文のお題
  modelAnswers: string[]; // 模範解答(表記ゆれを許容するため複数)
  keywords: string[]; // 採点で重視する語(小文字・語幹で比較)
  point: string; // 学習ポイント(文法・語彙の観点)
  hint?: string; // 任意のヒント
}

// 英作文の採点結果
export interface GradeResult {
  score: number; // 0〜100
  passed: boolean; // 合格ライン(60点)以上か
  feedback: string; // 日本語の添削コメント
  corrected: string; // 添削後の英文例(模範例)
  source: 'ai' | 'local'; // AI採点かローカル(デモ)採点か
}
