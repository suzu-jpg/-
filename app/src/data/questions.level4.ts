import type { Question } from '../types';

// レベル4: 高校基礎相当 (仮定法・分詞構文・関係副詞・比較の重要表現・話法・重要熟語)
export const LEVEL4_QUESTIONS: Question[] = [
  // --- 語彙 ---
  { id: 'l4-v-01', level: 4, category: 'vocab', prompt: '「〜を達成する」を表す英単語はどれ？', choices: ['achieve', 'agree', 'allow', 'arrange'], answerIndex: 0, explanation: 'achieve=達成する。agree=同意する。' },
  { id: 'l4-v-02', level: 4, category: 'vocab', prompt: '「重要性」を表す英単語はどれ？', choices: ['importance', 'impression', 'instance', 'incident'], answerIndex: 0, explanation: 'importance=重要性。impression=印象。' },
  { id: 'l4-v-03', level: 4, category: 'vocab', prompt: '「〜を維持する」を表す英単語はどれ？', choices: ['maintain', 'remain', 'contain', 'obtain'], answerIndex: 0, explanation: 'maintain=維持する。remain=残る、contain=含む。' },
  { id: 'l4-v-04', level: 4, category: 'vocab', prompt: '「〜を予測する」を表す英単語はどれ？', choices: ['predict', 'protect', 'prevent', 'present'], answerIndex: 0, explanation: 'predict=予測する。protect=守る、prevent=防ぐ。' },
  { id: 'l4-v-05', level: 4, category: 'vocab', prompt: '「意識」を表す英単語はどれ？', choices: ['awareness', 'wilderness', 'business', 'happiness'], answerIndex: 0, explanation: 'awareness=意識、気づき。' },
  { id: 'l4-v-06', level: 4, category: 'vocab', prompt: '「〜を強調する」を表す英単語はどれ？', choices: ['emphasize', 'organize', 'realize', 'recognize'], answerIndex: 0, explanation: 'emphasize=強調する。' },
  { id: 'l4-v-07', level: 4, category: 'vocab', prompt: '「多様性」を表す英単語はどれ？', choices: ['diversity', 'university', 'curiosity', 'generosity'], answerIndex: 0, explanation: 'diversity=多様性。curiosity=好奇心。' },
  { id: 'l4-v-08', level: 4, category: 'vocab', prompt: '「〜を克服する」を表す英単語はどれ？', choices: ['overcome', 'become', 'welcome', 'income'], answerIndex: 0, explanation: 'overcome=克服する。' },
  { id: 'l4-v-09', level: 4, category: 'vocab', prompt: '「持続可能な」を表す英単語はどれ？', choices: ['sustainable', 'available', 'reasonable', 'comfortable'], answerIndex: 0, explanation: 'sustainable=持続可能な。' },
  { id: 'l4-v-10', level: 4, category: 'vocab', prompt: '「〜と主張する」を表す英単語はどれ？', choices: ['claim', 'complain', 'contain', 'create'], answerIndex: 0, explanation: 'claim=主張する。complain=不満を言う。' },

  // --- 文法 ---
  { id: 'l4-g-01', level: 4, category: 'grammar', prompt: 'If I ___ a bird, I could fly to you.', choices: ['were', 'am', 'was', 'be'], answerIndex: 0, explanation: '仮定法過去ではbe動詞は主語に関わらずwereを使うのが基本。' },
  { id: 'l4-g-02', level: 4, category: 'grammar', prompt: 'If it ___ tomorrow, we will cancel the picnic.', choices: ['rains', 'rained', 'will rain', 'rain'], answerIndex: 0, explanation: '未来のことでもif節の中は現在形で表す。' },
  { id: 'l4-g-03', level: 4, category: 'grammar', prompt: '___ tired, he kept studying.', choices: ['Being', 'Been', 'Be', 'To be'], answerIndex: 0, explanation: '分詞構文。Being tired=「疲れていたけれど」。' },
  { id: 'l4-g-04', level: 4, category: 'grammar', prompt: 'Born in a small town, she ___ never seen the sea.', choices: ['has', 'have', 'had', 'having'], answerIndex: 0, explanation: '主語sheに対応する現在完了はhas。' },
  { id: 'l4-g-05', level: 4, category: 'grammar', prompt: 'This is the town ___ I was born.', choices: ['where', 'which', 'that', 'when'], answerIndex: 0, explanation: '場所を表す先行詞the townには関係副詞whereを使う。' },
  { id: 'l4-g-06', level: 4, category: 'grammar', prompt: 'I remember the day ___ we first met.', choices: ['when', 'where', 'which', 'who'], answerIndex: 0, explanation: '時を表す先行詞the dayには関係副詞whenを使う。' },
  { id: 'l4-g-07', level: 4, category: 'grammar', prompt: 'The more you practice, ___ you become.', choices: ['the better', 'better', 'the best', 'best'], answerIndex: 0, explanation: '「the+比較級 ~, the+比較級 …」=「〜すればするほど…」。' },
  { id: 'l4-g-08', level: 4, category: 'grammar', prompt: 'She is not so much a teacher ___ a friend.', choices: ['as', 'than', 'that', 'for'], answerIndex: 0, explanation: 'not so much A as B=「AというよりむしろB」。' },
  { id: 'l4-g-09', level: 4, category: 'grammar', prompt: 'He said that he ___ tired.', choices: ['was', 'is', 'be', 'were'], answerIndex: 0, explanation: '間接話法では主節が過去形のとき従属節も過去形になる(時制の一致)。' },
  { id: 'l4-g-10', level: 4, category: 'grammar', prompt: 'She asked me ___ I liked English.', choices: ['if', 'that', 'what', 'why'], answerIndex: 0, explanation: 'Yes/No疑問文を間接話法にするときはif(またはwhether)を使う。' },

  // --- 熟語・会話表現 ---
  { id: 'l4-p-01', level: 4, category: 'phrase', prompt: '「〜を楽しみにする」を表す表現はどれ？', choices: ['look forward to', 'look up to', 'look down on', 'look into'], answerIndex: 0, explanation: 'look forward to ~=「〜を楽しみにする」。toの後は名詞か動名詞。' },
  { id: 'l4-p-02', level: 4, category: 'phrase', prompt: '「〜を調べる」を表す表現はどれ？', choices: ['look into', 'look forward to', 'look up to', 'look after'], answerIndex: 0, explanation: 'look into ~=「〜を調べる」。' },
  { id: 'l4-p-03', level: 4, category: 'phrase', prompt: '「〜を尊敬する」を表す表現はどれ？', choices: ['look up to', 'look down on', 'look forward to', 'look into'], answerIndex: 0, explanation: 'look up to ~=「〜を尊敬する」。' },
  { id: 'l4-p-04', level: 4, category: 'phrase', prompt: '「〜を見下す」を表す表現はどれ？', choices: ['look down on', 'look up to', 'look into', 'look after'], answerIndex: 0, explanation: 'look down on ~=「〜を見下す」。' },
  { id: 'l4-p-05', level: 4, category: 'phrase', prompt: '「最終的に〜することになる」を表す表現はどれ？', choices: ['end up -ing', 'give up -ing', 'put up with', 'catch up with'], answerIndex: 0, explanation: 'end up -ing=「最終的に〜することになる」。' },
  { id: 'l4-p-06', level: 4, category: 'phrase', prompt: '「〜を我慢する」を表す表現はどれ？', choices: ['put up with', 'catch up with', 'come up with', 'keep up with'], answerIndex: 0, explanation: 'put up with ~=「〜を我慢する」。' },
  { id: 'l4-p-07', level: 4, category: 'phrase', prompt: '「(アイデアなど)を思いつく」を表す表現はどれ？', choices: ['come up with', 'put up with', 'catch up with', 'keep up with'], answerIndex: 0, explanation: 'come up with ~=「〜を思いつく」。' },
  { id: 'l4-p-08', level: 4, category: 'phrase', prompt: '「(授業などに)ついていく」を表す表現はどれ？', choices: ['keep up with', 'catch up with', 'put up with', 'come up with'], answerIndex: 0, explanation: 'keep up with ~=「〜に遅れずについていく」。' },
  { id: 'l4-p-09', level: 4, category: 'phrase', prompt: '「〜せずにはいられない」を表す表現はどれ？', choices: ["can't help -ing", "can't wait to", "can't stand to", "can't afford to"], answerIndex: 0, explanation: "can't help -ing=「〜せずにはいられない」。" },
  { id: 'l4-p-10', level: 4, category: 'phrase', prompt: '「〜する余裕がある」を表す表現はどれ？', choices: ['can afford to', 'can help to', 'can stand to', 'can wait to'], answerIndex: 0, explanation: 'can afford to ~=「〜する余裕がある」。' },
];
