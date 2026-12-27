import type { Chapter, LessonContent } from './types'
import { chapter1 } from './ch1'
import { chapter2 } from './ch2'
import { chapter3 } from './ch3'
import { chapter4 } from './ch4'
import { chapter5 } from './ch5'
import { chapter6 } from './ch6'

export const CHAPTERS: Chapter[] = [
  chapter1,
  chapter2,
  chapter3,
  chapter4,
  chapter5,
  chapter6,
].filter((c) => c.lessons.length > 0)

/** Every lesson in play order. */
export const LESSONS: LessonContent[] = CHAPTERS.flatMap((c) => c.lessons)

export const lessonMeta = (id: string) => LESSONS.find((l) => l.id === id)
export const chapterOf = (lessonId: string) =>
  CHAPTERS.find((c) => c.lessons.some((l) => l.id === lessonId))
/** Session Day: the last lesson of each chapter. */
export const isFinale = (lessonId: string) => chapterOf(lessonId)?.lessons.at(-1)?.id === lessonId
