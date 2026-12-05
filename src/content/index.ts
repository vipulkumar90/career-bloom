import type { LessonContent } from './types'
import { c1l1 } from './ch1/c1-l1'
import { c1l2 } from './ch1/c1-l2'

// Lessons whose content is written. The rest show "coming soon" in the player.
const CONTENT: Record<string, LessonContent> = { 'c1-l1': c1l1, 'c1-l2': c1l2 }

export const getLesson = (id: string): LessonContent | undefined => CONTENT[id]
export { LESSONS, lessonMeta } from './lessons'
export type * from './types'
