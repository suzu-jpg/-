import { useGameStore } from '../store/useGameStore';
import { ACHIEVEMENT_DEFS } from '../data/achievements';

export default function Achievements() {
  const unlockedAchievements = useGameStore((s) => s.unlockedAchievements);

  return (
    <div className="space-y-4 pb-4">
      <header className="pt-2 text-center">
        <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-100">実績バッジ</h1>
        <p className="text-xs text-slate-400 dark:text-slate-500">
          {unlockedAchievements.length}/{ACHIEVEMENT_DEFS.length} 個獲得済み
        </p>
      </header>

      <div className="space-y-2">
        {ACHIEVEMENT_DEFS.map((a) => {
          const unlocked = unlockedAchievements.includes(a.id);
          return (
            <div
              key={a.id}
              className={`flex items-center gap-3 rounded-2xl border p-3 ${
                unlocked
                  ? 'border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-900/20'
                  : 'border-slate-200 bg-slate-100 opacity-60 dark:border-slate-700 dark:bg-slate-800/50'
              }`}
            >
              <div className="text-2xl">{unlocked ? a.icon : '🔒'}</div>
              <div>
                <div className="text-sm font-bold text-slate-700 dark:text-slate-200">{a.title}</div>
                <div className="text-[11px] text-slate-400 dark:text-slate-500">{a.description}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
