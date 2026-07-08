import {
  CreatureDefs,
  CreatureBody,
  CreatureLegs,
  CreatureEyes,
  CreatureBlush,
  CreatureNose,
  CreatureAura,
  CuteBow,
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

/** 頭部の炎トサカ・角: stage3はcool=鋭い角、cute=丸い炎パフ耳 */
function HeadCrest({ stage, branch }: { stage: number; branch: EvolutionBranch }) {
  if (stage >= 3 && branch === 'cute') {
    return (
      <g>
        <circle cx="82" cy="46" r="16" fill="#fed7aa" />
        <circle cx="82" cy="46" r="9" fill={PALETTE.accent} opacity="0.85" />
        <circle cx="118" cy="46" r="16" fill="#fed7aa" />
        <circle cx="118" cy="46" r="9" fill={PALETTE.accent} opacity="0.85" />
        <path d="M 92 44 Q 100 24 108 44 Q 100 38 92 44 Z" fill={PALETTE.mid} />
      </g>
    );
  }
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

/** 翼(cool最終進化のみ、竜らしさを出す) */
function Wings() {
  return (
    <g opacity="0.95">
      <path
        d="M 52 150 Q 8 130 2 92 Q 24 100 40 88 Q 30 74 40 56 Q 62 70 66 98 Q 70 126 52 150 Z"
        fill={PALETTE.dark}
        opacity="0.9"
      />
      <path
        d="M 148 150 Q 192 130 198 92 Q 176 100 160 88 Q 170 74 160 56 Q 138 70 134 98 Q 130 126 148 150 Z"
        fill={PALETTE.dark}
        opacity="0.9"
      />
      <path d="M 52 148 Q 26 132 22 104" stroke={PALETTE.accent} strokeWidth="2.5" fill="none" opacity="0.6" />
      <path d="M 148 148 Q 174 132 178 104" stroke={PALETTE.accent} strokeWidth="2.5" fill="none" opacity="0.6" />
    </g>
  );
}

/** 小さな羽(cute最終進化用、妖精のような可憐な羽) */
function TinyWings() {
  return (
    <g opacity="0.85">
      <ellipse cx="66" cy="128" rx="16" ry="24" fill="#fed7aa" opacity="0.7" transform="rotate(-20 66 128)" />
      <ellipse cx="134" cy="128" rx="16" ry="24" fill="#fed7aa" opacity="0.7" transform="rotate(20 134 128)" />
    </g>
  );
}

/** しっぽ: 燃える炎の尾 */
function Tail({ stage, branch }: { stage: number; branch: EvolutionBranch }) {
  return (
    <g>
      <path
        d="M 146 172 Q 182 168 186 130 Q 188 106 168 108 Q 176 132 158 152 Q 166 164 146 172 Z"
        fill={`url(#${ID}-body)`}
      />
      <path d="M 172 118 Q 190 108 192 86 Q 176 88 168 104 Q 168 112 172 118 Z" fill={PALETTE.accent} />
      {stage >= 2 && <path d="M 184 96 Q 198 84 194 64 Q 180 70 176 88 Z" fill="#fef9c3" opacity="0.9" />}
      {stage >= 3 && branch === 'cool' && <path d="M 190 76 Q 200 62 194 44 Q 182 52 180 70 Z" fill={PALETTE.mid} opacity="0.9" />}
      {stage >= 3 && branch === 'cute' && <circle cx="188" cy="70" r="6" fill="#fef08a" opacity="0.9" />}
    </g>
  );
}

export default function FlameCreature({
  stage,
  size,
  branch = 'cool',
}: {
  stage: number;
  size: number;
  branch?: EvolutionBranch;
}) {
  return (
    <svg viewBox="0 0 200 220" width={size} height={size * 1.1}>
      <CreatureDefs id={ID} palette={PALETTE} />
      {stage === 0 ? (
        <EmberForm />
      ) : (
        <>
          {stage >= 3 && <CreatureAura id={ID} palette={PALETTE} variant={branch === 'cute' ? 'sparkle' : 'orb'} />}
          {stage >= 3 && (branch === 'cool' ? <Wings /> : <TinyWings />)}
          <Tail stage={stage} branch={branch} />
          <CreatureBody id={ID} />
          <CreatureLegs id={ID} />
          <HeadCrest stage={stage} branch={branch} />
          {stage >= 3 && branch === 'cute' && <CuteBow x={128} y={64} color="#fda4af" />}
          <CreatureBlush palette={PALETTE} />
          <CreatureEyes id={ID} scale={stage >= 3 && branch === 'cute' ? 1.15 : 1} />
          <CreatureNose palette={PALETTE} />
        </>
      )}
    </svg>
  );
}
