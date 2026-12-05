// Ranks, bottom to top of the ladder (progression.md).
export const RANKS = ['Trainee', 'Junior', 'Associate', 'Senior', 'Certified'] as const
export type Rank = (typeof RANKS)[number]
