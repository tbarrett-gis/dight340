// Plain functions that turn PokéAPI data into values the card can show.
// Nothing in here touches the page, so Vitest can test it without a browser.
//
// PokéAPI gives stats as an array shaped like this:
// [{ base_stat: 45, stat: { name: 'hp' } }, { base_stat: 49, stat: { name: 'attack' } }, …]

// The highest any base stat can be in the main games.
// Used to size the bars: 255 is a full-width bar.
const MAX_BASE_STAT = 255

// Adds up every base stat. Bulbasaur → 318.
export function getTotal(stats) {
  return stats.reduce((sum, entry) => sum + entry.base_stat, 0)
}

// Turns API names into readable ones.
// 'special-attack' → 'Special Attack', 'mr-mime' → 'Mr Mime', 'hp' → 'HP'
export function formatName(apiName) {
  if (apiName === 'hp') {
    return 'HP'
  }
  return apiName
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

// Returns the readable name of the highest stat, e.g. 'Speed'.
export function getStrongestStat(stats) {
  const highest = Math.max(...stats.map((entry) => entry.base_stat))

  return stats
    .filter((entry) => entry.base_stat === highest)
    .map((entry) => formatName(entry.stat.name))
    .join(' and ')
}

// How wide a stat's bar should be, as a percent of the largest possible stat.
// 255 → 100, 51 → 20. Rounded to a whole number.
export function getBarWidth(value) {
  return Math.round((value / MAX_BASE_STAT) * 100)
}
