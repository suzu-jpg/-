import type { Question } from '../types';

// 中学・高校文法の網羅的な追加問題。
// レベル1〜2=中学前半、レベル3=中学後半、レベル4=高校範囲。
// 選択肢0が正解(表示時シャッフル)。

// ---- レベル1: 中学前半の文法 ----
export const GRAMMAR_LEVEL1: Question[] = [
  { id: 'g1-01', level: 1, category: 'grammar', prompt: 'This ___ my father.', choices: ['is', 'are', 'am', 'be'], answerIndex: 0, explanation: '単数の主語Thisにはis。' },
  { id: 'g1-02', level: 1, category: 'grammar', prompt: 'These ___ my books.', choices: ['are', 'is', 'am', 'be'], answerIndex: 0, explanation: '複数の主語Theseにはare。' },
  { id: 'g1-03', level: 1, category: 'grammar', prompt: 'I ___ from Japan.', choices: ['am', 'is', 'are', 'be'], answerIndex: 0, explanation: '主語Iのbe動詞はam。' },
  { id: 'g1-04', level: 1, category: 'grammar', prompt: '___ is a pen. (それはペンです)', choices: ['It', 'They', 'These', 'You'], answerIndex: 0, explanation: '「それは」はIt。' },
  { id: 'g1-05', level: 1, category: 'grammar', prompt: 'She has a cat. ___ cat is white.', choices: ['Her', 'She', 'Hers', 'His'], answerIndex: 0, explanation: '「彼女の」はHer(所有格)。' },
  { id: 'g1-06', level: 1, category: 'grammar', prompt: 'I know ___. (私は彼を知っている)', choices: ['him', 'he', 'his', 'himself'], answerIndex: 0, explanation: '動詞の目的語には目的格him。' },
  { id: 'g1-07', level: 1, category: 'grammar', prompt: 'We ___ not busy today.', choices: ['are', 'is', 'am', 'do'], answerIndex: 0, explanation: 'Weのbe動詞はare。否定はare not。' },
  { id: 'g1-08', level: 1, category: 'grammar', prompt: '___ she a student? — Yes, she is.', choices: ['Is', 'Are', 'Do', 'Does'], answerIndex: 0, explanation: 'be動詞の疑問文はbe動詞で始める。sheはIs。' },
  { id: 'g1-09', level: 1, category: 'grammar', prompt: 'Tom and I ___ good friends.', choices: ['are', 'is', 'am', 'be'], answerIndex: 0, explanation: 'Tom and I=複数なのでare。' },
  { id: 'g1-10', level: 1, category: 'grammar', prompt: 'How many ___ do you have?', choices: ['pens', 'pen', 'a pen', 'pens\''], answerIndex: 0, explanation: 'How many の後は複数形の名詞。' },
];

// ---- レベル2: 中学2年の文法 ----
export const GRAMMAR_LEVEL2: Question[] = [
  { id: 'g2-01', level: 2, category: 'grammar', prompt: 'He is ___ than his brother.', choices: ['taller', 'tall', 'tallest', 'more tall'], answerIndex: 0, explanation: '比較級はtall→taller。than=~より。' },
  { id: 'g2-02', level: 2, category: 'grammar', prompt: 'Tokyo is one of the ___ cities in the world.', choices: ['biggest', 'bigger', 'big', 'most big'], answerIndex: 0, explanation: 'one of the 最上級 複数名詞。big→biggest。' },
  { id: 'g2-03', level: 2, category: 'grammar', prompt: 'This bag is ___ expensive as that one.', choices: ['as', 'so', 'than', 'more'], answerIndex: 0, explanation: 'as ~ as …=…と同じくらい~。' },
  { id: 'g2-04', level: 2, category: 'grammar', prompt: 'I was ___ TV when he came.', choices: ['watching', 'watch', 'watched', 'watches'], answerIndex: 0, explanation: '過去進行形 was/were+-ing。' },
  { id: 'g2-05', level: 2, category: 'grammar', prompt: 'It ___ raining then.', choices: ['was', 'were', 'is', 'be'], answerIndex: 0, explanation: 'It(単数)の過去進行形はwas -ing。' },
  { id: 'g2-06', level: 2, category: 'grammar', prompt: 'I have to ___ my homework.', choices: ['do', 'did', 'done', 'doing'], answerIndex: 0, explanation: 'have to の後は動詞の原形。' },
  { id: 'g2-07', level: 2, category: 'grammar', prompt: 'You ___ not run here. (走ってはいけない)', choices: ['must', 'may', 'will', 'can'], answerIndex: 0, explanation: 'must not=~してはいけない(禁止)。' },
  { id: 'g2-08', level: 2, category: 'grammar', prompt: '___ I open the window? — Sure.', choices: ['May', 'Am', 'Do', 'Was'], answerIndex: 0, explanation: 'May I ~?=~してもよいですか(許可)。' },
  { id: 'g2-09', level: 2, category: 'grammar', prompt: 'I will call you when I ___ home.', choices: ['get', 'will get', 'got', 'getting'], answerIndex: 0, explanation: '時を表すwhen節の中は未来でも現在形。' },
  { id: 'g2-10', level: 2, category: 'grammar', prompt: 'There ___ some milk in the glass.', choices: ['is', 'are', 'have', 'has'], answerIndex: 0, explanation: 'milkは数えられない名詞→単数扱いでis。' },
  { id: 'g2-11', level: 2, category: 'grammar', prompt: 'He gave ___ a present. (私に)', choices: ['me', 'I', 'my', 'mine'], answerIndex: 0, explanation: 'give+人(目的格)+物。「私に」はme。' },
  { id: 'g2-12', level: 2, category: 'grammar', prompt: 'It is important ___ study English.', choices: ['to', 'for', 'of', 'at'], answerIndex: 0, explanation: 'It is ... to do の不定詞。' },
];

// ---- レベル3: 中学3年の文法 ----
export const GRAMMAR_LEVEL3: Question[] = [
  { id: 'g3-01', level: 3, category: 'grammar', prompt: 'English ___ spoken in many countries.', choices: ['is', 'does', 'has', 'are'], answerIndex: 0, explanation: '受動態 be+過去分詞。Englishは単数でis spoken。' },
  { id: 'g3-02', level: 3, category: 'grammar', prompt: 'This temple ___ built 500 years ago.', choices: ['was', 'is', 'has', 'were'], answerIndex: 0, explanation: '過去の受動態was built。ago=過去。' },
  { id: 'g3-03', level: 3, category: 'grammar', prompt: 'I have ___ my key. I can\'t find it.', choices: ['lost', 'lose', 'losing', 'loses'], answerIndex: 0, explanation: '現在完了(結果)have+過去分詞。lose→lost。' },
  { id: 'g3-04', level: 3, category: 'grammar', prompt: 'She has lived here ___ 2010.', choices: ['since', 'for', 'from', 'in'], answerIndex: 0, explanation: 'since+過去の一点=~以来。for+期間。' },
  { id: 'g3-05', level: 3, category: 'grammar', prompt: 'Have you ___ finished lunch? — Yes.', choices: ['already', 'yet', 'ever', 'still'], answerIndex: 0, explanation: '肯定文の完了はalready(もう)。疑問/否定はyet。' },
  { id: 'g3-06', level: 3, category: 'grammar', prompt: 'I want something cold ___ drink.', choices: ['to', 'for', 'at', 'of'], answerIndex: 0, explanation: '形容詞用法の不定詞 something to drink=飲むもの。' },
  { id: 'g3-07', level: 3, category: 'grammar', prompt: 'He told me ___ open the door.', choices: ['to', 'for', 'at', 'that'], answerIndex: 0, explanation: 'tell+人+to do=人に~するよう言う。' },
  { id: 'g3-08', level: 3, category: 'grammar', prompt: 'This is the house ___ has a red roof.', choices: ['which', 'who', 'whom', 'what'], answerIndex: 0, explanation: '先行詞が物(house)で主格の関係代名詞which/that。' },
  { id: 'g3-09', level: 3, category: 'grammar', prompt: 'The man ___ I met was kind.', choices: ['whom', 'which', 'whose', 'what'], answerIndex: 0, explanation: '先行詞が人で目的格→whom(またはthat/省略)。' },
  { id: 'g3-10', level: 3, category: 'grammar', prompt: 'I know a girl ___ father is a doctor.', choices: ['whose', 'who', 'which', 'whom'], answerIndex: 0, explanation: '所有格の関係代名詞whose(~の)。' },
  { id: 'g3-11', level: 3, category: 'grammar', prompt: 'The letter ___ in English is from Tom.', choices: ['written', 'writing', 'write', 'wrote'], answerIndex: 0, explanation: '過去分詞writtenが後ろからletterを修飾(~された)。' },
  { id: 'g3-12', level: 3, category: 'grammar', prompt: 'Do you know ___ this is?', choices: ['what', 'that', 'which', 'how'], answerIndex: 0, explanation: '間接疑問「これが何か」= what this is。' },
  { id: 'g3-13', level: 3, category: 'grammar', prompt: 'Playing tennis ___ fun.', choices: ['is', 'are', 'be', 'do'], answerIndex: 0, explanation: '動名詞主語は単数扱い→is。' },
  { id: 'g3-14', level: 3, category: 'grammar', prompt: 'He is good at ___ pictures.', choices: ['drawing', 'draw', 'drew', 'to draw'], answerIndex: 0, explanation: '前置詞atの後は動名詞-ing。' },
  { id: 'g3-15', level: 3, category: 'grammar', prompt: 'She looks ___ today.', choices: ['happy', 'happily', 'happiness', 'to happy'], answerIndex: 0, explanation: 'look+形容詞=~に見える。happyは形容詞。' },
];

// ---- レベル4: 高校文法 ----
export const GRAMMAR_LEVEL4: Question[] = [
  { id: 'g4-01', level: 4, category: 'grammar', prompt: 'I wish I ___ speak French.', choices: ['could', 'can', 'will', 'am'], answerIndex: 0, explanation: '仮定法 I wish+主語+過去形/could=~できればなあ。' },
  { id: 'g4-02', level: 4, category: 'grammar', prompt: 'If I had known, I ___ have told you.', choices: ['would', 'will', 'can', 'am'], answerIndex: 0, explanation: '仮定法過去完了 If+had+p.p., 主語+would have p.p.。' },
  { id: 'g4-03', level: 4, category: 'grammar', prompt: 'It is time you ___ to bed.', choices: ['went', 'go', 'will go', 'have gone'], answerIndex: 0, explanation: 'It is time+仮定法過去=もう~する時間だ。' },
  { id: 'g4-04', level: 4, category: 'grammar', prompt: '___ from the sky, the earth looks blue.', choices: ['Seen', 'Seeing', 'To see', 'See'], answerIndex: 0, explanation: '受動の分詞構文 Seen=見られると。地球は「見られる」側。' },
  { id: 'g4-05', level: 4, category: 'grammar', prompt: 'The train ___ at 9 has already left.', choices: ['leaving', 'left', 'to leave', 'leaves'], answerIndex: 0, explanation: '現在分詞leavingがtrainを修飾(出発する)。' },
  { id: 'g4-06', level: 4, category: 'grammar', prompt: 'I had my car ___ yesterday.', choices: ['repaired', 'repair', 'repairing', 'to repair'], answerIndex: 0, explanation: 'have+物+過去分詞=~してもらう/される。' },
  { id: 'g4-07', level: 4, category: 'grammar', prompt: 'He is said ___ very rich.', choices: ['to be', 'being', 'be', 'been'], answerIndex: 0, explanation: 'be said to be ~=~だと言われている。' },
  { id: 'g4-08', level: 4, category: 'grammar', prompt: 'Not only he but also I ___ tired.', choices: ['am', 'is', 'are', 'be'], answerIndex: 0, explanation: 'not only A but also B は Bに動詞を合わせる。I→am。' },
  { id: 'g4-09', level: 4, category: 'grammar', prompt: 'Never ___ I seen such a beautiful view.', choices: ['have', 'has', 'do', 'did'], answerIndex: 0, explanation: '否定語(Never)が文頭→倒置。have I seen。' },
  { id: 'g4-10', level: 4, category: 'grammar', prompt: 'It was John ___ broke the window.', choices: ['who', 'which', 'whom', 'what'], answerIndex: 0, explanation: '強調構文 It is ~ that/who …。人を強調→who。' },
  { id: 'g4-11', level: 4, category: 'grammar', prompt: 'He worked hard so ___ to pass the exam.', choices: ['as', 'that', 'for', 'to'], answerIndex: 0, explanation: 'so as to do=~するために(目的)。' },
  { id: 'g4-12', level: 4, category: 'grammar', prompt: 'She is ___ kind that everyone likes her.', choices: ['so', 'such', 'too', 'very'], answerIndex: 0, explanation: 'so+形容詞+that …=とても~なので…。' },
  { id: 'g4-13', level: 4, category: 'grammar', prompt: 'I would rather stay home ___ go out.', choices: ['than', 'then', 'that', 'to'], answerIndex: 0, explanation: 'would rather A than B=BよりむしろAしたい。' },
  { id: 'g4-14', level: 4, category: 'grammar', prompt: 'The house, ___ roof is red, is mine.', choices: ['whose', 'which', 'who', 'that'], answerIndex: 0, explanation: '非制限用法の所有格whose(~の屋根)。' },
  { id: 'g4-15', level: 4, category: 'grammar', prompt: 'No sooner had he arrived ___ it began to rain.', choices: ['than', 'when', 'that', 'then'], answerIndex: 0, explanation: 'No sooner … than ~=…するやいなや~。' },
  { id: 'g4-16', level: 4, category: 'grammar', prompt: 'You must finish it, ___ you like it or not.', choices: ['whether', 'either', 'neither', 'though'], answerIndex: 0, explanation: 'whether ~ or not=~であろうとなかろうと。' },
  { id: 'g4-17', level: 4, category: 'grammar', prompt: '___ hard he tried, he could not win.', choices: ['However', 'Whatever', 'Whenever', 'Wherever'], answerIndex: 0, explanation: 'However+形容詞/副詞=どんなに~でも。' },
  { id: 'g4-18', level: 4, category: 'grammar', prompt: 'The report needs ___.', choices: ['revising', 'to revising', 'revise', 'revised'], answerIndex: 0, explanation: 'need+-ing=~される必要がある(受動的意味)。' },
  { id: 'g4-19', level: 4, category: 'grammar', prompt: 'He must ___ the meeting yesterday.', choices: ['have attended', 'attend', 'attending', 'attended'], answerIndex: 0, explanation: 'must have p.p.=~したにちがいない(過去の推量)。' },
  { id: 'g4-20', level: 4, category: 'grammar', prompt: 'You should ___ told me earlier.', choices: ['have', 'has', 'had', 'having'], answerIndex: 0, explanation: 'should have p.p.=~すべきだったのに(後悔)。' },
];
