// Chapter 1 lesson order is locked in storyline.md / lessons.md.
export const CH1 = [
  { id: 'c1-l1', title: 'Welcome to the Isles' },
  { id: 'c1-l2', title: 'Opening the Office' },
  { id: 'c1-l3', title: 'First Client' },
  { id: 'c1-l4', title: 'Just Listen' },
  { id: 'c1-l5', title: 'Open the Door', topic: 'オープンクエスチョン' },
  { id: 'c1-l6', title: 'Feelings Garden' },
  { id: 'c1-l7', title: 'The Robot Who Wants a New Job' },
  { id: 'c1-l8', title: 'Session Day' },
] as const

// Ranks, bottom to top of the ladder (progression.md).
export const RANKS = ['Trainee', 'Junior', 'Associate', 'Senior', 'Certified'] as const
