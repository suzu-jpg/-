import type { Question, StageLevel } from '../types';
import { LEVEL1_QUESTIONS } from './questions.level1';
import { LEVEL2_QUESTIONS } from './questions.level2';
import { LEVEL3_QUESTIONS } from './questions.level3';
import { LEVEL4_QUESTIONS } from './questions.level4';
import { TOEIC_LEVEL3, TOEIC_LEVEL4 } from './questions.toeic';
import {
  GRAMMAR_LEVEL1,
  GRAMMAR_LEVEL2,
  GRAMMAR_LEVEL3,
  GRAMMAR_LEVEL4,
} from './questions.grammar';

const POOL_LEVEL1: Question[] = [...LEVEL1_QUESTIONS, ...GRAMMAR_LEVEL1];
const POOL_LEVEL2: Question[] = [...LEVEL2_QUESTIONS, ...GRAMMAR_LEVEL2];
const POOL_LEVEL3: Question[] = [...LEVEL3_QUESTIONS, ...TOEIC_LEVEL3, ...GRAMMAR_LEVEL3];
const POOL_LEVEL4: Question[] = [...LEVEL4_QUESTIONS, ...TOEIC_LEVEL4, ...GRAMMAR_LEVEL4];

export const ALL_QUESTIONS: Question[] = [
  ...POOL_LEVEL1,
  ...POOL_LEVEL2,
  ...POOL_LEVEL3,
  ...POOL_LEVEL4,
];

export const QUESTIONS_BY_LEVEL: Record<StageLevel, Question[]> = {
  1: POOL_LEVEL1,
  2: POOL_LEVEL2,
  3: POOL_LEVEL3,
  4: POOL_LEVEL4,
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
