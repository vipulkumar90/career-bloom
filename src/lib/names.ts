import { DEFAULT_NAMES, useProfile } from '../store/profile'

/** Fills {{player}} {{companion}} {{town}} {{office}} in content text from the profile. */
export function useNames() {
  const p = useProfile()
  const names: Record<string, string> = {
    player: p.displayName || 'You',
    companion: p.companionName || DEFAULT_NAMES.companion,
    town: p.townName || DEFAULT_NAMES.town,
    office: p.officeName || DEFAULT_NAMES.office,
  }
  const fill = (s: string) => s.replace(/\{\{(\w+)\}\}/g, (m, k: string) => names[k] ?? m)
  return { fill, names }
}
