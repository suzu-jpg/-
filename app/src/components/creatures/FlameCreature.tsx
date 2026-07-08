import {
  CreatureDefs,
  CreatureBody,
  CreatureLegs,
  CreatureEyes,
  CreatureBlush,
  CreatureNose,
  CreatureAura,
  CuteBow,
  BRANCH_STYLE,
  type Palette,
} from './shared';
import type { EvolutionBranch } from '../../types';

const PALETTE: Palette = {
  light: '#ffedd5',
  mid: '#fb923c',
  dark: '#c2410c',
  belly: '#fff7ed',
  accent: '#f97316',
  glow: '#fde68a',
};

const ID = 'flame';

/** stage0: ひのたま(炎) */
function EmberForm() {
  return (
    <g>
      <path
        d="M 100 200 Q 50 168 58 122 Q 64 84 96 40 Q 92 84 118 92 Q 148 104 140 140 Q 152 168 100 200 Z"
        fill={`url(#${ID}-body)`}
      />
      <path
        d="M 100 190 Q 68 168 74 134 Q 78 108 98 78 Q 96 106 114 112 Q 132 120 126 144 Q 134 164 100 190 Z"
        fill={PALETTE.accent}
        opacity="0.85"
      />
      <path d="M 100 172 Q 84 158 88 138 Q 96 148 100 158 Q 104 148 112 138 Q 116 158 100 172 Z" fill="#fef9c3" opacity="0.9" />
    </g>
  );
}

/** 頭部の炎トサカ・角: stage3以降は4ルート分岐 */
function HeadCrest({ stage, branch, big }: { stage: number; branch: EvolutionBranch; big: boolean }) {
  if (stage >= 3 && branch === 'bloom') {
    return (
      <g>
        <circle cx="82" cy="46" r={big ? 18 : 16} fill="#fed7aa" />
        <circle cx="82" cy="46" r={big ? 10 : 9} fill={PALETTE.accent} opacity="0.85" />
        <circle cx="118" cy="46" r={big ? 18 : 16} fill="#fed7aa" />
        <circle cx="118" cy="46" r={big ? 10 : 9} fill={PALETTE.accent} opacity="0.85" />
        <path d="M 92 44 Q 100 24 108 44 Q 100 38 92 44 Z" fill={PALETTE.mid} />
      </g>
    );
  }
  if (stage >= 3 && branch === 'twinkle') {
    return (
      <g>
        <circle cx="88" cy="42" r={big ? 8 : 6.5} fill="#fef08a" />
        <circle cx="112" cy="42" r={big ? 8 : 6.5} fill="#fef08a" />
        <path d="M 96 42 Q 100 24 104 42 Q 100 38 96 42 Z" fill={PALETTE.mid} />
      </g>
    );
  }
  if (stage >= 3 && branch === 'grace') {
    return (
      <g>
        <path d="M 84 54 Q 74 24 90 6 Q 96 24 90 52 Z" fill="#fed7aa" />
        <path d="M 116 54 Q 126 24 110 6 Q 104 24 110 52 Z" fill="#fed7aa" />
        <path d="M 98 50 Q 96 20 100 4 Q 104 20 102 50 Z" fill={PALETTE.accent} />
      </g>
    );
  }
  // valor(既定): 鋭い角
  return (
    <g>
      <path d="M 84 56 Q 76 30 88 12 Q 96 30 90 54 Z" fill={PALETTE.accent} />
      <path d="M 100 52 Q 96 22 108 4 Q 116 26 104 52 Z" fill={PALETTE.dark} />
      <path d="M 114 56 Q 112 32 124 18 Q 130 36 120 56 Z" fill={PALETTE.accent} />
      {stage >= 2 && (
        <>
          <path d="M 66 66 Q 56 48 64 32 Q 74 46 72 66 Z" fill={PALETTE.dark} />
          <path d="M 134 66 Q 144 48 136 32 Q 126 46 128 66 Z" fill={PALETTE.dark} />
        </>
      )}
    </g>
  );
}

/** 翼(valor/grace=大きく力強い、bloom/twinkle=小さく可憐) */
function Wings({ branch, big }: { branch: EvolutionBranch; big: boolean }) {
  if (branch === 'bloom' || branch === 'twinkle') {
    const color = branch === 'twinkle' ? '#fef08a' : '#fed7aa';
    const r = big ? 20 : 16;
    return (
      <g opacity="0.85">
        <ellipse cx="66" cy="128" rx={r} ry={r * 1.5} fill={color} opacity="0.7" transform="rotate(-20 66 128)" />
        <ellipse cx="134" cy="128" rx={r} ry={r * 1.5} fill={color} opacity="0.7" transform="rotate(20 134 128)" />
      </g>
    );
  }
  const wingColor = branch === 'grace' ? '#fdba74' : PALETTE.dark;
  return (
    <g opacity="0.95">
      <path
        d="M 52 150 Q 8 130 2 92 Q 24 100 40 88 Q 30 74 40 56 Q 62 70 66 98 Q 70 126 52 150 Z"
        fill={wingColor}
        opacity="0.9"
      />
      <path
        d="M 148 150 Q 192 130 198 92 Q 176 100 160 88 Q 170 74 160 56 Q 138 70 134 98 Q 130 126 148 150 Z"
        fill={wingColor}
        opacity="0.9"
      />
      <path d="M 52 148 Q 26 132 22 104" stroke={PALETTE.accent} strokeWidth="2.5" fill="none" opacity="0.6" />
      <path d="M 148 148 Q 174 132 178 104" stroke={PALETTE.accent} strokeWidth="2.5" fill="none" opacity="0.6" />
      {big && <path d="M 100 154 Q 100 174 100 190" stroke={PALETTE.accent} strokeWidth="0" fill="none" />}
    </g>
  );
}

/** しっぽ: 燃える炎の尾 */
function Tail({ stage, branch, big }: { stage: number; branch: EvolutionBranch; big: boolean }) {
  return (
    <g>
      <path
        d="M 146 172 Q 182 168 186 130 Q 188 106 168 108 Q 176 132 158 152 Q 166 164 146 172 Z"
        fill={`url(#${ID}-body)`}
      />
      <path d="M 172 118 Q 190 108 192 86 Q 176 88 168 104 Q 168 112 172 118 Z" fill={PALETTE.accent} />
      {stage >= 2 && <path d="M 184 96 Q 198 84 194 64 Q 180 70 176 88 Z" fill="#fef9c3" opacity="0.9" />}
      {stage >= 3 && (branch === 'valor' || branch === 'grace') && (
        <path d={`M 190 76 Q ${big ? 204 : 200} ${big ? 58 : 62} 194 44 Q 182 52 180 70 Z`} fill={PALETTE.mid} opacity="0.9" />
      )}
      {stage >= 3 && (branch === 'bloom' || branch === 'twinkle') && (
        <circle cx="188" cy="70" r={big ? 8 : 6} fill="#fef08a" opacity="0.9" />
      )}
    </g>
  );
}

export default function FlameCreature({
  stage,
  size,
  branch = 'valor',
}: {
  stage: number;
  size: number;
  branch?: EvolutionBranch;
}) {
  const big = stage >= 4;
  const style = BRANCH_STYLE[branch];
  return (
    <svg viewBox="0 0 200 220" width={size} height={size * 1.1}>
      <CreatureDefs id={ID} palette={PALETTE} />
      {stage === 0 ? (
        <EmberForm />
      ) : (
        <>
          {stage >= 3 && <CreatureAura id={ID} palette={PALETTE} variant={style.auraVariant} />}
          {stage >= 3 && <Wings branch={branch} big={big} />}
          <Tail stage={stage} branch={branch} big={big} />
          <CreatureBody id={ID} />
          <CreatureLegs id={ID} />
          <HeadCrest stage={stage} branch={branch} big={big} />
          {stage >= 3 && style.showBow && <CuteBow x={128} y={64} color={style.bowColor} />}
          <CreatureBlush palette={PALETTE} />
          <CreatureEyes id={ID} scale={stage >= 3 ? style.eyeScale : 1} />
          <CreatureNose palette={PALETTE} />
        </>
      )}
    </svg>
  );
}
