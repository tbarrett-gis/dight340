import { describe, it, expect } from 'vitest'
import { checkAdd, MAX_PARTY } from './rules.js'

// Only the fields checkAdd uses (id, name).
const squirtle = { id: 7, name: 'squirtle' }
const pikachu = { id: 25, name: 'pikachu' }

describe('checkAdd', () => {
  it('lets the first Pokémon into an empty party', () => {
    expect(checkAdd([], squirtle)).toEqual({ ok: true })
  })

  it('blocks a duplicate and says why', () => {
    const result = checkAdd([squirtle], squirtle)
    expect(result.ok).toBe(false)
    expect(result.reason).toContain('Already in Your Party')
  })

  it('blocks a seventh Pokémon (edge case: exactly full)', () => {
    const fullParty = Array.from({ length: MAX_PARTY }, (_, i) => ({ id: 100 + i, name: `mon${i}` }))
    const result = checkAdd(fullParty, pikachu)
    expect(result.ok).toBe(false)
    expect(result.reason).toContain('Party Full')
  })

  it('allows a sixth Pokémon (one below the limit)', () => {
    const fiveMembers = Array.from({ length: MAX_PARTY - 1 }, (_, i) => ({ id: 100 + i, name: `mon${i}` }))
    expect(checkAdd(fiveMembers, pikachu).ok).toBe(true)
  })
})
