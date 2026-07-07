import type { Question, StageLevel } from '../types';
import { LEVEL1_QUESTIONS } from './questions.level1';
import { LEVEL2_QUESTIONS } from './questions.level2';
import { LEVEL3_QUESTIONS } from './questions.level3';
import { LEVEL4_QUESTIONS } from './questions.level4';

export const ALL_QUESTIONS: Question[] = [
  ...LEVEL1_QUESTIONS,
  ...LEVEL2_QUESTIONS,
  ...LEVEL3_QUESTIONS,
  ...LEVEL4_QUESTIONS,
];

export const QUESTIONS_BY_LEVEL: Record<StageLevel, Question[]> = {
  1: LEVEL1_QUESTIONS,
  2: LEVEL2_QUESTIONS,
  3: LEVEL3_QUESTIONS,
  4: LEVEL4_QUESTIONS,
};

export interface StageDef {
  level: StageLevel;
  name: string;
  subtitle: string;
  emoji: string;
  speciesId: string;
  bossName: string;
  bossEmoji: string;
}

export const STAGES: StageDef[] = [
  { level: 1, name: '森のダンジョン', subtitle: '中1レベル：be動詞・一般動詞・基礎単語', emoji: '🌲', speciesId: 'leaf', bossName: '森の番人', bossEmoji: '🐗' },
  { level: 2, name: '溶岩洞窟', subtitle: '中2レベル：過去形・未来形・比較', emoji: '🌋', speciesId: 'flame', bossName: '溶岩の主', bossEmoji: '🦂' },
  { level: 3, name: '嵐の塔', subtitle: '中3レベル：受動態・現在完了・関係代名詞', emoji: '🗼', speciesId: 'aqua', bossName: '嵐を呼ぶ影', bossEmoji: '🦇' },
  { level: 4, name: '天空の城', subtitle: '高校基礎レベル：仮定法・関係副詞・重要熟語', emoji: '🏰', speciesId: 'spark', bossName: '天空の支配者', bossEmoji: '👹' },
];

export const BOSS_QUESTION_COUNT = 10;
export const BOSS_PASS_THRESHOLD = 7; // 10問中7問以上正解でクリア
export const BATTLE_QUESTION_COUNT = 5; // 通常特訓1回あたりの問題数
