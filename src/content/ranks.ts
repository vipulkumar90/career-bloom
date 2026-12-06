// Ranks, bottom to top of the ladder (progression.md).
export const RANKS = ['Trainee', 'Junior', 'Associate', 'Senior', 'Certified'] as const
export type Rank = (typeof RANKS)[number]

/** Title shown at the promotion ceremony, by the rank reached. */
export const RANK_TITLE: Record<Rank, { en: string; ja: string }> = {
  Trainee: { en: 'Trainee Consultant', ja: '見習いコンサルタント' },
  Junior: { en: 'Assistant Consultant', ja: 'アシスタントコンサルタント' },
  Associate: { en: 'Junior Consultant', ja: 'ジュニアコンサルタント' },
  Senior: { en: 'Consultant', ja: 'コンサルタント' },
  Certified: { en: 'Certified Career Consultant', ja: '認定キャリアコンサルタント' },
}
