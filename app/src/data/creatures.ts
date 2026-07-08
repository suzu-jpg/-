import type { BranchForms, CreatureSpecies, EvolutionBranch } from '../types';

// 4属性 × 4分岐進化の幻獣図鑑データ(1種族あたり11形態 = 卵/幼生/成長期(共通) +
// 成長期第3段階(4分岐) + 成獣最終形態(4分岐) 、4種族で計44形態)。
// 卵/種→幼体→成長期(stage0〜2)は共通ルート。成長期第3段階(stage3)への進化時に
// プレイヤーが4ルート(valor/grace/bloom/twinkle)のどれかを選び、以後は
// 選んだルートのまま自動で成獣最終形態(stage4)へ育つ。
// 各種族は対応するダンジョン(StageLevel)をクリアすると孵化できるようになる
export const STAGE3_LEVEL = 25;
export const STAGE4_LEVEL = 40;

function branch(
  stage3: { name: string; emoji: string; flavor: string },
  stage4: { name: string; emoji: string; flavor: string },
): BranchForms {
  return {
    stage3: { stage: 3, requiredLevel: STAGE3_LEVEL, ...stage3 },
    stage4: { stage: 4, requiredLevel: STAGE4_LEVEL, ...stage4 },
  };
}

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
    branches: {
      valor: branch(
        { name: 'ヤングウッド', emoji: '🌳', flavor: 'たくましい葉の鎧を纏い始めた、勇ましい姿。' },
        { name: 'エルダント', emoji: '🌳', flavor: '森の守護者と呼ばれる猛々しい完全体。その咆哮は嵐を鎮める。' },
      ),
      grace: branch(
        { name: 'セージホーン', emoji: '🦌', flavor: '古木のような枝角を戴いた、気高い佇まいの姿。' },
        { name: 'ヴェルクス', emoji: '🦌', flavor: '古木の知恵を宿す、気高き森の賢者と称される完全体。' },
      ),
      bloom: branch(
        { name: 'フルーブル', emoji: '🌸', flavor: '花の冠を戴いた、可憐な姿。' },
        { name: 'フロルリィ', emoji: '🌼', flavor: '花々を纏う愛らしい完全体。出会う者の心を和ませる。' },
      ),
      twinkle: branch(
        { name: 'トレント', emoji: '🍀', flavor: '小さな若葉がきらめく、愛らしい姿。' },
        { name: 'クロロナ', emoji: '✨', flavor: '木漏れ日をまとう、優しい完全体。そばにいると心が落ち着く。' },
      ),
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
    branches: {
      valor: branch(
        { name: 'アグニファング', emoji: '🐺', flavor: '牙に業火を宿す、荒々しい戦狼の姿。' },
        { name: 'アグニヴォルク', emoji: '🐲', flavor: '業火を纏う、荒々しき炎の戦狼と恐れられる完全体。' },
      ),
      grace: branch(
        { name: 'エンバーフェザー', emoji: '🪽', flavor: '羽のような炎をまとい始めた、優雅な姿。' },
        { name: 'ブレイズロード', emoji: '🐲', flavor: '炎の王と称される完全体。その咆哮は英単語の嵐を呼ぶ。' },
      ),
      bloom: branch(
        { name: 'サンフレア', emoji: '🦊', flavor: '陽だまりのような、暖かな炎をまとう姿。' },
        { name: 'エンバニー', emoji: '🦊', flavor: '小さな炎をまとう、人懐っこい完全体。' },
      ),
      twinkle: branch(
        { name: 'キンダーパフ', emoji: '💛', flavor: 'ぽかぽかと光る、まんまるの炎をまとう姿。' },
        { name: 'プチフレア', emoji: '🌟', flavor: '小さいながらも心優しい完全体。そばにいるとぽかぽか温かい。' },
      ),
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
    branches: {
      valor: branch(
        { name: 'タイダルセル', emoji: '🌊', flavor: '水流を纏い、素早く泳ぎ回る俊敏な姿。' },
        { name: 'オケアノス', emoji: '🐋', flavor: '深海を統べると伝わる伝説の水獣。' },
      ),
      grace: branch(
        { name: 'フロストリーフ', emoji: '❄️', flavor: '冷気を操り始めた、気高い佇まいの姿。' },
        { name: 'グレイシアス', emoji: '🐉', flavor: '氷河を纏う気高き水獣。触れる者を凍てつかせるという。' },
      ),
      bloom: branch(
        { name: 'マリンフィン', emoji: '🐬', flavor: '大きなヒレが愛らしい、人懐こい姿。' },
        { name: 'マリネッタ', emoji: '🐬', flavor: '波間を戯れるように泳ぐ、愛らしい完全体。' },
      ),
      twinkle: branch(
        { name: 'ミスティル', emoji: '💎', flavor: '淡い光を纏う、幻想的な姿。' },
        { name: 'アズールミニョン', emoji: '💠', flavor: '星屑をまとう小さな完全体。幸運を呼ぶという。' },
      ),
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
    branches: {
      valor: branch(
        { name: 'ボルティル', emoji: '🦅', flavor: '帯電した翼で駆け回る、機敏な姿。' },
        { name: 'ゼウスウィング', emoji: '🦅', flavor: '雷霆を統べると伝わる、猛々しい完全体。' },
      ),
      grace: branch(
        { name: 'ストームウィング', emoji: '🦉', flavor: '雷雲を従え始めた、堂々たる姿。' },
        { name: 'サンダーロード', emoji: '🦉', flavor: '天空を統べる完全体。知の象徴とされる。' },
      ),
      bloom: branch(
        { name: 'スパークル', emoji: '🐣', flavor: '羽がパチパチと光る、人懐こい姿。' },
        { name: 'ピコリン', emoji: '🐣', flavor: '小さな稲妻をまとう愛らしい完全体。おしゃべり好き。' },
      ),
      twinkle: branch(
        { name: 'ルミナ', emoji: '⭐', flavor: '淡い光の粒をまとう、幻想的な姿。' },
        { name: 'スターフェザー', emoji: '🌠', flavor: '星屑の羽を持つ、幸運を呼ぶ完全体。' },
      ),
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
  /** 成長期第3段階に到達しているが、まだ進化ルートを選んでいない状態か */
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

  const reachedStage3 = level >= STAGE3_LEVEL;
  const reachedStage4 = level >= STAGE4_LEVEL;

  if (reachedStage3 && branch) {
    result = species.branches[branch].stage3;
    index = 3;
  }
  if (reachedStage4 && branch) {
    result = species.branches[branch].stage4;
    index = 4;
  }

  return { def: result, index, canEvolve: reachedStage3 && !branch };
}

export const ELEMENT_THEME: Record<string, { bg: string; text: string; ring: string; label: string }> = {
  leaf: { bg: 'bg-leaf-50', text: 'text-leaf-700', ring: 'ring-leaf-400', label: '草' },
  flame: { bg: 'bg-flame-50', text: 'text-flame-700', ring: 'ring-flame-400', label: '炎' },
  aqua: { bg: 'bg-aqua-50', text: 'text-aqua-700', ring: 'ring-aqua-400', label: '水' },
  spark: { bg: 'bg-spark-50', text: 'text-spark-700', ring: 'ring-spark-400', label: '雷' },
};
