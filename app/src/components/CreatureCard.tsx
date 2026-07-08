import { getSpecies, getCreatureStage, ELEMENT_THEME } from '../data/creatures';
import { expToNextLevel } from '../logic/leveling';
import CreatureIllustration from './creatures/CreatureIllustration';
import type { EvolutionBranch } from '../types';

interface Props {
  speciesId: string;
  level: number;
  exp: number;
  branch?: EvolutionBranch;
  compact?: boolean;
  bump?: number; // 変わるたびにポップアニメーションを再生するためのキー
  /** 進化ルート選択(4分岐)に到達していて未選択のとき、選択を促すボタンを表示する */
  onEvolve?: () => void;
}

/** 幻獣イラストの土台(接地影＋浮遊アニメーション) */
function CreatureStage({
  element,
  stage,
  size,
  branch,
  bump,
}: {
  element: 'leaf' | 'flame' | 'aqua' | 'spark';
  stage: number;
  size: number;
  branch?: EvolutionBranch;
  bump?: number;
}) {
  return (
    <div className="relative" style={{ width: size, height: size * 1.2 }}>
      {/* 接地影 */}
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-[50%] bg-slate-900/25 blur-md"
        style={{ bottom: 0, width: size * 0.56, height: size * 0.12 }}
      />
      <div key={bump} className="absolute inset-x-0 top-0 flex animate-popin animate-floaty justify-center">
        <CreatureIllustration element={element} stage={stage} size={size} branch={branch} />
      </div>
    </div>
  );
}

export default function CreatureCard({ speciesId, level, exp, branch, compact, bump, onEvolve }: Props) {
  const species = getSpecies(speciesId);
  const { def, index, canEvolve } = getCreatureStage(speciesId, level, branch);
  const theme = ELEMENT_THEME[species.element];
  const need = expToNextLevel(level);
  const pct = Math.min(100, Math.round((exp / need) * 100));

  if (compact) {
    return (
      <div className={`rounded-2xl border border-slate-200 p-3 text-center ${theme.bg} dark:border-slate-700 dark:bg-slate-800`}>
        <div className="mx-auto flex justify-center">
          <CreatureStage element={species.element} stage={index} size={76} branch={branch} bump={bump} />
        </div>
        <div className={`mt-1 text-sm font-bold ${theme.text} dark:text-slate-100`}>{def.name}</div>
        <div className="text-xs text-slate-500 dark:text-slate-400">Lv.{level} ・ 進化{index}/4</div>
        {canEvolve && onEvolve && (
          <button
            onClick={onEvolve}
            className="mt-1.5 w-full animate-pulse rounded-full bg-amber-400 py-1 text-[11px] font-bold text-white"
          >
            ✨ 進化できる！
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`rounded-3xl border border-slate-200 p-5 shadow-sm ${theme.bg} dark:border-slate-700 dark:bg-slate-800`}>
      <div className="flex items-center justify-between">
        <span className={`rounded-full bg-white/70 px-2 py-0.5 text-xs font-semibold ${theme.text} dark:bg-slate-900/40 dark:text-slate-100`}>
          {theme.label}属性
        </span>
        <span className="text-xs text-slate-500 dark:text-slate-400">{species.name}</span>
      </div>
      <div className="my-3 flex justify-center">
        <CreatureStage element={species.element} stage={index} size={170} branch={branch} bump={bump} />
      </div>
      <div className={`text-center text-lg font-bold ${theme.text} dark:text-slate-100`}>{def.name}</div>
      <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">{def.flavor}</p>

      {canEvolve && onEvolve ? (
        <button
          onClick={onEvolve}
          className="mt-3 w-full animate-pulse rounded-2xl bg-amber-400 py-2.5 text-sm font-bold text-white shadow shadow-amber-400/40 transition-transform active:scale-95"
        >
          ✨ 進化できる！4つの姿から選ぶ
        </button>
      ) : (
        <div className="mt-3">
          <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>Lv.{level}</span>
            <span>{exp}/{need} EXP</span>
          </div>
          <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-white/60 dark:bg-slate-900/40">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all" style={{ width: `${pct}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}
