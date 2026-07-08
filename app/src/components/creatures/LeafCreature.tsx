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
  light: '#ecfccb',
  mid: '#4ade80',
  dark: '#15803d',
  belly: '#dcfce7',
  accent: '#16a34a',
  glow: '#86efac',
};

const ID = 'leaf';

/** stage0: たね(種) — まだ生き物になる前の姿 */
function SeedForm() {
  return (
    <g>
      <ellipse cx="100" cy="150" rx="46" ry="52" fill={`url(#${ID}-body)`} />
      <path d="M 76 110 Q 100 92 124 110 Q 118 128 100 128 Q 82 128 76 110 Z" fill={PALETTE.belly} opacity="0.85" />
      <path d="M 100 96 Q 92 72 106 58 Q 118 72 108 92 Z" fill={PALETTE.accent} />
      <ellipse cx="100" cy="150" rx="46" ry="52" fill="none" stroke={PALETTE.dark} strokeOpacity="0.25" strokeWidth="2" />
    </g>
  );
}

/** 耳(キツネ耳、段階が進むほど大きく葉先が育つ) */
function Ears({ stage }: { stage: number }) {
  const tip = stage >= 2 ? PALETTE.accent : PALETTE.dark;
  return (
    <g>
      <path d="M 66 62 Q 50 24 76 34 Q 82 54 78 68 Z" fill={`url(#${ID}-body)`} />
      <path d="M 69 60 Q 60 34 76 40 Q 78 54 75 62 Z" fill={tip} opacity="0.55" />
      <path d="M 134 62 Q 150 24 124 34 Q 118 54 122 68 Z" fill={`url(#${ID}-body)`} />
      <path d="M 131 60 Q 140 34 124 40 Q 122 54 125 62 Z" fill={tip} opacity="0.55" />
    </g>
  );
}

/** 額飾り: stage1=芽、stage2=葉の冠、stage3以降=4ルート分岐 */
function ForeheadOrnament({ stage, branch, big }: { stage: number; branch: EvolutionBranch; big: boolean }) {
  if (stage <= 0) return null;
  if (stage === 1) {
    return <path d="M 100 50 Q 93 36 100 24 Q 107 36 100 50 Z" fill={PALETTE.accent} />;
  }
  if (stage === 2) {
    return (
      <g>
        <path d="M 100 48 Q 90 32 98 16 Q 108 30 100 48 Z" fill={PALETTE.accent} />
        <path d="M 84 52 Q 74 42 78 28 Q 90 34 88 52 Z" fill={PALETTE.mid} />
        <path d="M 116 52 Q 126 42 122 28 Q 110 34 112 52 Z" fill={PALETTE.mid} />
      </g>
    );
  }
  if (branch === 'valor') {
    // 勇壮: 力強い枝角
    return (
      <g>
        <path d="M 82 55 Q 66 40 68 14 Q 78 10 82 24 Q 90 12 96 4 Q 100 20 90 34 Q 96 40 90 55 Z" fill={PALETTE.dark} />
        <path d="M 118 55 Q 134 40 132 14 Q 122 10 118 24 Q 110 12 104 4 Q 100 20 110 34 Q 104 40 110 55 Z" fill={PALETTE.dark} />
        <circle cx="100" cy="18" r={big ? 8 : 6} fill={PALETTE.accent} />
      </g>
    );
  }
  if (branch === 'grace') {
    // 気高さ: 古木の知恵を宿した優雅な角+宝玉
    return (
      <g>
        <path d="M 84 54 Q 70 36 78 12 Q 90 14 90 32 Q 96 18 100 6 Q 104 18 110 32 Q 110 14 122 12 Q 130 36 116 54 Z" fill={PALETTE.mid} opacity="0.9" />
        <circle cx="100" cy="20" r={big ? 9 : 7} fill="#fef9c3" opacity="0.9" />
        <circle cx="100" cy="20" r={big ? 5 : 3.5} fill={PALETTE.accent} />
      </g>
    );
  }
  if (branch === 'bloom') {
    // 可憐: 花の冠
    return (
      <g>
        <path d="M 88 50 Q 80 38 86 26 Q 96 32 92 50 Z" fill="#fbcfe8" />
        <path d="M 112 50 Q 120 38 114 26 Q 104 32 108 50 Z" fill="#fbcfe8" />
        <path d="M 100 46 Q 92 34 100 22 Q 108 34 100 46 Z" fill={PALETTE.mid} />
        <circle cx="100" cy="30" r={big ? 7 : 6} fill="#fef08a" />
        <circle cx="100" cy="30" r={big ? 3.2 : 2.6} fill="#fff7ed" />
      </g>
    );
  }
  // twinkle: きらめき芽吹き
  return (
    <g>
      <path d="M 92 50 Q 86 34 96 20 Q 102 34 96 50 Z" fill={PALETTE.mid} />
      <path d="M 108 50 Q 114 34 104 20 Q 98 34 104 50 Z" fill={PALETTE.mid} />
      <circle cx="100" cy="18" r={big ? 6 : 4.5} fill="#fef08a" />
    </g>
  );
}

/** しっぽ: 段階が進むほど大きく、ルートごとに飾りが変わる */
function Tail({ stage, branch, big }: { stage: number; branch: EvolutionBranch; big: boolean }) {
  const base = 'M 144 168 Q 178 156 176 112 Q 174 88 154 96 Q 168 126 152 150 Q 160 162 144 168 Z';
  return (
    <g>
      <path d={base} fill={`url(#${ID}-body)`} />
      <path d="M 168 108 Q 178 96 172 82 Q 160 88 160 104 Z" fill={PALETTE.accent} />
      {stage >= 2 && <path d="M 176 130 Q 188 122 184 106 Q 172 110 170 126 Z" fill={PALETTE.mid} />}
      {stage >= 3 && branch === 'valor' && (
        <>
          <path d="M 178 152 Q 192 148 190 130 Q 178 132 174 150 Z" fill={PALETTE.accent} />
          {big && <circle cx="184" cy="96" r="4" fill="#fef9c3" opacity="0.9" />}
        </>
      )}
      {stage >= 3 && branch === 'grace' && (
        <path d={`M 178 150 Q 196 142 ${big ? 198 : 192} ${big ? 118 : 124} Q 182 122 174 148 Z`} fill="#fef9c3" opacity="0.9" />
      )}
      {stage >= 3 && branch === 'bloom' && <circle cx="182" cy="150" r={big ? 9 : 7} fill="#fbcfe8" />}
      {stage >= 3 && branch === 'bloom' && <circle cx="182" cy="150" r={big ? 4 : 3} fill="#fef08a" />}
      {stage >= 3 && branch === 'twinkle' && <circle cx="184" cy="130" r={big ? 6 : 4} fill="#fef08a" opacity="0.9" />}
    </g>
  );
}

export default function LeafCreature({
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
        <SeedForm />
      ) : (
        <>
          {stage >= 3 && <CreatureAura id={ID} palette={PALETTE} variant={style.auraVariant} />}
          <Tail stage={stage} branch={branch} big={big} />
          <Ears stage={stage} />
          <CreatureBody id={ID} />
          <CreatureLegs id={ID} />
          <ForeheadOrnament stage={stage} branch={branch} big={big} />
          {stage >= 3 && style.showBow && <CuteBow x={130} y={62} color={style.bowColor} />}
          <CreatureBlush palette={PALETTE} />
          <CreatureEyes id={ID} scale={stage >= 3 ? style.eyeScale : 1} />
          <CreatureNose palette={PALETTE} />
        </>
      )}
    </svg>
  );
}
