// Ranks, bottom to top of the ladder (progression.md). The rank after chapter n is RANKS[n].
export const RANKS = [
  'Trainee',
  'Assistant',
  'Junior',
  'Consultant',
  'Senior',
  'Lead',
  'Certified',
] as const
export type Rank = (typeof RANKS)[number]

/** Title shown at the promotion ceremony, by the rank reached. */
export const RANK_TITLE: Record<Rank, { en: string; ja: string }> = {
  Trainee: { en: 'Trainee Consultant', ja: '見習いコンサルタント' },
  Assistant: { en: 'Assistant Consultant', ja: 'アシスタントコンサルタント' },
  Junior: { en: 'Junior Consultant', ja: 'ジュニアコンサルタント' },
  Consultant: { en: 'Consultant', ja: 'コンサルタント' },
  Senior: { en: 'Senior Consultant', ja: 'シニアコンサルタント' },
  Lead: { en: 'Lead Consultant', ja: 'リードコンサルタント' },
  Certified: { en: 'Certified Career Consultant', ja: '認定キャリアコンサルタント' },
}
