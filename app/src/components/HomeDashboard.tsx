import { useState } from 'react';
import { useGameStore } from '../store/useGameStore';
import { expToNextLevel } from '../logic/leveling';
import CreatureCard from './CreatureCard';
import EvolutionChoiceModal from './EvolutionChoiceModal';
import DailyMissions from './DailyMissions';
import type { Tab } from '../types';

interface Props {
  onNavigate: (tab: Tab) => void;
  onOpenSettings: () => void;
}

export default function HomeDashboard({ onNavigate, onOpenSettings }: Props) {
  const playerLevel = useGameStore((s) => s.playerLevel);
  const playerExp = useGameStore((s) => s.playerExp);
  const coins = useGameStore((s) => s.coins);
  const streak = useGameStore((s) => s.streak);
  const bestStreak = useGameStore((s) => s.bestStreak);
  const loginStreak = useGameStore((s) => s.loginStreak);
  const activeSpeciesId = useGameStore((s) => s.activeSpeciesId);
  const activeCreature = useGameStore((s) => s.ownedCreatures[s.activeSpeciesId]);
  const [evolvingSpeciesId, setEvolvingSpeciesId] = useState<string | null>(null);

  const need = expToNextLevel(playerLevel);
  const pct = Math.min(100, Math.round((playerExp / need) * 100));

  return (
    <div className="space-y-4">
      <header className="relative pt-2 text-center">
        <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-100">えいご幻獣クエスト</h1>
        <p className="text-xs text-slate-400 dark:text-slate-500">今日も相棒と一緒に英語を攻略しよう</p>
        <button
          onClick={onOpenSettings}
          aria-label="設定"
          className="absolute right-0 top-1 text-xl"
        >
          ⚙️
        </button>
      </header>

      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-700 dark:bg-slate-800">
        <div>
          <div className="text-xs text-slate-400 dark:text-slate-500">プレイヤーレベル</div>
          <div className="text-xl font-extrabold text-slate-800 dark:text-slate-100">Lv.{playerLevel}</div>
        </div>
        <div className="flex-1 px-4">
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
            <div className="h-full rounded-full bg-sky-400 transition-all" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-1 text-right text-[11px] text-slate-400 dark:text-slate-500">{playerExp}/{need} EXP</div>
        </div>
        <div className="text-center">
          <div className="text-xs text-slate-400 dark:text-slate-500">所持コイン</div>
          <div className="text-lg font-bold text-amber-500">💰{coins}</div>
        </div>
      </div>

      {activeCreature && (
        <CreatureCard
          speciesId={activeSpeciesId}
          level={activeCreature.level}
          exp={activeCreature.exp}
          branch={activeCreature.branch}
          onEvolve={() => setEvolvingSpeciesId(activeSpeciesId)}
        />
      )}

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-3 text-center dark:border-slate-700 dark:bg-slate-800">
          <div className="text-xs text-slate-400 dark:text-slate-500">現在の連続正解</div>
          <div className="text-2xl font-extrabold text-orange-500">🔥{streak}</div>
          <div className="text-[11px] text-slate-400 dark:text-slate-500">自己ベスト {bestStreak}</div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-3 text-center dark:border-slate-700 dark:bg-slate-800">
          <div className="text-xs text-slate-400 dark:text-slate-500">連続ログイン</div>
          <div className="text-2xl font-extrabold text-indigo-500">📅{loginStreak}日</div>
          <div className="text-[11px] text-slate-400 dark:text-slate-500">毎日ログインでボーナス</div>
        </div>
      </div>

      <button
        onClick={() => onNavigate('map')}
        className="w-full rounded-2xl bg-emerald-500 py-3.5 text-center text-base font-bold text-white shadow-md shadow-emerald-500/30 transition-transform active:scale-95"
      >
        攻略マップへ進む ▶
      </button>

      <DailyMissions />

      {evolvingSpeciesId && (
        <EvolutionChoiceModal speciesId={evolvingSpeciesId} onClose={() => setEvolvingSpeciesId(null)} />
      )}
    </div>
  );
}
