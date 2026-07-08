import type { Question } from '../types';

// レベル3: 中学3年生相当 (受動態・現在完了・関係代名詞・間接疑問文・分詞・It ... to)
export const LEVEL3_QUESTIONS: Question[] = [
  // --- 語彙 ---
  { id: 'l3-v-01', level: 3, category: 'vocab', prompt: '「発明する」を表す英単語はどれ？', choices: ['invent', 'intend', 'insist', 'include'], answerIndex: 0, explanation: 'invent=発明する。intend=意図する。' },
  { id: 'l3-v-02', level: 3, category: 'vocab', prompt: '「環境」を表す英単語はどれ？', choices: ['environment', 'equipment', 'enjoyment', 'employment'], answerIndex: 0, explanation: 'environment=環境。equipment=設備。' },
  { id: 'l3-v-03', level: 3, category: 'vocab', prompt: '「解決する」を表す英単語はどれ？', choices: ['solve', 'save', 'serve', 'share'], answerIndex: 0, explanation: 'solve=解決する。save=救う、serve=仕える。' },
  { id: 'l3-v-04', level: 3, category: 'vocab', prompt: '「伝統」を表す英単語はどれ？', choices: ['tradition', 'translation', 'transportation', 'traffic'], answerIndex: 0, explanation: 'tradition=伝統。translation=翻訳。' },
  { id: 'l3-v-05', level: 3, category: 'vocab', prompt: '「影響」を表す英単語はどれ？', choices: ['influence', 'instance', 'insurance', 'instrument'], answerIndex: 0, explanation: 'influence=影響。instance=例。' },
  { id: 'l3-v-06', level: 3, category: 'vocab', prompt: '「発見する」を表す英単語はどれ？', choices: ['discover', 'discuss', 'disturb', 'disappear'], answerIndex: 0, explanation: 'discover=発見する。discuss=議論する。' },
  { id: 'l3-v-07', level: 3, category: 'vocab', prompt: '「比較する」を表す英単語はどれ？', choices: ['compare', 'complete', 'compete', 'complain'], answerIndex: 0, explanation: 'compare=比較する。complete=完成させる。' },
  { id: 'l3-v-08', level: 3, category: 'vocab', prompt: '「〜を含む」を表す英単語はどれ？', choices: ['include', 'increase', 'improve', 'impress'], answerIndex: 0, explanation: 'include=含む。increase=増加する。' },
  { id: 'l3-v-09', level: 3, category: 'vocab', prompt: '「文化」を表す英単語はどれ？', choices: ['culture', 'capture', 'creature', 'century'], answerIndex: 0, explanation: 'culture=文化。creature=生き物、century=世紀。' },
  { id: 'l3-v-10', level: 3, category: 'vocab', prompt: '「表現する」を表す英単語はどれ？', choices: ['express', 'explain', 'expect', 'explore'], answerIndex: 0, explanation: 'express=表現する。explain=説明する。' },

  // --- 文法 ---
  { id: 'l3-g-01', level: 3, category: 'grammar', prompt: 'This room is ___ every day.', choices: ['cleaned', 'cleaning', 'clean', 'cleans'], answerIndex: 0, explanation: '受動態は be動詞+過去分詞。is cleaned=「掃除される」。' },
  { id: 'l3-g-02', level: 3, category: 'grammar', prompt: 'The letter ___ written by Mike yesterday.', choices: ['was', 'is', 'has been', 'were'], answerIndex: 0, explanation: 'yesterdayがあるので過去の受動態was written。' },
  { id: 'l3-g-03', level: 3, category: 'grammar', prompt: 'I ___ just finished my homework.', choices: ['have', 'has', 'had', 'am'], answerIndex: 0, explanation: '主語Iの現在完了はhave+過去分詞。' },
  { id: 'l3-g-04', level: 3, category: 'grammar', prompt: 'She has ___ to Kyoto twice.', choices: ['been', 'go', 'went', 'going'], answerIndex: 0, explanation: 'have been to ~=「〜に行ったことがある」(経験)。' },
  { id: 'l3-g-05', level: 3, category: 'grammar', prompt: 'This is the book ___ I bought yesterday.', choices: ['that', 'who', 'whom', 'whose'], answerIndex: 0, explanation: '先行詞がthe book(物)で目的格の関係代名詞はthat/which。' },
  { id: 'l3-g-06', level: 3, category: 'grammar', prompt: 'The girl ___ is singing over there is my sister.', choices: ['who', 'which', 'whose', 'whom'], answerIndex: 0, explanation: '先行詞がthe girl(人)で主格の関係代名詞はwho。' },
  { id: 'l3-g-07', level: 3, category: 'grammar', prompt: 'Do you know ___ he lives?', choices: ['where', 'what', 'that', 'if'], answerIndex: 0, explanation: '間接疑問文。「彼がどこに住んでいるか」=where he lives。' },
  { id: 'l3-g-08', level: 3, category: 'grammar', prompt: "I don't know ___ she is.", choices: ['who', 'what', 'whom', 'whose'], answerIndex: 0, explanation: '「彼女が誰か」を尋ねるのでwho she is。' },
  { id: 'l3-g-09', level: 3, category: 'grammar', prompt: '___ is important to study every day.', choices: ['It', 'This', 'That', 'There'], answerIndex: 0, explanation: '形式主語It ... to ~の構文。It is ... to do=「〜することは…だ」。' },
  { id: 'l3-g-10', level: 3, category: 'grammar', prompt: 'The boy ___ over there is my brother.', choices: ['running', 'run', 'runs', 'ran'], answerIndex: 0, explanation: '現在分詞runningが後ろからThe boyを修飾している。' },

  // --- 熟語・会話表現 ---
  { id: 'l3-p-01', level: 3, category: 'phrase', prompt: '「〜する予定だ」を表す表現はどれ？', choices: ['be supposed to', 'be scared of', 'be proud of', 'be full of'], answerIndex: 0, explanation: 'be supposed to ~=「〜する予定だ、〜することになっている」。' },
  { id: 'l3-p-02', level: 3, category: 'phrase', prompt: '「〜を誇りに思う」を表す表現はどれ？', choices: ['be proud of', 'be afraid of', 'be tired of', 'be full of'], answerIndex: 0, explanation: 'be proud of ~=「〜を誇りに思う」。' },
  { id: 'l3-p-03', level: 3, category: 'phrase', prompt: '「要するに」を表す表現はどれ？', choices: ['in short', 'at first', 'for now', 'at once'], answerIndex: 0, explanation: 'in short=「要するに、つまり」。' },
  { id: 'l3-p-04', level: 3, category: 'phrase', prompt: '「〜のせいで」を表す表現はどれ？', choices: ['because of', 'instead of', 'in front of', 'in spite of'], answerIndex: 0, explanation: 'because of ~=「〜のせいで、〜が原因で」。' },
  { id: 'l3-p-05', level: 3, category: 'phrase', prompt: '「〜にもかかわらず」を表す表現はどれ？', choices: ['in spite of', 'because of', 'instead of', 'in case of'], answerIndex: 0, explanation: 'in spite of ~=「〜にもかかわらず」。' },
  { id: 'l3-p-06', level: 3, category: 'phrase', prompt: '「〜の代わりに」を表す表現はどれ？', choices: ['instead of', 'because of', 'in spite of', 'in front of'], answerIndex: 0, explanation: 'instead of ~=「〜の代わりに」。' },
  { id: 'l3-p-07', level: 3, category: 'phrase', prompt: '「〜し続ける」を表す表現はどれ？', choices: ['keep -ing', 'keep to', 'keep at', 'keep for'], answerIndex: 0, explanation: 'keep -ing=「〜し続ける」。' },
  { id: 'l3-p-08', level: 3, category: 'phrase', prompt: '「ついに、最後は」を表す表現はどれ？', choices: ['at last', 'at once', 'at first', 'at times'], answerIndex: 0, explanation: 'at last=「ついに、とうとう」。' },
  { id: 'l3-p-09', level: 3, category: 'phrase', prompt: '「〜次第である、〜に頼る」を表す表現はどれ？', choices: ['depend on', 'rely at', 'trust on', 'believe at'], answerIndex: 0, explanation: 'depend on ~=「〜次第である、〜に頼る」。' },
  { id: 'l3-p-10', level: 3, category: 'phrase', prompt: '「〜と仲が良い」を表す表現はどれ？', choices: ['get along with', 'get along at', 'get on for', 'get in with'], answerIndex: 0, explanation: 'get along with ~=「〜と仲良くやっていく」。' },
];
