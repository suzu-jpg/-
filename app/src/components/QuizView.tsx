import { useState } from 'react';
import { useGameStore, type SessionResult } from '../store/useGameStore';
import { STAGES, BOSS_PASS_THRESHOLD } from '../data/questions';
import type { StageLevel, StagePhase } from '../types';
import ResultScreen from './ResultScreen';

interface Props {
  level: StageLevel;
  phase: StagePhase;
  onExit: () => void;
}

interface Feedback {
  correct: boolean;
  correctIndex: number;
  explanation: string;
}

const CATEGORY_LABEL: Record<string, string> = {
  vocab: '単語',
  grammar: '文法',
  phrase: '熟語・表現',
};

export default function QuizView({ level, phase, onExit }: Props) {
  const session = useGameStore((s) => s.session);
  const answerCurrent = useGameStore((s) => s.answerCurrent);
  const nextQuestion = useGameStore((s) => s.nextQuestion);
  const finishSession = useGameStore((s) => s.finishSession);

  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [result, setResult] = useState<SessionResult | null>(null);
  const [shake, setShake] = useState(false);

  const stage = STAGES.find((st) => st.level === level)!;

  if (result) {
    return <ResultScreen result={result} stage={stage} onExit={onExit} />;
  }

  if (!session) {
    onExit();
    return null;
  }

  const total = session.questions.length;
  const q = session.questions[session.index];

  const handleChoice = (idx: number) => {
    if (feedback) return;
    const res = answerCurrent(idx);
    setSelected(idx);
    setFeedback(res);
    if (!res.correct) {
      setShake(true);
      setTimeout(() => setShake(false), 300);
    }
  };

  const handleNext = () => {
    const isLast = session.index + 1 >= total;
    setSelected(null);
    setFeedback(null);
    if (isLast) {
      const r = finishSession();
      setResult(r);
    } else {
      nextQuestion();
    }
  };

  const bossHpPct = phase === 'boss' ? Math.max(0, 100 - Math.round((session.correctCount / total) * 100)) : 0;

  return (
    <div className="min-h-screen bg-slate-50 px-4 pb-8 pt-6 dark:bg-slate-900">
      <div className="mx-auto max-w-md">
        <div className="mb-4 flex items-center justify-between">
          <button onClick={onExit} className="text-xs text-slate-400 dark:text-slate-500">
            ← やめる
          </button>
          <div className="text-xs font-bold text-slate-500 dark:text-slate-400">
            {stage.name} ・ {phase === 'boss' ? 'ボス戦' : '通常特訓'}
          </div>
          <div className="text-xs text-slate-400 dark:text-slate-500">
            {session.index + 1}/{total}
          </div>
        </div>

        {phase === 'boss' && (
          <div
            className={`mb-4 rounded-2xl border border-rose-200 bg-rose-50 p-4 text-center dark:border-rose-900 dark:bg-rose-950/30 ${
              shake ? 'animate-shake' : ''
            }`}
          >
            <div className="text-5xl">{stage.bossEmoji}</div>
            <div className="mt-1 text-sm font-bold text-rose-700 dark:text-rose-300">{stage.bossName}</div>
            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-rose-100 dark:bg-rose-900/40">
              <div
                className="h-full rounded-full bg-rose-500 transition-all duration-500"
                style={{ width: `${bossHpPct}%` }}
              />
            </div>
            <div className="mt-1 text-[11px] text-rose-400">
              正解するほどHPが減る！ {BOSS_PASS_THRESHOLD}問以上正解でクリア
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-slate-800">
          <div className="mb-1 text-[11px] font-bold uppercase tracking-wide text-emerald-500">
            {CATEGORY_LABEL[q.category]}
          </div>
          <p className="text-base font-bold leading-relaxed text-slate-800 dark:text-slate-100">{q.prompt}</p>
        </div>

        <div className="mt-4 space-y-2">
          {q.choices.map((choice, idx) => {
            let style =
              'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200';
            if (feedback) {
              if (idx === feedback.correctIndex) {
                style = 'border-emerald-400 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300';
              } else if (idx === selected) {
                style = 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300';
              } else {
                style = 'border-slate-100 bg-slate-50 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-600';
              }
            }
            return (
              <button
                key={idx}
                onClick={() => handleChoice(idx)}
                disabled={!!feedback}
                className={`w-full rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors ${style}`}
              >
                {choice}
              </button>
            );
          })}
        </div>

        {feedback && (
          <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
            <p className={`text-sm font-bold ${feedback.correct ? 'text-emerald-600' : 'text-rose-500'}`}>
              {feedback.correct ? '⭕ せいかい！' : '❌ ざんねん...'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{feedback.explanation}</p>
            <button
              onClick={handleNext}
              className="mt-3 w-full rounded-xl bg-emerald-500 py-2.5 text-sm font-bold text-white transition-transform active:scale-95"
            >
              {session.index + 1 < total ? '次の問題へ' : '結果を見る'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
