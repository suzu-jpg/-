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
  light: '#fef9c3',
  mid: '#facc15',
  dark: '#a16207',
  belly: '#fefce8',
  accent: '#eab308',
  glow: '#fde047',
};

const ID = 'spark';

/** stage0: たまご */
function EggForm() {
  return (
    <g>
      <ellipse cx="100" cy="150" rx="44" ry="54" fill={`url(#${ID}-body)`} />
      <ellipse cx="100" cy="150" rx="44" ry="54" fill="none" stroke={PALETTE.dark} strokeOpacity="0.2" strokeWidth="2" />
      <path d="M 84 108 L 100 132 L 90 134 L 108 160" stroke={PALETTE.accent} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
}

/** 羽毛の耳飾り: stage3はcool=鋭い猛禽の羽角、cute=丸いふわふわタフト */
function EarTufts({ stage, branch }: { stage: number; branch: EvolutionBranch }) {
  if (stage === 1) {
    return (
      <g>
        <path d="M 82 58 Q 76 42 84 30 Q 92 42 88 58 Z" fill={`url(#${ID}-body)`} />
        <path d="M 118 58 Q 124 42 116 30 Q 108 42 112 58 Z" fill={`url(#${ID}-body)`} />
      </g>
    );
  }
  if (stage >= 3 && branch === 'cute') {
    return (
      <g>
        <circle cx="80" cy="48" r="14" fill="#fef9c3" />
        <circle cx="120" cy="48" r="14" fill="#fef9c3" />
        <circle cx="80" cy="48" r="7" fill={PALETTE.accent} opacity="0.7" />
        <circle cx="120" cy="48" r="7" fill={PALETTE.accent} opacity="0.7" />
      </g>
    );
  }
  return (
    <g>
      <path d="M 78 60 Q 66 34 78 10 Q 92 30 86 60 Z" fill={PALETTE.dark} />
      <path d="M 122 60 Q 134 34 122 10 Q 108 30 114 60 Z" fill={PALETTE.dark} />
      {stage >= 3 && <path d="M 92 52 Q 86 30 98 14 Q 106 32 100 52 Z" fill={PALETTE.accent} />}
    </g>
  );
}

/** 翼: stage2は控えめ、stage3 coolで大きく広がる。cuteは小さな羽のまま */
function Wings({ stage, branch }: { stage: number; branch: EvolutionBranch }) {
  const spread = stage >= 3 && branch === 'cool' ? 1 : 0.55;
  return (
    <g opacity="0.95">
      <path
        d={`M ${52 - 10 * spread} 150 Q ${8 - 20 * spread} 128 ${4 - 10 * spread} 90 Q ${26 - 6 * spread} 100 42 88 Q ${34} 72 ${44} 54 Q ${64} 70 68 98 Q 72 126 ${52 - 10 * spread} 150 Z`}
        fill={PALETTE.dark}
      />
      <path
        d={`M ${148 + 10 * spread} 150 Q ${192 + 20 * spread} 128 ${196 + 10 * spread} 90 Q ${174 - 6 * spread} 100 158 88 Q ${166} 72 ${156} 54 Q ${136} 70 132 98 Q 128 126 ${148 + 10 * spread} 150 Z`}
        fill={PALETTE.dark}
      />
      <path d="M 60 130 Q 40 116 34 96" stroke={PALETTE.accent} strokeWidth="2.5" fill="none" opacity="0.6" />
      <path d="M 140 130 Q 160 116 166 96" stroke={PALETTE.accent} strokeWidth="2.5" fill="none" opacity="0.6" />
    </g>
  );
}

/** しっぽ羽根(雷模様) */
function TailFeathers({ stage, branch }: { stage: number; branch: EvolutionBranch }) {
  return (
    <g>
      <path d="M 144 170 Q 176 168 182 132 Q 184 108 164 112 Q 170 136 154 154 Q 162 164 144 170 Z" fill={`url(#${ID}-body)`} />
      <path d="M 160 128 L 172 116 L 166 128 L 176 118" stroke={PALETTE.accent} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
      {stage >= 2 && <path d="M 176 140 Q 194 132 194 108 Q 178 112 172 130 Z" fill={PALETTE.accent} opacity="0.85" />}
      {stage >= 3 && branch === 'cool' && <path d="M 186 118 Q 202 106 198 82 Q 182 90 178 110 Z" fill="#fef9c3" opacity="0.9" />}
      {stage >= 3 && branch === 'cute' && <circle cx="184" cy="100" r="6" fill="#fef9c3" opacity="0.9" />}
    </g>
  );
}

export default function SparkCreature({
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
        <EggForm />
      ) : (
        <>
          {stage >= 3 && <CreatureAura id={ID} palette={PALETTE} variant={branch === 'cute' ? 'sparkle' : 'orb'} />}
          {stage >= 2 && <Wings stage={stage} branch={branch} />}
          <TailFeathers stage={stage} branch={branch} />
          <EarTufts stage={stage} branch={branch} />
          <CreatureBody id={ID} />
          <CreatureLegs id={ID} />
          {stage >= 3 && branch === 'cute' && <CuteBow x={128} y={62} color="#fde047" />}
          <CreatureBlush palette={PALETTE} />
          <CreatureEyes id={ID} scale={stage >= 3 && branch === 'cute' ? 1.15 : 1} />
          <CreatureNose palette={PALETTE} />
        </>
      )}
    </svg>
  );
}
