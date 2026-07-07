import type { Question } from '../types';

// レベル2: 中学2年生相当 (過去形・未来形・助動詞・比較・不定詞/動名詞・接続詞)
export const LEVEL2_QUESTIONS: Question[] = [
  // --- 語彙 ---
  { id: 'l2-v-01', level: 2, category: 'vocab', prompt: '「昨日」を表す英単語はどれ？', choices: ['yesterday', 'today', 'tomorrow', 'tonight'], answerIndex: 0, explanation: 'yesterday=昨日。today=今日、tomorrow=明日。' },
  { id: 'l2-v-02', level: 2, category: 'vocab', prompt: '「旅行」を表す英単語はどれ？', choices: ['trip', 'track', 'trick', 'truck'], answerIndex: 0, explanation: 'trip=旅行。track=線路、trick=いたずら、truck=トラック。' },
  { id: 'l2-v-03', level: 2, category: 'vocab', prompt: '「難しい」を表す英単語はどれ？', choices: ['difficult', 'easy', 'simple', 'light'], answerIndex: 0, explanation: 'difficult=難しい。easy=簡単な。' },
  { id: 'l2-v-04', level: 2, category: 'vocab', prompt: '「約束」を表す英単語はどれ？', choices: ['promise', 'present', 'problem', 'process'], answerIndex: 0, explanation: 'promise=約束。present=プレゼント、problem=問題。' },
  { id: 'l2-v-05', level: 2, category: 'vocab', prompt: '「必要な」を表す英単語はどれ？', choices: ['necessary', 'nervous', 'natural', 'normal'], answerIndex: 0, explanation: 'necessary=必要な。nervous=緊張した。' },
  { id: 'l2-v-06', level: 2, category: 'vocab', prompt: '「経験」を表す英単語はどれ？', choices: ['experience', 'expensive', 'express', 'explain'], answerIndex: 0, explanation: 'experience=経験。expensive=高価な、explain=説明する。' },
  { id: 'l2-v-07', level: 2, category: 'vocab', prompt: '「決める」を表す英単語はどれ？', choices: ['decide', 'design', 'desire', 'describe'], answerIndex: 0, explanation: 'decide=決める。design=設計する。' },
  { id: 'l2-v-08', level: 2, category: 'vocab', prompt: '「準備する」を表す英単語はどれ？', choices: ['prepare', 'repair', 'present', 'protect'], answerIndex: 0, explanation: 'prepare=準備する。repair=修理する。' },
  { id: 'l2-v-09', level: 2, category: 'vocab', prompt: '「危険な」を表す英単語はどれ？', choices: ['dangerous', 'delicious', 'different', 'difficult'], answerIndex: 0, explanation: 'dangerous=危険な。delicious=美味しい。' },
  { id: 'l2-v-10', level: 2, category: 'vocab', prompt: '「到着する」を表す英単語はどれ？', choices: ['arrive', 'arrange', 'agree', 'allow'], answerIndex: 0, explanation: 'arrive=到着する。arrange=手配する、agree=同意する。' },

  // --- 文法 ---
  { id: 'l2-g-01', level: 2, category: 'grammar', prompt: 'I ___ soccer yesterday.', choices: ['played', 'play', 'plays', 'playing'], answerIndex: 0, explanation: 'yesterdayがあるので過去形playedを使う。' },
  { id: 'l2-g-02', level: 2, category: 'grammar', prompt: 'She ___ to Tokyo last year.', choices: ['went', 'go', 'goes', 'going'], answerIndex: 0, explanation: 'goの過去形はwent。last yearで過去の文とわかる。' },
  { id: 'l2-g-03', level: 2, category: 'grammar', prompt: 'We ___ study English tomorrow.', choices: ['will', 'are', 'do', 'did'], answerIndex: 0, explanation: '未来の予定はwill+動詞の原形。' },
  { id: 'l2-g-04', level: 2, category: 'grammar', prompt: 'He is going ___ visit his grandmother.', choices: ['to', 'for', 'at', 'with'], answerIndex: 0, explanation: 'be going to ~=「〜するつもりだ」。' },
  { id: 'l2-g-05', level: 2, category: 'grammar', prompt: 'You ___ finish your homework before dinner.', choices: ['must', 'may', 'can', 'will'], answerIndex: 0, explanation: 'must=「〜しなければならない」という義務を表す。' },
  { id: 'l2-g-06', level: 2, category: 'grammar', prompt: 'This book is ___ than that one.', choices: ['more interesting', 'interesting', 'most interesting', 'interestinger'], answerIndex: 0, explanation: '長い形容詞の比較級はmoreを前に置く。' },
  { id: 'l2-g-07', level: 2, category: 'grammar', prompt: 'That is the ___ mountain in Japan.', choices: ['highest', 'higher', 'high', 'most high'], answerIndex: 0, explanation: '「一番〜」は最上級。highはhighestになる。' },
  { id: 'l2-g-08', level: 2, category: 'grammar', prompt: 'I like ___ soccer.', choices: ['playing', 'play', 'played', 'to played'], answerIndex: 0, explanation: 'likeの後は動名詞(-ing)か不定詞。ここは選択肢よりplaying。' },
  { id: 'l2-g-09', level: 2, category: 'grammar', prompt: 'I want ___ a doctor.', choices: ['to be', 'being', 'be', 'been'], answerIndex: 0, explanation: 'want to ~=「〜したい」の不定詞。' },
  { id: 'l2-g-10', level: 2, category: 'grammar', prompt: '___ it was raining, we went out.', choices: ['Although', 'Because', 'So', 'And'], answerIndex: 0, explanation: 'Although=「〜だけれども」逆接の接続詞。' },

  // --- 熟語・会話表現 ---
  { id: 'l2-p-01', level: 2, category: 'phrase', prompt: '「〜するつもりだ」を表す表現はどれ？', choices: ['be going to', 'be about to', 'be used to', 'be able to'], answerIndex: 0, explanation: 'be going to ~=「〜するつもりだ」。' },
  { id: 'l2-p-02', level: 2, category: 'phrase', prompt: '「〜が得意だ」を表す表現はどれ？', choices: ['be good at', 'be good for', 'be good to', 'be good with'], answerIndex: 0, explanation: 'be good at ~=「〜が得意だ」。' },
  { id: 'l2-p-03', level: 2, category: 'phrase', prompt: '「〜してくれてありがとう」を表す表現はどれ？', choices: ['Thank you for -ing', 'Thank you to', 'Thank you at', 'Thank you on'], answerIndex: 0, explanation: 'Thank you for -ing=「〜してくれてありがとう」。' },
  { id: 'l2-p-04', level: 2, category: 'phrase', prompt: '「〜のように見える」を表す表現はどれ？', choices: ['look like', 'look at', 'look for', 'look after'], answerIndex: 0, explanation: 'look like ~=「〜のように見える」。' },
  { id: 'l2-p-05', level: 2, category: 'phrase', prompt: '「〜の世話をする」を表す表現はどれ？', choices: ['take care of', 'take away', 'take off', 'take out'], answerIndex: 0, explanation: 'take care of ~=「〜の世話をする」。' },
  { id: 'l2-p-06', level: 2, category: 'phrase', prompt: '「〜を待つ」を表す表現はどれ？', choices: ['wait for', 'wait on', 'wait to', 'wait at'], answerIndex: 0, explanation: 'wait for ~=「〜を待つ」。' },
  { id: 'l2-p-07', level: 2, category: 'phrase', prompt: '「〜に到着する」(場所)を表す表現はどれ？', choices: ['arrive at', 'arrive to', 'arrive on', 'arrive for'], answerIndex: 0, explanation: '狭い場所にはarrive at、広い場所にはarrive inを使う。' },
  { id: 'l2-p-08', level: 2, category: 'phrase', prompt: '「〜に興味がある」を表す表現はどれ？', choices: ['be interested in', 'be interested at', 'be interested for', 'be interested to'], answerIndex: 0, explanation: 'be interested in ~=「〜に興味がある」。' },
  { id: 'l2-p-09', level: 2, category: 'phrase', prompt: '「〜のおかげで」を表す表現はどれ？', choices: ['thanks to', 'thanks for', 'thanks at', 'thanks with'], answerIndex: 0, explanation: 'thanks to ~=「〜のおかげで」。' },
  { id: 'l2-p-10', level: 2, category: 'phrase', prompt: '「例えば」を表す表現はどれ？', choices: ['for example', 'for all', 'for now', 'for sure'], answerIndex: 0, explanation: 'for example=「例えば」。' },
];
