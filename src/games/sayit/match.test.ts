import { describe, expect, it } from 'vitest'
import { bestMatch, matchScore, normalize, numberToWords } from './match'

describe('normalize', () => {
  it('expands contractions on both sides', () => {
    expect(normalize("I'm a career consultant.", 'target')).toEqual([
      'i',
      'am',
      'a',
      'career',
      'consultant',
    ])
    expect(normalize("I don't like Mondays", 'target')).toEqual([
      'i',
      'do',
      'not',
      'like',
      'mondays',
    ])
  })
  it('turns full-width input into ASCII and numbers into words', () => {
    expect(normalize('Ｈｏｗ ｃａｎ Ｉ ｈｅｌｐ ｙｏｕ ｔｏｄａｙ？', 'heard')).toEqual([
      'how',
      'can',
      'i',
      'help',
      'you',
      'today',
    ])
    expect(normalize('I have 2 questions', 'heard')).toEqual(['i', 'have', 'two', 'questions'])
    expect(normalize('at 10:30', 'heard')).toEqual(['at', 'ten', 'thirty'])
    expect(normalize('the 21st', 'heard')).toEqual(['the', 'twenty', 'first'])
    expect(numberToWords(2026)).toBe(
      'twenty twenty six'.replace('twenty twenty', 'two thousand twenty'),
    )
  })
  it('drops fillers on the heard side only', () => {
    expect(normalize('um tell me more', 'heard')).toEqual(['tell', 'me', 'more'])
  })
})

describe('matchScore: worked examples from games.md 3.6', () => {
  it('1 contraction equals expansion', () =>
    expect(matchScore("I'm a career consultant.", 'I am a career consultant')?.score).toBe(100))
  it('2 near substitution', () =>
    expect(matchScore('I have two questions.', 'I have 2 question')?.score).toBe(88))
  it('3 full-width typed input', () =>
    expect(
      matchScore('How can I help you today?', 'Ｈｏｗ ｃａｎ Ｉ ｈｅｌｐ ｙｏｕ ｔｏｄａｙ？')
        ?.score,
    ).toBe(100))
  it('4 far substitution', () =>
    expect(matchScore('That sounds hard.', 'that sounds heart')?.score).toBe(67))
  it('5 filler dropped, polite extra word', () =>
    expect(matchScore('Tell me more.', 'um tell me more please')?.score).toBe(83))
  it('6 plural near match', () =>
    expect(matchScore("I don't like Mondays.", 'I do not like Monday')?.score).toBe(90))
  it('7 nothing heard is null', () => {
    expect(matchScore('Nice to meet you.', '')).toBeNull()
    expect(matchScore('Nice to meet you.', 'um')).toBeNull()
  })
  it('8 end token trims the heard tail', () =>
    expect(matchScore("Hello, I'm {{player}}.", "hello i'm a oi")?.score).toBe(100))
})

describe('matchScore details', () => {
  it('marks per-word status', () => {
    const r = matchScore('That sounds hard.', 'that sounds heart')!
    expect(r.words.map((w) => w.status)).toEqual(['match', 'match', 'miss'])
  })
  it('a middle token ignores words between its neighbours', () => {
    expect(matchScore('Hello {{player}} welcome', 'hello a oi welcome')?.score).toBe(100)
  })
  it('missing words cost 1 each', () =>
    expect(matchScore('Nice to meet you.', 'nice meet')?.score).toBe(50))
  it('picks the best of alternatives and accepts', () => {
    const r = bestMatch(["I'm from Japan.", 'I am from Japan.'], ['i am from japan', 'um'])!
    expect(r.score).toBe(100)
  })
})
