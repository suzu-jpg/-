import { useState } from 'react';
import { getSpecies } from '../data/creatures';
import { useGameStore } from '../store/useGameStore';
import CreatureIllustration from './creatures/CreatureIllustration';
import type { EvolutionBranch } from '../types';

interface Props {
  speciesId: string;
  onClose: () => void;
}

const BRANCH_INFO: Record<EvolutionBranch, { label: string; sub: string; color: string }> = {
  cool: { label: 'かっこよさ重視', sub: '力強く、頼れる姿へ', color: 'from-slate-700 to-slate-900' },
  cute: { label: '可愛さ重視', sub: '愛らしく、癒やされる姿へ', color: 'from-pink-400 to-rose-400' },
};

export default function EvolutionChoiceModal({ speciesId, onClose }: Props) {
  const species = getSpecies(speciesId);
  const chooseEvolutionBranch = useGameStore((s) => s.chooseEvolutionBranch);
  const [decided, setDecided] = useState<EvolutionBranch | null>(null);

  const handleChoose = (branch: EvolutionBranch) => {
    chooseEvolutionBranch(speciesId, branch);
    setDecided(branch);
  };

  if (decided) {
    const form = species.finalForms[decided];
    return (
      <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-900/70 px-4">
        <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-xl dark:border-slate-700 dark:bg-slate-800">
          <div className="text-5xl">🎉</div>
          <h2 className="mt-2 text-lg font-extrabold text-slate-800 dark:text-slate-100">最終進化した！</h2>
          <div className="my-4 flex justify-center">
            <CreatureIllustration element={species.element} stage={3} size={150} branch={decided} />
          </div>
          <div className="text-xl font-bold text-slate-800 dark:text-slate-100">{form.name}</div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{form.flavor}</p>
          <button
            onClick={onClose}
            className="mt-5 w-full rounded-2xl bg-emerald-500 py-2.5 text-sm font-bold text-white transition-transform active:scale-95"
          >
            閉じる
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-900/70 px-4">
      <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-700 dark:bg-slate-800">
        <h2 className="text-center text-lg font-extrabold text-slate-800 dark:text-slate-100">
          {species.name}が最終進化する！
        </h2>
        <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
          進化先は一度選ぶと変更できません。じっくり選ぼう。
        </p>

        <div className="mt-4 space-y-3">
          {(['cool', 'cute'] as const).map((branch) => {
            const form = species.finalForms[branch];
            const info = BRANCH_INFO[branch];
            return (
              <button
                key={branch}
                onClick={() => handleChoose(branch)}
                className="w-full rounded-2xl border border-slate-200 p-3 text-left transition-transform active:scale-95 dark:border-slate-700"
              >
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0">
                    <CreatureIllustration element={species.element} stage={3} size={72} branch={branch} />
                  </div>
                  <div className="flex-1">
                    <span
                      className={`inline-block rounded-full bg-gradient-to-r ${info.color} px-2 py-0.5 text-[10px] font-bold text-white`}
                    >
                      {info.label}
                    </span>
                    <div className="mt-1 text-sm font-bold text-slate-800 dark:text-slate-100">{form.name}</div>
                    <p className="text-[11px] leading-snug text-slate-500 dark:text-slate-400">{form.flavor}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <button
          onClick={onClose}
          className="mt-4 w-full rounded-2xl bg-slate-100 py-2 text-xs font-bold text-slate-500 dark:bg-slate-700 dark:text-slate-300"
        >
          あとで決める
        </button>
      </div>
    </div>
  );
}
