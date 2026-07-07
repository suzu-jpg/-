import { useGameStore } from '../store/useGameStore';
import { DAILY_MISSION_DEFS } from '../data/dailyMissions';

export default function DailyMissions() {
  const dailyProgress = useGameStore((s) => s.dailyProgress);
  const claimDailyMission = useGameStore((s) => s.claimDailyMission);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800">
      <h3 className="mb-3 flex items-center gap-1 text-sm font-bold text-slate-700 dark:text-slate-200">
        📅 デイリーミッション
      </h3>
      <div className="space-y-3">
        {DAILY_MISSION_DEFS.map((m) => {
          const prog = dailyProgress[m.id] ?? { progress: 0, claimed: false };
          const done = prog.progress >= m.target;
          const pct = Math.min(100, Math.round((prog.progress / m.target) * 100));
          return (
            <div key={m.id}>
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-600 dark:text-slate-300">{m.title}</span>
                <span className="text-slate-400 dark:text-slate-500">
                  {Math.min(prog.progress, m.target)}/{m.target}
                </span>
              </div>
              <p className="mb-1 text-[11px] text-slate-400 dark:text-slate-500">{m.description}</p>
              <div className="flex items-center gap-2">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
                  <div
                    className={`h-full rounded-full transition-all ${done ? 'bg-amber-400' : 'bg-emerald-400'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <button
                  disabled={!done || prog.claimed}
                  onClick={() => claimDailyMission(m.id)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition-colors ${
                    prog.claimed
                      ? 'bg-slate-100 text-slate-400 dark:bg-slate-700 dark:text-slate-500'
                      : done
                        ? 'bg-amber-400 text-white hover:bg-amber-500'
                        : 'bg-slate-100 text-slate-300 dark:bg-slate-700 dark:text-slate-600'
                  }`}
                >
                  {prog.claimed ? '受取済' : `+${m.reward.coins}💰`}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
