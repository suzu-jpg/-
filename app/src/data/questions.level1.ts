import type { Question } from '../types';

// レベル1: 中学1年生相当 (be動詞・一般動詞・複数形・疑問文・can・命令文・基礎語彙)
export const LEVEL1_QUESTIONS: Question[] = [
  // --- 語彙 ---
  { id: 'l1-v-01', level: 1, category: 'vocab', prompt: '「犬」を表す英単語はどれ？', choices: ['dog', 'cat', 'bird', 'fish'], answerIndex: 0, explanation: 'dog=犬。cat=猫、bird=鳥、fish=魚。' },
  { id: 'l1-v-02', level: 1, category: 'vocab', prompt: '「学校」を表す英単語はどれ？', choices: ['school', 'house', 'shop', 'library'], answerIndex: 0, explanation: 'school=学校。house=家、shop=店、library=図書館。' },
  { id: 'l1-v-03', level: 1, category: 'vocab', prompt: '「月曜日」を表す英単語はどれ？', choices: ['Monday', 'Sunday', 'Friday', 'Tuesday'], answerIndex: 0, explanation: 'Monday=月曜日。曜日の名前は必ず覚えておこう。' },
  { id: 'l1-v-04', level: 1, category: 'vocab', prompt: '「兄・弟」を表す英単語はどれ？', choices: ['brother', 'sister', 'mother', 'father'], answerIndex: 0, explanation: 'brother=兄・弟。sister=姉・妹。' },
  { id: 'l1-v-05', level: 1, category: 'vocab', prompt: '「走る」を表す英単語はどれ？', choices: ['run', 'walk', 'swim', 'jump'], answerIndex: 0, explanation: 'run=走る。walk=歩く、swim=泳ぐ、jump=跳ぶ。' },
  { id: 'l1-v-06', level: 1, category: 'vocab', prompt: '「大きい」を表す英単語はどれ？', choices: ['big', 'small', 'long', 'short'], answerIndex: 0, explanation: 'big=大きい。small=小さい、long=長い、short=短い。' },
  { id: 'l1-v-07', level: 1, category: 'vocab', prompt: '数字の「7」を表す英単語はどれ？', choices: ['seven', 'eight', 'six', 'nine'], answerIndex: 0, explanation: 'seven=7。基本の数字は瞬時に言えるようにしよう。' },
  { id: 'l1-v-08', level: 1, category: 'vocab', prompt: '「朝食」を表す英単語はどれ？', choices: ['breakfast', 'lunch', 'dinner', 'snack'], answerIndex: 0, explanation: 'breakfast=朝食。lunch=昼食、dinner=夕食。' },
  { id: 'l1-v-09', level: 1, category: 'vocab', prompt: '「教室」を表す英単語はどれ？', choices: ['classroom', 'kitchen', 'garden', 'office'], answerIndex: 0, explanation: 'classroom=教室。kitchen=台所、garden=庭、office=事務所。' },
  { id: 'l1-v-10', level: 1, category: 'vocab', prompt: '「〜が好きだ」を表す英単語はどれ？', choices: ['like', 'hate', 'have', 'make'], answerIndex: 0, explanation: 'like=好きだ。hate=嫌う、have=持っている、make=作る。' },

  // --- 文法 ---
  { id: 'l1-g-01', level: 1, category: 'grammar', prompt: 'She ___ a teacher.', choices: ['is', 'are', 'am', 'be'], answerIndex: 0, explanation: '主語が3人称単数(She)のときbe動詞はis。' },
  { id: 'l1-g-02', level: 1, category: 'grammar', prompt: 'They ___ soccer every Sunday.', choices: ['play', 'plays', 'playing', 'played'], answerIndex: 0, explanation: '主語Theyは複数なので一般動詞はsが付かない原形play。' },
  { id: 'l1-g-03', level: 1, category: 'grammar', prompt: '___ you like cats?', choices: ['Do', 'Does', 'Are', 'Is'], answerIndex: 0, explanation: '主語youの一般動詞の疑問文はDoで始める。' },
  { id: 'l1-g-04', level: 1, category: 'grammar', prompt: "He doesn't ___ breakfast.", choices: ['eat', 'eats', 'eating', 'ate'], answerIndex: 0, explanation: "doesn'tの後の動詞は原形になる。" },
  { id: 'l1-g-05', level: 1, category: 'grammar', prompt: 'I have two ___.', choices: ['dogs', 'dog', 'doges', 'dogies'], answerIndex: 0, explanation: '2匹以上なので複数形dogsにする。' },
  { id: 'l1-g-06', level: 1, category: 'grammar', prompt: '___ the window, please.', choices: ['Open', 'Opens', 'Opening', 'Opened'], answerIndex: 0, explanation: '命令文は動詞の原形から始める。' },
  { id: 'l1-g-07', level: 1, category: 'grammar', prompt: 'I ___ swim very well.', choices: ['can', 'is', 'does', 'am'], answerIndex: 0, explanation: '「〜できる」はcan+動詞の原形。' },
  { id: 'l1-g-08', level: 1, category: 'grammar', prompt: 'This is ___ apple.', choices: ['an', 'a', 'the two', 'some'], answerIndex: 0, explanation: '母音(a,i,u,e,o)で始まる単語の前はanを使う。' },
  { id: 'l1-g-09', level: 1, category: 'grammar', prompt: 'There ___ two cats under the table.', choices: ['are', 'is', 'be', 'was'], answerIndex: 0, explanation: 'There is/are ~.は「~がある」。two catsは複数なのでare。' },
  { id: 'l1-g-10', level: 1, category: 'grammar', prompt: 'What time ___ it now?', choices: ['is', 'are', 'do', 'does'], answerIndex: 0, explanation: '時刻を表すitは3人称単数なのでis。' },

  // --- 熟語・会話表現 ---
  { id: 'l1-p-01', level: 1, category: 'phrase', prompt: '「はじめまして」を表す表現はどれ？', choices: ['Nice to meet you', 'See you', 'Excuse me', 'Thank you'], answerIndex: 0, explanation: '初対面のあいさつはNice to meet you.' },
  { id: 'l1-p-02', level: 1, category: 'phrase', prompt: '「ありがとう」を表す表現はどれ？', choices: ['Thank you', 'Sorry', 'Please', 'Excuse me'], answerIndex: 0, explanation: 'お礼はThank you.' },
  { id: 'l1-p-03', level: 1, category: 'phrase', prompt: '「これはいくらですか？」を表す表現はどれ？', choices: ['How much is this?', 'How old are you?', 'What time is it?', 'Where are you?'], answerIndex: 0, explanation: '値段を尋ねるときはHow much ~?を使う。' },
  { id: 'l1-p-04', level: 1, category: 'phrase', prompt: '「お手洗いはどこですか」を表す表現はどれ？', choices: ['Where is the restroom?', 'How are you?', "What's this?", 'Who are you?'], answerIndex: 0, explanation: '場所を尋ねるときはWhere is ~?' },
  { id: 'l1-p-05', level: 1, category: 'phrase', prompt: '「気をつけて」を表す表現はどれ？', choices: ['Take care', 'Take out', 'Take off', 'Take a bath'], answerIndex: 0, explanation: 'Take care=気をつけて、お大事に。' },
  { id: 'l1-p-06', level: 1, category: 'phrase', prompt: '「どういたしまして」を表す表現はどれ？', choices: ["You're welcome", "You're right", "You're late", "You're kind"], answerIndex: 0, explanation: "You're welcome.はお礼への返事。" },
  { id: 'l1-p-07', level: 1, category: 'phrase', prompt: '「もう一度言ってください」を表す表現はどれ？', choices: ['Could you say that again?', 'Could you sit down?', 'Could you stand up?', 'Could you sing a song?'], answerIndex: 0, explanation: '聞き返すときの丁寧な表現。' },
  { id: 'l1-p-08', level: 1, category: 'phrase', prompt: '「わかりました」を表す表現はどれ？', choices: ['I see', 'I saw', 'I sea', 'I seed'], answerIndex: 0, explanation: 'I see.=わかりました、なるほど。' },
  { id: 'l1-p-09', level: 1, category: 'phrase', prompt: '「お先にどうぞ」を表す表現はどれ？', choices: ['After you', 'Before you', 'With you', 'For you'], answerIndex: 0, explanation: 'After you.=お先にどうぞ。' },
  { id: 'l1-p-10', level: 1, category: 'phrase', prompt: '「頑張って」を表す表現はどれ？', choices: ['Good luck', 'Good bye', 'Good night', 'Good job'], answerIndex: 0, explanation: 'Good luck!=頑張って、幸運を。' },
];
