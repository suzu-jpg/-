import type { CreatureSpecies, EvolutionBranch } from '../types';

// 4属性 × 分岐進化の幻獣図鑑データ
// 卵/種→幼体→成長期(stage0〜2)は共通ルート、最終進化(stage3)で
// 「かっこよさ重視(cool)」か「可愛さ重視(cute)」をプレイヤーが選んで分岐する。
// 各種族は対応するダンジョン(StageLevel)をクリアすると孵化できるようになる
export const CREATURE_SPECIES: CreatureSpecies[] = [
  {
    id: 'leaf',
    name: 'リーフィング',
    element: 'leaf',
    description: '森の命を司ると伝わる幻獣。枯れた大地を潤し、動植物と心を通わせる力を持つという。',
    unlockStage: 1,
    stages: [
      { stage: 0, name: 'リーフの卵', emoji: '🌰', flavor: '蔦の模様が浮かぶ、森の恵みが宿った卵。', requiredLevel: 1 },
      { stage: 1, name: 'リーフィ', emoji: '🌱', flavor: '葉の耳を持つ小さな幻獣。まだ甘えん坊。', requiredLevel: 5 },
      { stage: 2, name: 'グロウル', emoji: '🌿', flavor: 'たてがみのように葉が茂り、頼れる相棒に成長した。', requiredLevel: 15 },
    ],
    finalForms: {
      cool: { stage: 3, name: 'ヴェルクス', emoji: '🌳', flavor: '森の守護者と呼ばれる猛々しい完全体。その咆哮は嵐を鎮める。', requiredLevel: 30 },
      cute: { stage: 3, name: 'フロルリィ', emoji: '🌼', flavor: '花々を纏う愛らしい完全体。出会う者の心を和ませる。', requiredLevel: 30 },
    },
  },
  {
    id: 'flame',
    name: 'フレアウルフ',
    element: 'flame',
    description: '炎を纏う孤高の幻獣。戦いを好むが、仲間を守ることに誰よりも情熱を燃やすという。',
    unlockStage: 2,
    stages: [
      { stage: 0, name: 'フレアの卵', emoji: '🔥', flavor: '内側で小さな炎が揺らめく、灼熱の卵。', requiredLevel: 1 },
      { stage: 1, name: 'フレムイ', emoji: '🦎', flavor: 'しっぽに小さな炎を灯す子狼。', requiredLevel: 5 },
      { stage: 2, name: 'インフェルノ', emoji: '🐉', flavor: '燃えたぎるたてがみを持つ、荒々しい狼へ成長中。', requiredLevel: 15 },
    ],
    finalForms: {
      cool: { stage: 3, name: 'ブレイズロード', emoji: '🐲', flavor: '炎の王と称される完全体。その咆哮は英単語の嵐を呼ぶ。', requiredLevel: 30 },
      cute: { stage: 3, name: 'プチフレア', emoji: '🦊', flavor: '小さいながらも心優しい完全体。そばにいるとぽかぽか温かい。', requiredLevel: 30 },
    },
  },
  {
    id: 'aqua',
    name: 'アクアリオス',
    element: 'aqua',
    description: '水流を操る蒼の幻獣。静かな湖の底に棲み、清らかな心を持つ者にだけ姿を見せるという。',
    unlockStage: 3,
    stages: [
      { stage: 0, name: 'アクアの卵', emoji: '💧', flavor: '水晶のように透き通る、湖底に眠る卵。', requiredLevel: 1 },
      { stage: 1, name: 'アクアセル', emoji: '🐟', flavor: '小さなヒレを持つ、水を纏う幻獣。', requiredLevel: 5 },
      { stage: 2, name: 'シアンフィン', emoji: '🐬', flavor: '知性の高いイルカのような姿へ成長中。', requiredLevel: 15 },
    ],
    finalForms: {
      cool: { stage: 3, name: 'オケアノス', emoji: '🐋', flavor: '深海を統べると伝わる伝説の水獣。', requiredLevel: 30 },
      cute: { stage: 3, name: 'マリネッタ', emoji: '🐬', flavor: '波間を戯れるように泳ぐ、愛らしい完全体。', requiredLevel: 30 },
    },
  },
  {
    id: 'spark',
    name: 'ボルティス',
    element: 'spark',
    description: '雷光を纏う天空の幻獣。ひらめきと瞬発力の象徴とされ、賢者にそっと力を貸すという。',
    unlockStage: 4,
    stages: [
      { stage: 0, name: 'スパークの卵', emoji: '🥚', flavor: '静電気を帯び、パチパチと音を立てる不思議な卵。', requiredLevel: 1 },
      { stage: 1, name: 'ピリカ', emoji: '🐤', flavor: '羽がパチパチと光るヒナ。', requiredLevel: 5 },
      { stage: 2, name: 'サンダーウィング', emoji: '🦅', flavor: '雷雲を従える猛禽へ成長中。', requiredLevel: 15 },
    ],
    finalForms: {
      cool: { stage: 3, name: 'ライトニングキング', emoji: '🦉', flavor: '天空を統べる完全体。知の象徴とされる。', requiredLevel: 30 },
      cute: { stage: 3, name: 'ピコリン', emoji: '🐣', flavor: '小さな稲妻をまとう愛らしい完全体。おしゃべり好き。', requiredLevel: 30 },
    },
  },
];

export function getSpecies(id: string): CreatureSpecies {
  const found = CREATURE_SPECIES.find((s) => s.id === id);
  if (!found) throw new Error(`unknown species: ${id}`);
  return found;
}

export interface CreatureStageResult {
  def: CreatureSpecies['stages'][number];
  index: number;
  /** 最終進化に到達しているが、まだ分岐(かっこよさ/可愛さ)を選んでいない状態か */
  canEvolve: boolean;
}

export function getCreatureStage(speciesId: string, level: number, branch?: EvolutionBranch): CreatureStageResult {
  const species = getSpecies(speciesId);
  let result = species.stages[0];
  let index = 0;
  species.stages.forEach((s, i) => {
    if (level >= s.requiredLevel) {
      result = s;
      index = i;
    }
  });

  const finalLevel = species.finalForms.cool.requiredLevel;
  const reachedFinal = level >= finalLevel;

  if (reachedFinal && branch) {
    result = species.finalForms[branch];
    index = 3;
  }

  return { def: result, index, canEvolve: reachedFinal && !branch };
}

export const ELEMENT_THEME: Record<string, { bg: string; text: string; ring: string; label: string }> = {
  leaf: { bg: 'bg-leaf-50', text: 'text-leaf-700', ring: 'ring-leaf-400', label: '草' },
  flame: { bg: 'bg-flame-50', text: 'text-flame-700', ring: 'ring-flame-400', label: '炎' },
  aqua: { bg: 'bg-aqua-50', text: 'text-aqua-700', ring: 'ring-aqua-400', label: '水' },
  spark: { bg: 'bg-spark-50', text: 'text-spark-700', ring: 'ring-spark-400', label: '雷' },
};
