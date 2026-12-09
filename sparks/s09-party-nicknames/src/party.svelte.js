// The ONE party for the whole app. Every component imports it from here,
// so the list, the nickname form, and the Team Summary always agree.
//
// The file name ends in .svelte.js so Svelte lets us use $state outside
// a component.
//
// RULE: party is a const. We change what's INSIDE it (push, splice,
// member.nickname = ...), but never write `party = something`. Every
// component holds this same array, so swapping in a new one would leave
// them behind. Svelte stops that with the state_invalid_export error.

// Six of the least-used Pokémon in Smogon's Oct 2026 National Dex stats.
// To test the error message, misspell one and reload.
const starterNames = ['dreepy', 'spewpa', 'patrat', 'skiddo', 'brionne', 'meltan']

// A Member is an object with these five properties. nickname is '' until
// someone gives the member one.
/** @typedef {{ id: number, name: string, nickname: string, sprite: string | null, level: number }} Member */

/** @type {Member[]} an array of Members */
export const party = $state([])

/** @param {string} name */
function capitalize(name) {
  return name[0].toUpperCase() + name.slice(1)
}

// The name to show: the nickname if there is one, otherwise the species name.
/** @param {Member} member */
export function displayName(member) {
  return member.nickname || member.name
}

// ---- FETCH ----
/**
 * @param {string} name
 * @returns {Promise<Member>} a Promise that gives back one Member
 */
async function fetchPokemon(name) {
  let response

  try {
    response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
  } catch {
    throw new Error("Couldn't reach PokéAPI. Check your connection, then reload the page.")
  }

  if (response.status === 404) {
    throw new Error(`Couldn't find “${name}”. Check the spelling.`)
  }
  if (!response.ok) {
    throw new Error(`Couldn't load “${name}” (error ${response.status}). Try reloading the page.`)
  }

  const data = await response.json()
  return {
    id: data.id,
    name: capitalize(data.name),
    nickname: '',
    sprite: data.sprites.front_default,
    // PokéAPI has no level, so every member starts at 5.
    level: 5,
  }
}

export async function loadParty() {
  const members = await Promise.all(starterNames.map((name) => fetchPokemon(name)))
  // splice(0, party.length, ...members) swaps out the CONTENTS of the
  // array without replacing the array itself. Loading twice can't make
  // duplicates.
  party.splice(0, party.length, ...members)
}

// ---- CHANGES ----
// Each function finds the member by id and changes it in place.
// Each returns the member it changed, so the caller can write a message.

/** @param {number} id */
export function levelUp(id) {
  const member = party.find((each) => each.id === id)
  member.level += 1
  return member
}

/**
 * @param {number} id
 * @param {string} nickname
 */
export function rename(id, nickname) {
  const member = party.find((each) => each.id === id)
  member.nickname = nickname
  return member
}

/** @param {number} id */
export function removeMember(id) {
  const index = party.findIndex((each) => each.id === id)
  // splice removes 1 item at index, from the SAME array (no reassigning).
  // It returns the removed items in a new array, so [0] is our member.
  const removed = party.splice(index, 1)[0]
  return { removed, index }
}
