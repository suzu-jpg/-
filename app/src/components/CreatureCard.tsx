import { getSpecies, getCreatureStage, ELEMENT_THEME } from '../data/creatures';
import { expToNextLevel } from '../logic/leveling';
import type { ElementType } from '../types';

interface Props {
  speciesId: string;
  level: number;
  exp: number;
  compact?: boolean;
  bump?: number; // 変わるたびにポップアニメーションを再生するためのキー
}

// 属性ごとの立体オーブ配色(中心の光→外周→影)
const ORB: Record<ElementType, { light: string; mid: string; deep: string; glow: string }> = {
  leaf: { light: '#bbf7d0', mid: '#34d399', deep: '#047857', glow: 'rgba(16,185,129,0.55)' },
  flame: { light: '#fed7aa', mid: '#fb923c', deep: '#c2410c', glow: 'rgba(249,115,22,0.55)' },
  aqua: { light: '#bae6fd', mid: '#38bdf8', deep: '#1d4ed8', glow: 'rgba(59,130,246,0.55)' },
  spark: { light: '#fef08a', mid: '#facc15', deep: '#a16207', glow: 'rgba(234,179,8,0.55)' },
};

/** 立体感のある幻獣アバター(球体の台座＋光沢＋接地影＋浮遊) */
function CreatureOrb({
  element,
  emoji,
  size,
  bump,
}: {
  element: ElementType;
  emoji: string;
  size: number;
  bump?: number;
}) {
  const c = ORB[element];
  return (
    <div className="relative" style={{ width: size, height: size * 1.15 }}>
      {/* 接地影(ぼかした楕円) */}
      <div
        className="absolute left-1/2 -translate-x-1/2 rounded-[50%] blur-md"
        style={{
          bottom: size * 0.02,
          width: size * 0.62,
          height: size * 0.14,
          background: 'rgba(15,23,42,0.35)',
        }}
      />
      {/* 球体の台座(この中に絵文字を中央配置して確実に重ねる) */}
      <div
        key={bump}
        className="absolute left-1/2 animate-popin rounded-full"
        style={{
          top: size * 0.04,
          width: size * 0.92,
          height: size * 0.92,
          transform: 'translateX(-50%)',
          background: `radial-gradient(circle at 32% 26%, ${c.light} 0%, ${c.mid} 45%, ${c.deep} 100%)`,
          boxShadow: `0 12px 26px -6px ${c.glow}, inset 0 -10px 18px rgba(0,0,0,0.28), inset 0 8px 14px rgba(255,255,255,0.45)`,
        }}
      >
        {/* 上部の光沢ハイライト */}
        <div
          className="absolute rounded-[50%]"
          style={{
            top: '10%',
            left: '18%',
            width: '48%',
            height: '32%',
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.85), rgba(255,255,255,0))',
            filter: 'blur(1px)',
          }}
        />
        {/* 幻獣(絵文字)を球体中央で浮遊させ、影を足して立体的に */}
        <div className="absolute inset-0 flex items-center justify-center">
          <span
            className="animate-floaty select-none leading-none"
            style={{
              fontSize: size * 0.46,
              filter: `drop-shadow(0 6px 4px rgba(0,0,0,0.35)) drop-shadow(0 0 10px ${c.glow})`,
            }}
          >
            {emoji}
          </span>
        </div>
      </div>
    </div>
  );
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
        <div className="mx-auto flex justify-center">
          <CreatureOrb element={species.element} emoji={def.emoji} size={72} bump={bump} />
        </div>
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
      <div className="my-3 flex justify-center">
        <CreatureOrb element={species.element} emoji={def.emoji} size={160} bump={bump} />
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
