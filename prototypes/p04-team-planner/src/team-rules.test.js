import { describe, it, expect } from 'vitest'
import {
  isTeamFull,
  isDuplicate,
  validateNickname,
  damageMultiplier,
  findWeakSpots,
} from './team-rules.js'

// Made-up members: only name and types matter to the rules.
const pikachu = { name: 'pikachu', types: ['electric'] }

describe('isTeamFull', () => {
  it('allows a team of five to add one more', () => {
    expect(isTeamFull(Array(5).fill(pikachu))).toBe(false)
  })
  it('says a team of six is full', () => {
    expect(isTeamFull(Array(6).fill(pikachu))).toBe(true)
  })
})

describe('isDuplicate', () => {
  it('finds the same species, ignoring case and spaces', () => {
    expect(isDuplicate([pikachu], '  PikaChu ')).toBe(true)
  })
  it('allows a new species', () => {
    expect(isDuplicate([pikachu], 'eevee')).toBe(false)
  })
})

describe('validateNickname', () => {
  it('accepts 1 to 12 characters', () => {
    expect(validateNickname('A')).toBe('')
    expect(validateNickname('Twelve chars')).toBe('')
  })
  it('rejects an empty nickname', () => {
    expect(validateNickname('')).not.toBe('')
  })
  it('rejects a nickname of only spaces', () => {
    expect(validateNickname('   ')).not.toBe('')
  })
  it('counts 12 characters after trimming the ends, and keeps middle spaces', () => {
    expect(validateNickname(' Sparkysparky ')).toBe('')
    expect(validateNickname('Mama T')).toBe('')
  })
  it('rejects 13 characters', () => {
    expect(validateNickname('Thirteen char')).not.toBe('')
  })
})

// A tiny, made-up slice of the real type chart.
const typeData = {
  electric: { double_damage_from: ['ground'], half_damage_from: ['flying', 'steel', 'electric'], no_damage_from: [] },
  water: { double_damage_from: ['grass', 'electric'], half_damage_from: ['fire', 'water'], no_damage_from: [] },
  ground: { double_damage_from: ['water', 'grass', 'ice'], half_damage_from: ['rock'], no_damage_from: ['electric'] },
  flying: { double_damage_from: ['electric', 'ice', 'rock'], half_damage_from: ['grass'], no_damage_from: ['ground'] },
  steel: { double_damage_from: ['fire', 'ground', 'fighting'], half_damage_from: ['steel'], no_damage_from: [] },
}

describe('damageMultiplier', () => {
  it('doubles for a single weakness', () => {
    expect(damageMultiplier('ground', ['electric'], typeData)).toBe(2)
  })
  it('multiplies two weaknesses to 4×', () => {
    // Water/Ground (like Swampert) takes 4× from grass.
    expect(damageMultiplier('grass', ['water', 'ground'], typeData)).toBe(4)
  })
  it('lets an immunity cancel a weakness', () => {
    // Electric/Flying: ground is 2× on electric but 0× on flying.
    expect(damageMultiplier('ground', ['electric', 'flying'], typeData)).toBe(0)
  })
})

describe('findWeakSpots', () => {
  it('reports an attack type that hits two or more members', () => {
    const team = [
      { name: 'pikachu', types: ['electric'] },
      { name: 'magnemite', types: ['electric', 'steel'] },
    ]
    const spots = findWeakSpots(team, typeData)
    expect(spots).toHaveLength(1)
    expect(spots[0].attackType).toBe('ground')
    expect(spots[0].members.map((m) => m.name)).toEqual(['pikachu', 'magnemite'])
  })
  it('ignores a weakness only one member has', () => {
    const team = [
      { name: 'pikachu', types: ['electric'] },
      { name: 'squirtle', types: ['water'] },
    ]
    expect(findWeakSpots(team, typeData)).toEqual([])
  })
  it('does not count a member who is immune', () => {
    const team = [
      { name: 'pikachu', types: ['electric'] },
      { name: 'zapdos', types: ['electric', 'flying'] },
    ]
    expect(findWeakSpots(team, typeData)).toEqual([])
  })
  it('returns nothing for an empty team', () => {
    expect(findWeakSpots([], typeData)).toEqual([])
  })
})
