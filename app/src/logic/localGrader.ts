import type { CompositionPrompt, GradeResult } from '../types';
import { COMPOSITION_PASS_SCORE } from '../data/compositions';

// APIキー不要の「デモ採点」。キーワード網羅率と模範解答との一致度から
// おおまかなスコアと日本語フィードバックを生成する。

function normalize(text: string): string {
  return text
    .toLowerCase()
    .replace(/[.,!?;:"'’‐-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenize(text: string): string[] {
  return normalize(text).split(' ').filter(Boolean);
}

/** 2文のトークン一致率(0〜1)。語順は問わない簡易類似度 */
function overlapRatio(a: string, b: string): number {
  const at = tokenize(a);
  const bt = new Set(tokenize(b));
  if (at.length === 0) return 0;
  const hit = at.filter((t) => bt.has(t)).length;
  // 双方向で見て短い方に寄りすぎないよう平均化
  const forward = hit / at.length;
  const backward = hit / Math.max(tokenize(b).length, 1);
  return (forward + backward) / 2;
}

export function gradeLocally(prompt: CompositionPrompt, answer: string): GradeResult {
  const normAnswer = normalize(answer);
  const corrected = prompt.modelAnswers[0];

  if (normAnswer.length === 0) {
    return {
      score: 0,
      passed: false,
      feedback: '解答が入力されていません。お題の日本語を英語にしてみましょう。',
      corrected,
      source: 'local',
    };
  }

  // 1) キーワード網羅(重視語がどれだけ含まれているか)
  const kwTotal = prompt.keywords.length || 1;
  const kwHit = prompt.keywords.filter((kw) => normAnswer.includes(normalize(kw))).length;
  const kwScore = (kwHit / kwTotal) * 60; // 最大60点

  // 2) 模範解答との一致度(最も近い模範解答を採用)
  const bestOverlap = Math.max(...prompt.modelAnswers.map((m) => overlapRatio(answer, m)));
  const overlapScore = bestOverlap * 40; // 最大40点

  let score = Math.round(kwScore + overlapScore);
  score = Math.max(0, Math.min(100, score));

  const missing = prompt.keywords.filter((kw) => !normAnswer.includes(normalize(kw)));
  const passed = score >= COMPOSITION_PASS_SCORE;

  let feedback = '';
  if (score >= 85) {
    feedback = 'とても良い英作文です！模範解答にかなり近い表現ができています。';
  } else if (passed) {
    feedback = '合格ラインです。意味は伝わっています。細かい語法を模範解答と見比べてみましょう。';
  } else if (score >= 35) {
    feedback = 'あと少し。必要な要素が一部足りていないようです。';
  } else {
    feedback = 'お題の要素をもう一度確認しましょう。模範解答を参考にしてください。';
  }

  if (missing.length > 0) {
    feedback += ` 特に「${missing.join(' / ')}」あたりの表現を入れられると良いです。`;
  }
  feedback += `（ポイント：${prompt.point}）`;

  return { score, passed, feedback, corrected, source: 'local' };
}
