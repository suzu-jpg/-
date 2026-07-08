import { useState } from 'react';
import { useGameStore } from '../store/useGameStore';
import { CREATURE_SPECIES, ELEMENT_THEME } from '../data/creatures';
import CreatureCard from './CreatureCard';
import EvolutionChoiceModal from './EvolutionChoiceModal';

const HATCH_COST = 50;

export default function Zukan() {
  const ownedCreatures = useGameStore((s) => s.ownedCreatures);
  const unlockedStages = useGameStore((s) => s.unlockedStages);
  const activeSpeciesId = useGameStore((s) => s.activeSpeciesId);
  const coins = useGameStore((s) => s.coins);
  const hatchCreature = useGameStore((s) => s.hatchCreature);
  const setActiveCreature = useGameStore((s) => s.setActiveCreature);
  const [evolvingSpeciesId, setEvolvingSpeciesId] = useState<string | null>(null);

  return (
    <div className="space-y-4 pb-4">
      <header className="pt-2 text-center">
        <h1 className="text-lg font-extrabold text-slate-800 dark:text-slate-100">幻獣図鑑</h1>
        <p className="text-xs text-slate-400 dark:text-slate-500">ダンジョンを攻略すると新しい幻獣が孵化できるようになるよ</p>
      </header>

      <div className="grid grid-cols-2 gap-3">
        {CREATURE_SPECIES.map((species) => {
          const owned = ownedCreatures[species.id];
          const locked = !owned && !unlockedStages.includes(species.unlockStage);
          const theme = ELEMENT_THEME[species.element];
          const isActive = activeSpeciesId === species.id;

          if (owned) {
            return (
              <div key={species.id} className="space-y-1.5">
                <CreatureCard
                  speciesId={species.id}
                  level={owned.level}
                  exp={owned.exp}
                  branch={owned.branch}
                  compact
                  onEvolve={() => setEvolvingSpeciesId(species.id)}
                />
                <button
                  onClick={() => setActiveCreature(species.id)}
                  disabled={isActive}
                  className={`w-full rounded-full py-1.5 text-[11px] font-bold ${
                    isActive
                      ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-200'
                  }`}
                >
                  {isActive ? '育成中 ✓' : 'この子を育てる'}
                </button>
              </div>
            );
          }

          return (
            <div
              key={species.id}
              className={`flex flex-col items-center justify-center rounded-2xl border border-dashed p-3 text-center ${
                locked ? 'border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-slate-800/50' : `border-slate-300 ${theme.bg} dark:border-slate-600`
              }`}
            >
              <div className="text-4xl">{locked ? '❓' : '🥚'}</div>
              <div className="mt-1 text-xs font-bold text-slate-500 dark:text-slate-400">
                {locked ? '未発見' : species.name}
              </div>
              {!locked && (
                <button
                  onClick={() => hatchCreature(species.id)}
                  disabled={coins < HATCH_COST}
                  className="mt-2 rounded-full bg-amber-400 px-3 py-1 text-[11px] font-bold text-white disabled:bg-slate-300 disabled:text-slate-400"
                >
                  孵化する（💰{HATCH_COST}）
                </button>
              )}
            </div>
          );
        })}
      </div>

      {evolvingSpeciesId && (
        <EvolutionChoiceModal speciesId={evolvingSpeciesId} onClose={() => setEvolvingSpeciesId(null)} />
      )}
    </div>
  );
}
