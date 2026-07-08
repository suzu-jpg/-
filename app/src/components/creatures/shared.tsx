// 幻獣SVGイラストの共通パーツ(体・脚・目・頬・オーラ)。
// viewBox は全種族共通で "0 0 200 220" に統一する。

import type { EvolutionBranch } from '../../types';

/** 進化4ルート共通のスタイル指針(瞳の大きさ・オーラ形状・リボンの有無) */
export interface BranchStyle {
  auraVariant: 'orb' | 'sparkle';
  eyeScale: number;
  showBow: boolean;
  bowColor: string;
}

export const BRANCH_STYLE: Record<EvolutionBranch, BranchStyle> = {
  valor: { auraVariant: 'orb', eyeScale: 1, showBow: false, bowColor: '' },
  grace: { auraVariant: 'orb', eyeScale: 1.05, showBow: false, bowColor: '' },
  bloom: { auraVariant: 'sparkle', eyeScale: 1.15, showBow: true, bowColor: '#f9a8d4' },
  twinkle: { auraVariant: 'sparkle', eyeScale: 1.2, showBow: true, bowColor: '#fde68a' },
};

export interface Palette {
  light: string; // 体の明るい面
  mid: string; // 体のベース色
  dark: string; // 体の暗い面・影
  belly: string; // 腹・顔まわりの薄い色
  accent: string; // 額飾りなどのアクセント色
  glow: string; // 瞳やオーラの発光色
}

/** 各SVGファイルの先頭に置く共通<defs>(グラデーション・発光フィルター) */
export function CreatureDefs({ id, palette }: { id: string; palette: Palette }) {
  return (
    <defs>
      <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={palette.light} />
        <stop offset="55%" stopColor={palette.mid} />
        <stop offset="100%" stopColor={palette.dark} />
      </linearGradient>
      <radialGradient id={`${id}-belly`} cx="50%" cy="35%" r="70%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
        <stop offset="100%" stopColor={palette.belly} stopOpacity="0.9" />
      </radialGradient>
      <radialGradient id={`${id}-eyeglow`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={palette.glow} stopOpacity="0.95" />
        <stop offset="100%" stopColor={palette.glow} stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-aura`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={palette.glow} stopOpacity="0.55" />
        <stop offset="100%" stopColor={palette.glow} stopOpacity="0" />
      </radialGradient>
      <filter id={`${id}-blur`} x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="4.5" />
      </filter>
      <filter id={`${id}-blur-sm`} x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="2" />
      </filter>
    </defs>
  );
}

/** 丸っこい体+頭+腹パッチ(全種族共通のベース体型) */
export function CreatureBody({ id }: { id: string }) {
  return (
    <>
      <ellipse cx="100" cy="152" rx="52" ry="45" fill={`url(#${id}-body)`} />
      <ellipse cx="100" cy="163" rx="29" ry="25" fill={`url(#${id}-belly)`} />
      <circle cx="100" cy="88" r="40" fill={`url(#${id}-body)`} />
      <ellipse cx="100" cy="98" rx="19" ry="15" fill={`url(#${id}-belly)`} />
    </>
  );
}

/** 前脚(体の下からのぞく丸い足) */
export function CreatureLegs({ id }: { id: string }) {
  return (
    <>
      <ellipse cx="78" cy="194" rx="13" ry="9" fill={`url(#${id}-body)`} />
      <ellipse cx="122" cy="194" rx="13" ry="9" fill={`url(#${id}-body)`} />
    </>
  );
}

/** 光る瞳(左右対称)。scaleを大きくするとより「可愛い」瞳になる */
export function CreatureEyes({ id, spacing = 18, scale = 1 }: { id: string; spacing?: number; scale?: number }) {
  const lx = 100 - spacing;
  const rx = 100 + spacing;
  return (
    <>
      {[lx, rx].map((x) => (
        <g key={x}>
          <circle cx={x} cy="90" r={13 * scale} fill={`url(#${id}-eyeglow)`} filter={`url(#${id}-blur-sm)`} />
          <ellipse cx={x} cy="90" rx={9 * scale} ry={10 * scale} fill="#1e293b" />
          <circle cx={x + 2.5 * scale} cy={86.5} r={2.6 * scale} fill="#ffffff" />
        </g>
      ))}
    </>
  );
}

/** 「可愛さ重視」最終進化の目印となるリボン飾り */
export function CuteBow({ x = 128, y = 44, color = '#f472b6' }: { x?: number; y?: number; color?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M -14 0 Q -22 -10 -14 -16 Q -6 -10 0 0 Q -6 10 -14 16 Q -22 10 -14 0 Z" fill={color} />
      <path d="M 14 0 Q 22 -10 14 -16 Q 6 -10 0 0 Q 6 10 14 16 Q 22 10 14 0 Z" fill={color} />
      <circle cx="0" cy="0" r="5" fill={color} stroke="#fff" strokeWidth="1.5" />
    </g>
  );
}

function sparklePath(cx: number, cy: number, r: number): string {
  const inner = r * 0.35;
  return [
    `M ${cx} ${cy - r}`,
    `Q ${cx + inner} ${cy - inner} ${cx + r} ${cy}`,
    `Q ${cx + inner} ${cy + inner} ${cx} ${cy + r}`,
    `Q ${cx - inner} ${cy + inner} ${cx - r} ${cy}`,
    `Q ${cx - inner} ${cy - inner} ${cx} ${cy - r} Z`,
  ].join(' ');
}

/** ほっぺの赤み */
export function CreatureBlush({ palette, spacing = 30 }: { palette: Palette; spacing?: number }) {
  return (
    <>
      <ellipse cx={100 - spacing} cy="103" rx="7" ry="4" fill={palette.mid} opacity="0.45" />
      <ellipse cx={100 + spacing} cy="103" rx="7" ry="4" fill={palette.mid} opacity="0.45" />
    </>
  );
}

/** 小さな鼻 */
export function CreatureNose({ palette }: { palette: Palette }) {
  return <ellipse cx="100" cy="109" rx="3.4" ry="2.6" fill={palette.dark} opacity="0.75" />;
}

/**
 * 最終進化(stage3)を彩る、周囲に舞う光の粒子。
 * variant='orb'(cool向け・丸い光)/'sparkle'(cute向け・きらきら星形)
 */
export function CreatureAura({
  id,
  palette,
  variant = 'orb',
}: {
  id: string;
  palette: Palette;
  variant?: 'orb' | 'sparkle';
}) {
  const dots = [
    { x: 36, y: 70, r: 5 },
    { x: 168, y: 60, r: 4 },
    { x: 26, y: 130, r: 3.5 },
    { x: 176, y: 140, r: 5 },
    { x: 50, y: 190, r: 3 },
    { x: 152, y: 195, r: 3.5 },
  ];
  return (
    <>
      <circle cx="100" cy="130" r="98" fill={`url(#${id}-aura)`} opacity="0.5" />
      {dots.map((d, i) =>
        variant === 'sparkle' ? (
          <path key={i} d={sparklePath(d.x, d.y, d.r * 1.4)} fill={palette.glow} opacity="0.95" />
        ) : (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} fill={palette.glow} opacity="0.85" />
        ),
      )}
    </>
  );
}
