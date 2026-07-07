import type { Question, QuestionRecord } from '../types';

/** 出題対象を重み付けして、間違えた問題・未出題の問題を優先的に選ぶ */
export function selectQuestions(
  pool: Question[],
  count: number,
  history: Record<string, QuestionRecord>,
): Question[] {
  const now = Date.now();
  const candidates = pool.map((q) => {
    const rec = history[q.id];
    let weight = 1;
    if (!rec) {
      weight += 4; // 未出題の問題を優先的に混ぜる
    } else {
      if (rec.lastResult === 'wrong') weight += 5;
      weight += Math.min(rec.wrongCount, 5) * 1.5;
      const minutesSince = (now - rec.lastSeenAt) / 60000;
      if (minutesSince < 2) weight *= 0.15; // 直近数分に出た問題は出にくくする
    }
    return { q, weight: Math.max(weight, 0.05) };
  });

  const remaining = [...candidates];
  const result: Question[] = [];
  const pickCount = Math.min(count, remaining.length);

  for (let i = 0; i < pickCount; i++) {
    const totalWeight = remaining.reduce((sum, c) => sum + c.weight, 0);
    let r = Math.random() * totalWeight;
    let idx = 0;
    for (; idx < remaining.length - 1; idx++) {
      r -= remaining[idx].weight;
      if (r <= 0) break;
    }
    result.push(remaining[idx].q);
    remaining.splice(idx, 1);
  }

  return result;
}

export interface DisplayQuestion {
  id: string;
  category: Question['category'];
  prompt: string;
  choices: string[];
  correctIndex: number;
  explanation: string;
}

/** 選択肢の順番をシャッフルして表示用データを作る(データ上は常に選択肢0が正解のため) */
export function shuffleForDisplay(q: Question): DisplayQuestion {
  const indices = q.choices.map((_, i) => i);
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  const choices = indices.map((i) => q.choices[i]);
  const correctIndex = indices.indexOf(q.answerIndex);
  return { id: q.id, category: q.category, prompt: q.prompt, choices, correctIndex, explanation: q.explanation };
}
