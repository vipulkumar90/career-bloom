import type { Chapter } from '../types'
import { c1l1 } from './c1-l1'
import { c1l2 } from './c1-l2'
import { c1l3 } from './c1-l3'
import { c1l4 } from './c1-l4'
import { c1l5 } from './c1-l5'
import { c1l6 } from './c1-l6'
import { c1l7 } from './c1-l7'
import { c1l8 } from './c1-l8'

export const chapter1: Chapter = {
  n: 1,
  island: 'Seedling Isle',
  segmentGoals: [
    'ブランブルの相談メモにあることばを確認しよう。',
    'あいさつと自己紹介、相談の始め方を声に出そう。',
    '聴いて、質問して、気持ちを受けとめよう。',
    '相談のまとめを、英語で書こう。',
  ],
  unlocks: [
    '温室のデスクが、ほんもののオフィスの部屋になった。',
    '次の島リバーベンドへの橋がかかった。',
  ],
  lessons: [c1l1, c1l2, c1l3, c1l4, c1l5, c1l6, c1l7, c1l8],
  bonus: [], // Chapter 1 episodes live in ../bonus.ts
}
