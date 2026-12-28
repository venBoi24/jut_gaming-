import { describe, expect, it } from 'vitest'
import { matchesAdminUserSearch } from '../../supabase/functions/_shared/admin-user-search'

const user = {
  full_name: 'Jordan Lee',
  username: 'jordanplays',
  email: 'player.one@example.test',
}

describe('matchesAdminUserSearch', () => {
  it('matches usernames with or without the display @ prefix', () => {
    expect(matchesAdminUserSearch(user, 'jordanplays')).toBe(true)
    expect(matchesAdminUserSearch(user, '@jordanplays')).toBe(true)
    expect(matchesAdminUserSearch(user, '@JORDAN')).toBe(true)
  })

  it('continues matching names and email addresses', () => {
    expect(matchesAdminUserSearch(user, 'jordan lee')).toBe(true)
    expect(matchesAdminUserSearch(user, 'player.one@example.test')).toBe(true)
  })

  it('does not treat a lone @ as an empty search', () => {
    expect(matchesAdminUserSearch(user, '@')).toBe(false)
  })
})
