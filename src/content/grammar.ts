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
}
export const explainFor = (tag: string) => EXPLAIN_JA[tag] ?? 'もう一度、文の形を見てみよう。'
