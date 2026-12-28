import type { Chapter } from '../types'
import { BONUS } from './bonus'
import { c4l1 } from './c4-l1'
import { c4l2 } from './c4-l2'
import { c4l3 } from './c4-l3'
import { c4l4 } from './c4-l4'
import { c4l5 } from './c4-l5'
import { c4l6 } from './c4-l6'
import { c4l7 } from './c4-l7'
import { c4l8 } from './c4-l8'

export const chapter4: Chapter = {
  n: 4,
  island: 'Circuit Grove',
  segmentGoals: [
    '変わっていく仕事の言葉を、もう一度確認しよう。',
    '変化とスキルについて話す言い方を、声に出そう。',
    'キビの話を聴いて、次の仕事にも持っていける力を見つけよう。',
    'キビの仕事の変化を、英語でメモにまとめよう。',
  ],
  unlocks: [
    'サーキット・グローブに、相談室の支店デスクが開いた。',
    '支店の入り口で、ギアウェルが案内係としてみんなを迎えてくれる。',
    '次の島ミストピーク・リッジへの橋がかかった。',
  ],
  lessons: [c4l1, c4l2, c4l3, c4l4, c4l5, c4l6, c4l7, c4l8],
  bonus: BONUS,
}
