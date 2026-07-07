import { useMemo, useState } from 'react';
import { useGameStore, type SessionResult } from '../store/useGameStore';
import { useSettings } from '../store/useSettings';
import { STAGES } from '../data/questions';
import {
  compositionsForLevel,
  BOSS_COMPOSITION_COUNT,
  BOSS_COMPOSITION_PASS_AVG,
} from '../data/compositions';
import { gradeComposition } from '../logic/aiGrader';
import type { CompositionPrompt, GradeResult, StageLevel } from '../types';
import ResultScreen from './ResultScreen';

interface Props {
  level: StageLevel;
  onExit: () => void;
}

function pickCompositions(level: StageLevel): CompositionPrompt[] {
  const pool = [...compositionsForLevel(level)];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, Math.min(BOSS_COMPOSITION_COUNT, pool.length));
}

export default function BossBattle({ level, onExit }: Props) {
  const awardCompositionReward = useGameStore((s) => s.awardCompositionReward);
  const resolveBoss = useGameStore((s) => s.resolveBoss);
  const hasApiKey = useSettings((s) => s.apiKey.trim().length > 0);

  const stage = STAGES.find((st) => st.level === level)!;
  const prompts = useMemo(() => pickCompositions(level), [level]);

  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [grading, setGrading] = useState(false);
  const [result, setResult] = useState<GradeResult | null>(null);
  const [scores, setScores] = useState<number[]>([]);
  const [sessionResult, setSessionResult] = useState<SessionResult | null>(null);

  if (sessionResult) {
    return <ResultScreen result={sessionResult} stage={stage} onExit={onExit} />;
  }

  const total = prompts.length;
  const prompt = prompts[index];

  // ボスHP：これまでの平均得点ぶんダメージが入る
  const cumulative = scores.reduce((a, b) => a + b, 0);
  const bossHp = Math.max(0, Math.round(100 - (cumulative / (total * 100)) * 100));

  const handleGrade = async () => {
    if (grading || answer.trim().length === 0) return;
    setGrading(true);
    try {
      const r = await gradeComposition(prompt, answer);
      awardCompositionReward(r.score);
      setResult(r);
      setScores((prev) => [...prev, r.score]);
    } finally {
      setGrading(false);
    }
  };

  const handleNext = () => {
    const isLast = index + 1 >= total;
    setResult(null);
    setAnswer('');
    if (isLast) {
      const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
      const passed = avg >= BOSS_COMPOSITION_PASS_AVG;
      const res = resolveBoss(level, passed);
      setSessionResult({ ...res, avgScore: avg });
    } else {
      setIndex((i) => i + 1);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 pb-10 pt-6 dark:bg-slate-900">
      <div className="mx-auto max-w-md">
        <div className="mb-4 flex items-center justify-between">
          <button onClick={onExit} className="text-xs text-slate-400 dark:text-slate-500">
            ← やめる
          </button>
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
            {stage.name} ・ ボス戦（和文英訳）
          </div>
          <div className="text-xs text-slate-400 dark:text-slate-500">
            {index + 1}/{total}
          </div>
        </div>

        {/* ボス表示とHP */}
        <div className="mb-4 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-center dark:border-rose-900 dark:bg-rose-950/30">
          <div className="text-5xl">{stage.bossEmoji}</div>
          <div className="mt-1 text-sm font-bold text-rose-700 dark:text-rose-300">{stage.bossName}</div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-rose-100 dark:bg-rose-900/40">
            <div className="h-full rounded-full bg-rose-500 transition-all duration-500" style={{ width: `${bossHp}%` }} />
          </div>
          <div className="mt-1 text-[11px] text-rose-400">
            良い英作文ほど大ダメージ！平均{BOSS_COMPOSITION_PASS_AVG}点以上で撃破
          </div>
        </div>

        {/* お題 */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <div className="mb-1 text-[11px] font-bold uppercase tracking-wide text-emerald-500">
            次の日本語を英語にしよう
          </div>
          <p className="text-base font-bold leading-relaxed text-slate-800 dark:text-slate-100">{prompt.japanese}</p>
          {prompt.hint && (
            <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">ヒント：{prompt.hint}</p>
          )}
        </div>

        {!result ? (
          <>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              disabled={grading}
              rows={3}
              placeholder="ここに英文を入力..."
              className="mt-4 w-full resize-none rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-800 outline-none focus:border-emerald-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
            <div className="mt-1 text-right text-[11px] text-slate-400 dark:text-slate-500">
              {hasApiKey ? '🤖 AI採点モード' : '🎮 デモ採点モード（設定でAPIキーを入れるとAI採点に）'}
            </div>
            <button
              onClick={handleGrade}
              disabled={grading || answer.trim().length === 0}
              className="mt-2 w-full rounded-2xl bg-rose-500 py-3 text-sm font-bold text-white shadow shadow-rose-500/30 transition-transform active:scale-95 disabled:bg-slate-300 disabled:text-slate-400 disabled:shadow-none"
            >
              {grading ? '採点中…' : 'この英文で攻撃！'}
            </button>
          </>
        ) : (
          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
            <div className="flex items-center justify-between">
              <p className={`text-sm font-bold ${result.passed ? 'text-emerald-600' : 'text-rose-500'}`}>
                {result.passed ? '⭕ 会心の一撃！' : '△ もう一息…'}
              </p>
              <span className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">{result.score}点</span>
            </div>
            <p className="mt-2 whitespace-pre-wrap text-xs leading-relaxed text-slate-600 dark:text-slate-300">{result.feedback}</p>
            <div className="mt-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-900/50">
              <div className="text-[11px] font-bold text-slate-400 dark:text-slate-500">模範例</div>
              <p className="text-sm text-slate-700 dark:text-slate-200">{result.corrected}</p>
            </div>
            <button
              onClick={handleNext}
              className="mt-3 w-full rounded-xl bg-emerald-500 py-2.5 text-sm font-bold text-white transition-transform active:scale-95"
            >
              {index + 1 < total ? '次のお題へ' : '結果を見る'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
