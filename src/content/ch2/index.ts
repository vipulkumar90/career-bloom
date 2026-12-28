import type { Chapter } from '../types'
import { bonus } from './bonus'
import { c2l1 } from './c2-l1'
import { c2l2 } from './c2-l2'
import { c2l3 } from './c2-l3'
import { c2l4 } from './c2-l4'
import { c2l5 } from './c2-l5'
import { c2l6 } from './c2-l6'
import { c2l7 } from './c2-l7'
import { c2l8 } from './c2-l8'

export const chapter2: Chapter = {
  n: 2,
  island: 'Riverbend Village',
  segmentGoals: [
    'レンさんの相談に出てくることばを確認しよう。',
    '迎える言葉と、「好き」をさがす質問を声に出そう。',
    '「できる」と「好き」を分けて、レンさんの鏡になろう。',
    'レンさんの相談メモを、英語でまとめよう。',
  ],
  unlocks: [
    'オフィスに、カードと六角形のボードを置いた「自分を知るコーナー」ができた。',
    '次の島タイドプール・ハーバーへの橋がかかった。',
  ],
  lessons: [c2l1, c2l2, c2l3, c2l4, c2l5, c2l6, c2l7, c2l8],
  bonus,
}
