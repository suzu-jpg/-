import { getSpecies, getCreatureStage, ELEMENT_THEME } from '../data/creatures';
import { expToNextLevel } from '../logic/leveling';

interface Props {
  speciesId: string;
  level: number;
  exp: number;
  compact?: boolean;
  bump?: number; // 変わるたびにポップアニメーションを再生するためのキー
}

export default function CreatureCard({ speciesId, level, exp, compact, bump }: Props) {
  const species = getSpecies(speciesId);
  const { def, index } = getCreatureStage(speciesId, level);
  const theme = ELEMENT_THEME[species.element];
  const need = expToNextLevel(level);
  const pct = Math.min(100, Math.round((exp / need) * 100));

  if (compact) {
    return (
      <div className={`rounded-2xl border border-slate-200 p-3 text-center ${theme.bg} dark:border-slate-700 dark:bg-slate-800`}>
        <div className="text-4xl">{def.emoji}</div>
        <div className={`mt-1 text-sm font-bold ${theme.text} dark:text-slate-100`}>{def.name}</div>
        <div className="text-xs text-slate-500 dark:text-slate-400">Lv.{level} ・ 進化{index}/3</div>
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
      <div key={bump} className="my-3 animate-popin text-center text-7xl">
        <span className="inline-block animate-floaty">{def.emoji}</span>
      </div>
      <div className={`text-center text-lg font-bold ${theme.text} dark:text-slate-100`}>{def.name}</div>
      <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">{def.flavor}</p>
      <div className="mt-3">
        <div className="flex justify-between text-xs text-slate-500 dark:text-slate-400">
          <span>Lv.{level}</span>
          <span>{exp}/{need} EXP</span>
        </div>
        <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-white/60 dark:bg-slate-900/40">
          <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>
    </div>
  );
}
