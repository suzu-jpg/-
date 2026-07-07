import type { SessionResult } from '../store/useGameStore';
import type { StageDef } from '../data/questions';
import { getSpecies } from '../data/creatures';
import { ACHIEVEMENT_DEFS } from '../data/achievements';
import { BOSS_COMPOSITION_PASS_AVG } from '../data/compositions';

interface Props {
  result: SessionResult;
  stage: StageDef;
  onExit: () => void;
}

export default function ResultScreen({ result, stage, onExit }: Props) {
  const isBoss = result.phase === 'boss';
  const won = isBoss ? !!result.bossPassed : true;

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 dark:bg-slate-900">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-lg dark:border-slate-700 dark:bg-slate-800">
        <div className="text-6xl">{won ? (isBoss ? '🎉' : '✅') : '💦'}</div>
        <h2 className="mt-2 text-xl font-extrabold text-slate-800 dark:text-slate-100">
          {isBoss ? (won ? `${stage.bossName}を倒した！` : 'ボスに敗れた…') : '特訓終了！'}
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {isBoss ? (
            <>
              英作文の平均スコア {result.avgScore ?? 0}点
              {!won && `（クリアには平均${BOSS_COMPOSITION_PASS_AVG}点以上が必要）`}
            </>
          ) : (
            <>{result.correctCount}/{result.total} 問正解</>
          )}
        </p>

        {result.stageUnlocked && (
          <div className="mt-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-3 dark:border-emerald-800 dark:bg-emerald-900/20">
            <p className="text-sm font-bold text-emerald-700 dark:text-emerald-300">🗺️ 新しいダンジョンが解放された！</p>
            {result.unlockedSpeciesId && (
              <p className="mt-1 text-xs text-emerald-600 dark:text-emerald-400">
                図鑑で「{getSpecies(result.unlockedSpeciesId).name}」が孵化できるようになったよ
              </p>
            )}
          </div>
        )}

        {result.newAchievements.length > 0 && (
          <div className="mt-4 space-y-2">
            {result.newAchievements.map((id) => {
              const a = ACHIEVEMENT_DEFS.find((d) => d.id === id);
              if (!a) return null;
              return (
                <div key={id} className="flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 p-3 text-left dark:border-amber-800 dark:bg-amber-900/20">
                  <span className="text-2xl">{a.icon}</span>
                  <div>
                    <div className="text-xs font-bold text-amber-700 dark:text-amber-300">実績解除：{a.title}</div>
                    <div className="text-[11px] text-amber-600 dark:text-amber-400">{a.description}</div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <button
          onClick={onExit}
          className="mt-6 w-full rounded-2xl bg-emerald-500 py-3 text-sm font-bold text-white shadow shadow-emerald-500/30 transition-transform active:scale-95"
        >
          マップにもどる
        </button>
      </div>
    </div>
  );
}
