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
  light: '#e0f2fe',
  mid: '#38bdf8',
  dark: '#1d4ed8',
  belly: '#f0f9ff',
  accent: '#0ea5e9',
  glow: '#93c5fd',
};

const ID = 'aqua';

/** stage0: しずく(水滴) */
function DropletForm() {
  return (
    <g>
      <path
        d="M 100 200 Q 52 172 58 130 Q 62 92 100 32 Q 138 92 142 130 Q 148 172 100 200 Z"
        fill={`url(#${ID}-body)`}
      />
      <path
        d="M 100 190 Q 70 168 74 138 Q 78 110 100 68 Q 122 110 126 138 Q 130 168 100 190 Z"
        fill={PALETTE.accent}
        opacity="0.75"
      />
      <ellipse cx="84" cy="110" rx="10" ry="16" fill="#ffffff" opacity="0.55" />
    </g>
  );
}

/** ヒレ耳(魚/イルカ風) */
function FinEars({ stage }: { stage: number }) {
  return (
    <g>
      <path d="M 68 64 Q 48 44 56 18 Q 78 26 82 52 Q 80 60 68 64 Z" fill={`url(#${ID}-body)`} />
      <path d="M 132 64 Q 152 44 144 18 Q 122 26 118 52 Q 120 60 132 64 Z" fill={`url(#${ID}-body)`} />
      {stage >= 2 && (
        <>
          <path d="M 66 60 Q 54 46 58 28 Q 72 34 74 52 Z" fill={PALETTE.accent} opacity="0.6" />
          <path d="M 134 60 Q 146 46 142 28 Q 128 34 126 52 Z" fill={PALETTE.accent} opacity="0.6" />
        </>
      )}
    </g>
  );
}

/** 背びれ(額の上)。bloom/twinkleは小さなリボンに置き換える */
function DorsalFin({ stage, branch, big }: { stage: number; branch: EvolutionBranch; big: boolean }) {
  if (stage >= 3 && (branch === 'bloom' || branch === 'twinkle')) return null;
  const h = stage >= 3 ? (big ? 52 : 44) : stage >= 2 ? 32 : 20;
  const color = branch === 'grace' && stage >= 3 ? '#bae6fd' : PALETTE.dark;
  return <path d={`M 88 54 Q 100 ${54 - h} 112 54 Q 106 46 100 44 Q 94 46 88 54 Z`} fill={color} />;
}

/** 側面のひれ(valor/graceで翼のように大きく) */
function SideFins({ branch, big }: { branch: EvolutionBranch; big: boolean }) {
  const color = branch === 'grace' ? '#93c5fd' : PALETTE.dark;
  const ext = big ? 6 : 0;
  return (
    <g opacity="0.95">
      <path
        d={`M ${54 - ext} 148 Q ${10 - ext} 138 ${4 - ext} 104 Q 26 106 42 96 Q 34 82 44 66 Q 64 82 66 108 Q 70 126 ${54 - ext} 148 Z`}
        fill={color}
        opacity="0.85"
      />
      <path
        d={`M ${146 + ext} 148 Q ${190 + ext} 138 ${196 + ext} 104 Q 174 106 158 96 Q 166 82 156 66 Q 136 82 134 108 Q 130 126 ${146 + ext} 148 Z`}
        fill={color}
        opacity="0.85"
      />
    </g>
  );
}

/** bloom/twinkle用の小さな丸ヒレ(アシカ風) */
function RoundFlippers({ branch, big }: { branch: EvolutionBranch; big: boolean }) {
  const color = branch === 'twinkle' ? '#fde68a' : PALETTE.accent;
  const r = big ? 17 : 14;
  return (
    <g opacity="0.95">
      <ellipse cx="62" cy="168" rx={r} ry={r * 1.4} fill={color} opacity="0.65" transform="rotate(-18 62 168)" />
      <ellipse cx="138" cy="168" rx={r} ry={r * 1.4} fill={color} opacity="0.65" transform="rotate(18 138 168)" />
    </g>
  );
}

/** しっぽ: 魚尾ひれ(段階が進むほど流麗に) */
function TailFin({ stage, branch, big }: { stage: number; branch: EvolutionBranch; big: boolean }) {
  return (
    <g>
      <path d="M 148 165 Q 172 160 180 176 Q 172 182 156 178 Z" fill={`url(#${ID}-body)`} />
      <path d="M 148 165 Q 172 148 186 156 Q 176 168 156 174 Z" fill={PALETTE.accent} opacity="0.8" />
      {stage >= 2 && <path d="M 150 158 Q 178 132 194 138 Q 182 154 158 166 Z" fill={PALETTE.mid} opacity="0.8" />}
      {stage >= 3 && (branch === 'valor' || branch === 'grace') && (
        <path d={`M 152 150 Q ${big ? 192 : 186} ${big ? 112 : 118} ${big ? 206 : 200} ${big ? 116 : 122} Q 190 144 160 158 Z`} fill="#e0f2fe" opacity="0.85" />
      )}
      {stage >= 3 && (branch === 'bloom' || branch === 'twinkle') && <circle cx="188" cy="150" r={big ? 8 : 6} fill="#e0f2fe" opacity="0.9" />}
    </g>
  );
}

export default function AquaCreature({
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
        <DropletForm />
      ) : (
        <>
          {stage >= 3 && <CreatureAura id={ID} palette={PALETTE} variant={style.auraVariant} />}
          {stage >= 3 && (branch === 'valor' || branch === 'grace' ? (
            <SideFins branch={branch} big={big} />
          ) : (
            <RoundFlippers branch={branch} big={big} />
          ))}
          <TailFin stage={stage} branch={branch} big={big} />
          <FinEars stage={stage} />
          <CreatureBody id={ID} />
          <CreatureLegs id={ID} />
          <DorsalFin stage={stage} branch={branch} big={big} />
          {stage >= 3 && style.showBow && <CuteBow x={128} y={52} color={style.bowColor} />}
          <CreatureBlush palette={PALETTE} />
          <CreatureEyes id={ID} scale={stage >= 3 ? style.eyeScale : 1} />
          <CreatureNose palette={PALETTE} />
        </>
      )}
    </svg>
  );
}
