import type { CreatureSpecies } from '../types';

// 4属性 × 4ステージ(たまご→幼体→成体→完全体)の幻獣図鑑データ
// 各種族は対応するダンジョン(StageLevel)をクリアすると孵化できるようになる
export const CREATURE_SPECIES: CreatureSpecies[] = [
  {
    id: 'leaf',
    name: 'リーフィ',
    element: 'leaf',
    description: '森のダンジョンに眠っていた芽の幻獣。コツコツ勉強する人が好き。',
    unlockStage: 1,
    stages: [
      { stage: 0, name: 'たね', emoji: '🌰', flavor: 'まだ何者でもない、可能性のかたまり。', requiredLevel: 1 },
      { stage: 1, name: 'めばえ', emoji: '🌱', flavor: '小さな芽が出てきた。やる気満々。', requiredLevel: 5 },
      { stage: 2, name: 'リーフィ', emoji: '🌿', flavor: '葉が茂り、頼れる相棒に成長した。', requiredLevel: 15 },
      { stage: 3, name: 'グランウッド', emoji: '🌳', flavor: '森の守り神と呼ばれる完全体。', requiredLevel: 30 },
    ],
  },
  {
    id: 'flame',
    name: 'ヒノコ',
    element: 'flame',
    description: '溶岩洞窟の奥で見つかった炎の幻獣。負けず嫌いな性格。',
    unlockStage: 2,
    stages: [
      { stage: 0, name: 'ひのたま', emoji: '🔥', flavor: 'ゆらゆらと燃える小さな炎。', requiredLevel: 1 },
      { stage: 1, name: 'ヒノコ', emoji: '🦎', flavor: 'しっぽに小さな炎を灯すトカゲ。', requiredLevel: 5 },
      { stage: 2, name: 'フレイムドラク', emoji: '🐉', flavor: '火を噴くドラゴンへ成長中。', requiredLevel: 15 },
      { stage: 3, name: 'イグニスレックス', emoji: '🐲', flavor: '伝説の炎竜。その咆哮は英単語の嵐。', requiredLevel: 30 },
    ],
  },
  {
    id: 'aqua',
    name: 'シズク',
    element: 'aqua',
    description: '嵐の塔の滝つぼに住む水の幻獣。冷静沈着で読解が得意。',
    unlockStage: 3,
    stages: [
      { stage: 0, name: 'しずく', emoji: '💧', flavor: '一粒の水滴。まだ形が定まらない。', requiredLevel: 1 },
      { stage: 1, name: 'シズク', emoji: '🐟', flavor: '小さな魚のような姿になった。', requiredLevel: 5 },
      { stage: 2, name: 'アクアフィン', emoji: '🐬', flavor: '知性の高いイルカ型幻獣。', requiredLevel: 15 },
      { stage: 3, name: 'リヴァイアン', emoji: '🐋', flavor: '深海を統べる伝説の水獣。', requiredLevel: 30 },
    ],
  },
  {
    id: 'spark',
    name: 'ピリカ',
    element: 'spark',
    description: '天空の城で暮らす雷の幻獣。ひらめきと瞬発力の象徴。',
    unlockStage: 4,
    stages: [
      { stage: 0, name: 'たまご', emoji: '🥚', flavor: '静電気を帯びた不思議なたまご。', requiredLevel: 1 },
      { stage: 1, name: 'ピリカ', emoji: '🐤', flavor: '羽がパチパチと光るヒナ。', requiredLevel: 5 },
      { stage: 2, name: 'サンダーウィング', emoji: '🦅', flavor: '雷雲を従える猛禽。', requiredLevel: 15 },
      { stage: 3, name: 'ライトニングキング', emoji: '🦉', flavor: '天空を統べる完全体。知の象徴。', requiredLevel: 30 },
    ],
  },
];

export function getSpecies(id: string): CreatureSpecies {
  const found = CREATURE_SPECIES.find((s) => s.id === id);
  if (!found) throw new Error(`unknown species: ${id}`);
  return found;
}

export function getCreatureStage(speciesId: string, level: number): { def: CreatureSpecies['stages'][number]; index: number } {
  const species = getSpecies(speciesId);
  let result = species.stages[0];
  let index = 0;
  species.stages.forEach((s, i) => {
    if (level >= s.requiredLevel) {
      result = s;
      index = i;
    }
  });
  return { def: result, index };
}

export const ELEMENT_THEME: Record<string, { bg: string; text: string; ring: string; label: string }> = {
  leaf: { bg: 'bg-leaf-50', text: 'text-leaf-700', ring: 'ring-leaf-400', label: '草' },
  flame: { bg: 'bg-flame-50', text: 'text-flame-700', ring: 'ring-flame-400', label: '炎' },
  aqua: { bg: 'bg-aqua-50', text: 'text-aqua-700', ring: 'ring-aqua-400', label: '水' },
  spark: { bg: 'bg-spark-50', text: 'text-spark-700', ring: 'ring-spark-400', label: '雷' },
};
