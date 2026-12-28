import type { Chapter } from '../types'
import { bonus } from './bonus'
import { c3l1 } from './c3-l1'
import { c3l2 } from './c3-l2'
import { c3l3 } from './c3-l3'
import { c3l4 } from './c3-l4'
import { c3l5 } from './c3-l5'
import { c3l6 } from './c3-l6'
import { c3l7 } from './c3-l7'
import { c3l8 } from './c3-l8'

export const chapter3: Chapter = {
  n: 3,
  island: 'Tidepool Harbor',
  segmentGoals: [
    'マーロさんの相談に出てくることばを確認しよう。',
    '役割と時間についての質問を、声に出そう。',
    '虹をいっしょに見ながら、マーロさんの話を聴こう。',
    'マーロさんの相談メモを、英語でまとめよう。',
  ],
  unlocks: [
    '肩書きから「ジュニア」がとれて、一人前の「コンサルタント」になった。',
    'オフィスに、いすを丸く並べた「グループセッションの部屋」ができた。',
    '次の島サーキット・グローブへの橋がかかった。',
  ],
  lessons: [c3l1, c3l2, c3l3, c3l4, c3l5, c3l6, c3l7, c3l8],
  bonus,
}
