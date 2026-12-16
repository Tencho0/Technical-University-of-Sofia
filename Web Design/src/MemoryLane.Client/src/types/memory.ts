export const CATEGORIES = ['Travel', 'Family', 'Friends', 'Achievements', 'EverydayLife'] as const

export type Category = (typeof CATEGORIES)[number]

export const CATEGORY_LABELS: Record<Category, string> = {
  Travel: 'Travel',
  Family: 'Family',
  Friends: 'Friends',
  Achievements: 'Achievements',
  EverydayLife: 'Everyday Life',
}

export interface Memory {
  id: number
  title: string
  description: string
  imageUrl: string
  /** ISO date, e.g. "2024-07-14" */
  memoryDate: string
  location?: string | null
  category: Category
}

/** The fields sent to the API when creating or editing a memory */
export type MemoryInput = Omit<Memory, 'id'>

/** Returns a sorted copy; ISO dates sort correctly as plain strings */
export function sortByDate(memories: Memory[], order: 'newest' | 'oldest'): Memory[] {
  const direction = order === 'newest' ? -1 : 1
  return [...memories].sort((a, b) => direction * a.memoryDate.localeCompare(b.memoryDate))
}

/** "2024-07-14" -> "14 July 2024" (parsed as a local date, so the day never shifts) */
export function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
