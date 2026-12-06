import { describe, it, expect } from 'vitest'
import { getTotal, formatName, getStrongestStat, getBarWidth } from './stats.js'

// Real base stats copied from PokéAPI (only the fields our functions use).
// https://pokeapi.co/api/v2/pokemon/charmander
const charmanderStats = [
  { base_stat: 39, stat: { name: 'hp' } },
  { base_stat: 52, stat: { name: 'attack' } },
  { base_stat: 43, stat: { name: 'defense' } },
  { base_stat: 60, stat: { name: 'special-attack' } },
  { base_stat: 50, stat: { name: 'special-defense' } },
  { base_stat: 65, stat: { name: 'speed' } },
]

// https://pokeapi.co/api/v2/pokemon/bulbasaur
// Edge case: Special Attack and Special Defense tie at 65.
const bulbasaurStats = [
  { base_stat: 45, stat: { name: 'hp' } },
  { base_stat: 49, stat: { name: 'attack' } },
  { base_stat: 49, stat: { name: 'defense' } },
  { base_stat: 65, stat: { name: 'special-attack' } },
  { base_stat: 65, stat: { name: 'special-defense' } },
  { base_stat: 45, stat: { name: 'speed' } },
]

describe('getTotal', () => {
  it('adds up all six base stats', () => {
    expect(getTotal(charmanderStats)).toBe(309)
    expect(getTotal(bulbasaurStats)).toBe(318)
  })
})

describe('formatName', () => {
  it('capitalizes a one-word name', () => {
    expect(formatName('speed')).toBe('Speed')
  })

  it('turns hyphens into spaces (edge case)', () => {
    expect(formatName('special-attack')).toBe('Special Attack')
    expect(formatName('mr-mime')).toBe('Mr Mime')
  })

  it('writes hp as HP', () => {
    expect(formatName('hp')).toBe('HP')
  })
})

describe('getStrongestStat', () => {
  it('names the single highest stat', () => {
    expect(getStrongestStat(charmanderStats)).toBe('Speed')
  })

  it('names every stat in a tie (edge case)', () => {
    expect(getStrongestStat(bulbasaurStats)).toBe('Special Attack and Special Defense')
  })
})

describe('getBarWidth', () => {
  it('gives a percent of the max stat (255)', () => {
    expect(getBarWidth(255)).toBe(100)
    expect(getBarWidth(51)).toBe(20)
  })
})
