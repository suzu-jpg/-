import { useState } from 'react';
import { getSpecies } from '../data/creatures';
import { useGameStore } from '../store/useGameStore';
import CreatureIllustration from './creatures/CreatureIllustration';
import type { EvolutionBranch } from '../types';

interface Props {
  speciesId: string;
  onClose: () => void;
}

const BRANCH_INFO: Record<EvolutionBranch, { group: 'かっこよさ' | '可愛さ'; sub: string; color: string }> = {
  valor: { group: 'かっこよさ', sub: '力強く、勇ましい姿へ', color: 'from-slate-700 to-slate-900' },
  grace: { group: 'かっこよさ', sub: '気高く、凛とした姿へ', color: 'from-indigo-600 to-blue-800' },
  bloom: { group: '可愛さ', sub: '愛らしく、癒やされる姿へ', color: 'from-pink-400 to-rose-400' },
  twinkle: { group: '可愛さ', sub: 'きらめく、幻想的な姿へ', color: 'from-amber-300 to-yellow-400' },
};

const BRANCH_ORDER: EvolutionBranch[] = ['valor', 'grace', 'bloom', 'twinkle'];

export default function EvolutionChoiceModal({ speciesId, onClose }: Props) {
  const species = getSpecies(speciesId);
  const chooseEvolutionBranch = useGameStore((s) => s.chooseEvolutionBranch);
  const [decided, setDecided] = useState<EvolutionBranch | null>(null);

  const handleChoose = (branch: EvolutionBranch) => {
    chooseEvolutionBranch(speciesId, branch);
    setDecided(branch);
  };

  if (decided) {
    const form = species.branches[decided].stage3;
    return (
      <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-900/70 px-4">
        <div className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-xl dark:border-slate-700 dark:bg-slate-800">
          <div className="text-5xl">🎉</div>
          <h2 className="mt-2 text-lg font-extrabold text-slate-800 dark:text-slate-100">進化した！</h2>
          <div className="my-4 flex justify-center">
            <CreatureIllustration element={species.element} stage={3} size={150} branch={decided} />
          </div>
          <div className="text-xl font-bold text-slate-800 dark:text-slate-100">{form.name}</div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{form.flavor}</p>
          <p className="mt-2 text-[11px] text-amber-500">この先レベルを上げると、さらに成獣の姿へ進化するよ</p>
          <button
            onClick={onClose}
            className="mt-4 w-full rounded-2xl bg-emerald-500 py-2.5 text-sm font-bold text-white transition-transform active:scale-95"
          >
            閉じる
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-900/70 px-4">
      <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-5 shadow-xl dark:border-slate-700 dark:bg-slate-800">
        <h2 className="text-center text-lg font-extrabold text-slate-800 dark:text-slate-100">
          {species.name}が進化する！
        </h2>
        <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
          4つの進化ルートから1つを選ぼう。一度選ぶと変更できません。
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2.5">
          {BRANCH_ORDER.map((branch) => {
            const form = species.branches[branch].stage3;
            const info = BRANCH_INFO[branch];
            return (
              <button
                key={branch}
                onClick={() => handleChoose(branch)}
                className="rounded-2xl border border-slate-200 p-2.5 text-center transition-transform active:scale-95 dark:border-slate-700"
              >
                <span
                  className={`inline-block rounded-full bg-gradient-to-r ${info.color} px-2 py-0.5 text-[9px] font-bold text-white`}
                >
                  {info.group}
                </span>
                <div className="mt-1 flex justify-center">
                  <CreatureIllustration element={species.element} stage={3} size={78} branch={branch} />
                </div>
                <div className="text-sm font-bold text-slate-800 dark:text-slate-100">{form.name}</div>
                <p className="text-[10px] leading-snug text-slate-500 dark:text-slate-400">{form.flavor}</p>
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
