import { beforeEach, describe, expect, it } from 'vitest'
import { DEFAULT_NAMES, useProfile } from './profile'

describe('profile names', () => {
  beforeEach(() => useProfile.setState({ displayName: '', onboarded: false }))

  it('starts with the default suggestions', () => {
    const s = useProfile.getState()
    expect(s.companionName).toBe(DEFAULT_NAMES.companion)
    expect(s.townName).toBe(DEFAULT_NAMES.town)
    expect(s.officeName).toBe(DEFAULT_NAMES.office)
  })

  it('falls back to the default when a name is cleared, and trims', () => {
    useProfile.getState().save({ companionName: '   ', townName: '  Hinata  ' })
    const s = useProfile.getState()
    expect(s.companionName).toBe(DEFAULT_NAMES.companion)
    expect(s.townName).toBe('Hinata')
  })

  it('keeps the old display name when the input is empty', () => {
    useProfile.getState().save({ displayName: 'Mina' })
    useProfile.getState().save({ displayName: '  ' })
    expect(useProfile.getState().displayName).toBe('Mina')
  })

  it('finishOnboarding marks onboarded', () => {
    useProfile.getState().finishOnboarding({
      displayName: 'Mina',
      companionName: 'Pip',
      townName: 'Mossbrook',
      officeName: 'Bloom Career Office',
    })
    expect(useProfile.getState().onboarded).toBe(true)
    expect(useProfile.getState().companionName).toBe('Pip')
  })
})
