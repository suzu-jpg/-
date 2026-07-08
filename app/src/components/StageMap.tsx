import { useGameStore } from '../store/useGameStore';
import { STAGES, BATTLE_QUESTION_COUNT } from '../data/questions';
import { BOSS_COMPOSITION_COUNT } from '../data/compositions';
import type { StageLevel, StagePhase } from '../types';

interface Props {
  onStart: (level: StageLevel, phase: StagePhase) => void;
}

export default function StageMap({ onStart }: Props) {
  const unlockedStages = useGameStore((s) => s.unlockedStages);
  const clearedBosses = useGameStore((s) => s.clearedBosses);

  return (
    <div className="space-y-4 pb-4">
      <header className="pt-2 text-center">
        <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-100">攻略マップ</h1>
        <p className="text-xs text-slate-400 dark:text-slate-500">ダンジョンを進んでボスを倒し、幻獣を仲間にしよう</p>
      </header>

      <div className="space-y-3">
        {STAGES.map((stage) => {
          const unlocked = unlockedStages.includes(stage.level);
          const cleared = clearedBosses.includes(stage.level);
          return (
            <div
              key={stage.level}
              className={`rounded-2xl border p-4 ${
                unlocked
                  ? 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800'
                  : 'border-slate-200 bg-slate-100 opacity-60 dark:border-slate-700 dark:bg-slate-800/50'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="text-3xl">{unlocked ? stage.emoji : '🔒'}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="font-bold text-slate-800 dark:text-slate-100">{stage.name}</h2>
                    {cleared && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">クリア済</span>}
                  </div>
                  <p className="text-[11px] text-slate-400 dark:text-slate-500">{stage.subtitle}</p>
                </div>
              </div>

              {unlocked ? (
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => onStart(stage.level, 'battle')}
                    className="flex-1 rounded-xl bg-slate-100 py-2 text-xs font-bold text-slate-700 transition-transform active:scale-95 dark:bg-slate-700 dark:text-slate-200"
                  >
                    通常特訓（{BATTLE_QUESTION_COUNT}問）
                  </button>
                  <button
                    onClick={() => onStart(stage.level, 'boss')}
                    className="flex-1 rounded-xl bg-rose-500 py-2 text-xs font-bold text-white shadow shadow-rose-500/30 transition-transform active:scale-95"
                  >
                    {stage.bossEmoji} ボス戦（和文英訳{BOSS_COMPOSITION_COUNT}問・AI採点）
                  </button>
                </div>
              ) : (
                <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">前のダンジョンのボスを倒すと解放されます</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
