import {
  CreatureDefs,
  CreatureBody,
  CreatureLegs,
  CreatureEyes,
  CreatureBlush,
  CreatureNose,
  CreatureAura,
  type Palette,
} from './shared';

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

/** 羽毛の耳飾り(段階が進むほどフサフサ→猛禽の羽角) */
function EarTufts({ stage }: { stage: number }) {
  if (stage === 1) {
    return (
      <g>
        <path d="M 82 58 Q 76 42 84 30 Q 92 42 88 58 Z" fill={`url(#${ID}-body)`} />
        <path d="M 118 58 Q 124 42 116 30 Q 108 42 112 58 Z" fill={`url(#${ID}-body)`} />
      </g>
    );
  }
  return (
    <g>
      <path d="M 78 60 Q 66 34 78 10 Q 92 30 86 60 Z" fill={PALETTE.dark} />
      <path d="M 122 60 Q 134 34 122 10 Q 108 30 114 60 Z" fill={PALETTE.dark} />
      {stage >= 3 && (
        <>
          <path d="M 92 52 Q 86 30 98 14 Q 106 32 100 52 Z" fill={PALETTE.accent} />
        </>
      )}
    </g>
  );
}

/** 翼(段階が進むほど大きく) */
function Wings({ stage }: { stage: number }) {
  const spread = stage >= 3 ? 1 : 0.6;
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
function TailFeathers({ stage }: { stage: number }) {
  return (
    <g>
      <path d="M 144 170 Q 176 168 182 132 Q 184 108 164 112 Q 170 136 154 154 Q 162 164 144 170 Z" fill={`url(#${ID}-body)`} />
      <path d="M 160 128 L 172 116 L 166 128 L 176 118" stroke={PALETTE.accent} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.8" />
      {stage >= 2 && <path d="M 176 140 Q 194 132 194 108 Q 178 112 172 130 Z" fill={PALETTE.accent} opacity="0.85" />}
      {stage >= 3 && <path d="M 186 118 Q 202 106 198 82 Q 182 90 178 110 Z" fill="#fef9c3" opacity="0.9" />}
    </g>
  );
}

export default function SparkCreature({ stage, size }: { stage: number; size: number }) {
  return (
    <svg viewBox="0 0 200 220" width={size} height={size * 1.1}>
      <CreatureDefs id={ID} palette={PALETTE} />
      {stage === 0 ? (
        <EggForm />
      ) : (
        <>
          {stage >= 3 && <CreatureAura id={ID} palette={PALETTE} />}
          {stage >= 2 && <Wings stage={stage} />}
          <TailFeathers stage={stage} />
          <EarTufts stage={stage} />
          <CreatureBody id={ID} />
          <CreatureLegs id={ID} />
          <CreatureBlush palette={PALETTE} />
          <CreatureEyes id={ID} />
          <CreatureNose palette={PALETTE} />
        </>
      )}
    </svg>
  );
}
