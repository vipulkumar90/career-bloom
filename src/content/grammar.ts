// Kind JA explanations shown on a wrong check, keyed by grammarTag (written by the planner: native read needed).
export const EXPLAIN_JA: Record<string, string> = {
  'there-is-are': '1つのものには There is、2つ以上には There are を使うよ。',
  'be-verb': 'ものの様子を言うときは「A is B」の形だよ。',
  'plural-s': '2つ以上のものには、名前の最後に s をつけるよ。',
  'frequency-adverb': 'usually（ふつう）は、do you の後ろ、動詞の前に置くよ。',
  'wh-question': '疑問詞（What / How）のあとは、do you ＋ 動詞 の順番だよ。',
  imperative: 'お願いや指示は、動詞から始めるよ。Tell me ～。',
  'yes-no-question':
    'Do you のあとの動詞には s をつけないよ。Yes/No で答えられる質問は Do で始めるよ。',
  'feel-adjective-because': '「You feel ＋ 気持ちの言葉」、理由は because で続けるよ。',
  'preposition-place': '場所の「～で」は at を使うよ。at work（職場で）。',
  'present-simple-vs-continuous':
    'いつもの習慣は現在形、今ちょうどやっていることは am/is/are ＋ ～ing だよ。',
  'like-ing': 'like のあとは ～ing の形にするよ。like talking。',
  'subject-verb-agreement': '主語が he / she / 名前のときは、動詞に s をつけるよ。',
  'can-could-request': 'can のあとの動詞は、s も ing もつけない原形だよ。',
  'past-simple':
    '過去のことは動詞を過去形にするよ。went や saw のように形が変わる動詞もあるよ。Did you のあとは原形だよ。',
  'comparative-superlative':
    '2つを比べるときは -er / more ＋ than、いちばんは the -est / the most だよ。',
  'good-at-ing': 'be good at や enjoy のあとは、～ing の形にするよ。',
  'can-could-ability': '今できることは can、昔できたことは could。どちらもあとの動詞は原形だよ。',
  'present-perfect':
    '今につながる経験や続いていることは have / has ＋ 過去分詞。期間は for、始まりは since。「一度も〜ない」は never、「もう／まだ」は already / yet だよ。',
  'going-to': 'もう決めている予定は am / is / are going to ＋ 動詞の原形だよ。',
  'have-to': '「しなければならない」は have to、「しなくてもいい」は don’t have to だよ。',
  'too-much-enough':
    '多すぎるときは too much / too many、足りないときは not enough を名詞の前に置くよ。',
  passive: '「～される」は be動詞 ＋ 過去分詞。だれがするかは by で言うよ。',
  'modal-prediction': 'これからの予想は will、自信がないときは might / may。あとの動詞は原形だよ。',
  'need-to': '必要なことは need to ＋ 動詞の原形だよ。',
  'conditional-1': 'ありそうな「もし」は If ＋ 現在形, will ＋ 原形だよ。',
  'conditional-2': '想像の「もし」は If ＋ 過去形, would ＋ 原形だよ。',
  'should-could-advice': 'アドバイスは should、選択肢は could。あとの動詞は原形だよ。',
  'verb-to-infinitive': 'decide / plan / want のあとは to ＋ 動詞の原形だよ。',
  'relative-clause': '人を説明するときは who、ものは which を使ってつなぐよ。',
  'past-continuous':
    'そのときしていた途中のことは was / were ＋ ～ing、とつぜん起きたことは過去形だよ。',
  'present-perfect-continuous':
    '前から今までずっと続けていることは have / has been ＋ ～ing だよ。',
  'reported-speech':
    '人が言ったことを伝えるときは、You said (that) ... のあとの動詞をひとつ過去にするよ。',
  wish: '今とちがう願いは I wish ＋ 過去形で言うよ。',
}
export const explainFor = (tag: string) => EXPLAIN_JA[tag] ?? 'もう一度、文の形を見てみよう。'
