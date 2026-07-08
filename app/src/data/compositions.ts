import type { CompositionPrompt, StageLevel } from '../types';

// ボス戦の和文英訳お題。ステージ(難易度)ごとに複数用意し、
// ボス戦では数問がランダムに選ばれる。
export const COMPOSITIONS: CompositionPrompt[] = [
  // ---- レベル1: 中1レベル ----
  {
    id: 'c1-01',
    level: 1,
    japanese: '私は犬が好きです。',
    modelAnswers: ['I like dogs.', 'I like a dog.'],
    keywords: ['i', 'like', 'dog'],
    point: '一般動詞like + 名詞。「~が好き」は好きな対象を複数形にするのが自然。',
    hint: 'like / dog(s)',
  },
  {
    id: 'c1-02',
    level: 1,
    japanese: '彼女は毎日、英語を勉強します。',
    modelAnswers: ['She studies English every day.'],
    keywords: ['she', 'stud', 'english', 'every day'],
    point: '3人称単数現在。study→studies(y→ies)。every day=毎日。',
    hint: 'study の三単現に注意',
  },
  {
    id: 'c1-03',
    level: 1,
    japanese: 'これはあなたのペンですか。',
    modelAnswers: ['Is this your pen?'],
    keywords: ['is', 'this', 'your', 'pen'],
    point: 'be動詞の疑問文。Is this ~? 所有格your。',
    hint: 'Is this ...?',
  },
  {
    id: 'c1-04',
    level: 1,
    japanese: '私は上手に泳ぐことができます。',
    modelAnswers: ['I can swim well.'],
    keywords: ['i', 'can', 'swim', 'well'],
    point: 'can+動詞の原形。「上手に」はwell。',
    hint: 'can swim',
  },

  // ---- レベル2: 中2レベル ----
  {
    id: 'c2-01',
    level: 2,
    japanese: '私は昨日、友達とサッカーをしました。',
    modelAnswers: [
      'I played soccer with my friends yesterday.',
      'I played soccer with my friend yesterday.',
    ],
    keywords: ['i', 'play', 'soccer', 'with', 'friend', 'yesterday'],
    point: '過去形played。「~と」はwith。yesterday=昨日。',
    hint: 'play の過去形 + with + yesterday',
  },
  {
    id: 'c2-02',
    level: 2,
    japanese: '明日は雨が降るでしょう。',
    modelAnswers: ['It will rain tomorrow.', 'It is going to rain tomorrow.'],
    keywords: ['it', 'will', 'rain', 'tomorrow'],
    point: '未来のwill/ be going to。天候のitを主語に。',
    hint: 'It will ... tomorrow',
  },
  {
    id: 'c2-03',
    level: 2,
    japanese: 'この本はあの本よりおもしろい。',
    modelAnswers: ['This book is more interesting than that one.', 'This book is more interesting than that book.'],
    keywords: ['this book', 'more interesting', 'than'],
    point: '長い形容詞の比較級 more interesting。than=~より。',
    hint: 'more interesting than',
  },
  {
    id: 'c2-04',
    level: 2,
    japanese: '私は医者になりたいです。',
    modelAnswers: ['I want to be a doctor.', 'I want to become a doctor.'],
    keywords: ['i', 'want to', 'doctor'],
    point: 'want to+動詞の原形=~したい。職業には冠詞a。',
    hint: 'want to be a ...',
  },

  // ---- レベル3: 中3レベル ----
  {
    id: 'c3-01',
    level: 3,
    japanese: 'この寺は100年前に建てられました。',
    modelAnswers: ['This temple was built 100 years ago.'],
    keywords: ['this temple', 'was built', '100', 'ago'],
    point: '過去の受動態 was built。~ago=~前に。',
    hint: 'be動詞の過去 + built',
  },
  {
    id: 'c3-02',
    level: 3,
    japanese: '私は3回、京都へ行ったことがあります。',
    modelAnswers: ['I have been to Kyoto three times.', 'I have visited Kyoto three times.'],
    keywords: ['i have', 'been to', 'kyoto', 'three times'],
    point: '現在完了(経験)have been to ~。~times=~回。',
    hint: 'have been to ... times',
  },
  {
    id: 'c3-03',
    level: 3,
    japanese: '向こうで走っている少年は私の弟です。',
    modelAnswers: [
      'The boy running over there is my brother.',
      'The boy who is running over there is my brother.',
    ],
    keywords: ['the boy', 'running', 'over there', 'brother'],
    point: '現在分詞の後置修飾/関係代名詞。running over there=向こうで走っている。',
    hint: 'The boy running ...',
  },
  {
    id: 'c3-04',
    level: 3,
    japanese: '私は彼がどこに住んでいるか知りません。',
    modelAnswers: ["I don't know where he lives.", 'I do not know where he lives.'],
    keywords: ['i', "don't know", 'where he lives'],
    point: '間接疑問。where he lives の語順(疑問文にしない)。',
    hint: 'where he lives',
  },

  // ---- レベル4: 高校基礎レベル ----
  {
    id: 'c4-01',
    level: 4,
    japanese: 'もし私が鳥だったら、あなたのところへ飛んでいけるのに。',
    modelAnswers: ['If I were a bird, I could fly to you.'],
    keywords: ['if i were', 'bird', 'could fly', 'to you'],
    point: '仮定法過去 If+過去形(were), 主語+could+原形。',
    hint: 'If I were ..., I could ...',
  },
  {
    id: 'c4-02',
    level: 4,
    japanese: '練習すればするほど、あなたは上達します。',
    modelAnswers: ['The more you practice, the better you become.', 'The more you practice, the better you get.'],
    keywords: ['the more', 'practice', 'the better', 'become'],
    point: 'the+比較級 ~, the+比較級 …=~すればするほど…。',
    hint: 'The more ..., the better ...',
  },
  {
    id: 'c4-03',
    level: 4,
    japanese: '会議に遅れないよう、私は早く家を出ました。',
    modelAnswers: [
      'I left home early so as not to be late for the meeting.',
      'I left home early so that I would not be late for the meeting.',
    ],
    keywords: ['left home', 'early', 'late for', 'meeting'],
    point: '目的のso as (not) to / so that。be late for ~=~に遅れる。',
    hint: 'so as not to be late for ...',
  },
  {
    id: 'c4-04',
    level: 4,
    japanese: '私はその会議に出席する予定です。',
    modelAnswers: ['I am supposed to attend the meeting.', 'I am going to attend the meeting.'],
    keywords: ['i am', 'attend', 'meeting'],
    point: 'be supposed to / be going to=~する予定だ。attend=出席する。',
    hint: 'be supposed to attend ...',
  },
];

export const BOSS_COMPOSITION_COUNT = 3; // ボス戦で出題する和文英訳の数
export const COMPOSITION_PASS_SCORE = 60; // 1問の合格ライン
export const BOSS_COMPOSITION_PASS_AVG = 60; // 平均この点以上でボス撃破

export function compositionsForLevel(level: StageLevel): CompositionPrompt[] {
  return COMPOSITIONS.filter((c) => c.level === level);
}
