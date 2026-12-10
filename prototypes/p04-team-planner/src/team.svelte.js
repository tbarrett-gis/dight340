// The ONE team for the whole app. AddPokemon, TeamList, TeamSummary and App
// all import it from here, so they always agree. No component keeps a copy.
//
// The name ends in .svelte.js so Svelte lets us use $state outside a component.
//
// RULE: team is a const object. We change its PROPERTIES (team.members.push,
// member.nickname = ...) but never write `team = something`. Svelte refuses
// to build a reassigned exported $state (state_invalid_export).

import { MAX_MEMBERS, isTeamFull, isDuplicate } from './team-rules.js'

/** @typedef {'attacker' | 'defender' | 'support'} Role */
/** @typedef {{ id: number, name: string, nickname: string, role: Role, types: string[], sprite: string | null }} Member */
/** @typedef {{ double_damage_from: string[], half_damage_from: string[], no_damage_from: string[] }} Relations */

export const team = $state({
  /** @type {Member[]} */
  members: [],
  // A cache: one entry per type we've fetched, e.g. typeData.grass.
  // Each type is fetched ONCE, however many members share it.
  /** @type {Record<string, Relations>} */
  typeData: {},
})

/** @param {string} word */
function capitalize(word) {
  return word[0].toUpperCase() + word.slice(1)
}

// The name to show: the nickname if there is one, otherwise the species.
/** @param {Member} member */
export function displayName(member) {
  return member.nickname || capitalize(member.name)
}

// ---- FETCH ----

/**
 * Fetches JSON and turns every failure into an Error with words a user can read.
 * @param {string} url
 * @param {string} notFoundMessage
 */
async function getJson(url, notFoundMessage) {
  let response
  try {
    response = await fetch(url)
  } catch {
    throw new Error('Couldn’t reach PokéAPI. Check your connection and try again.')
  }
  if (response.status === 404) throw new Error(notFoundMessage)
  if (!response.ok) throw new Error(`PokéAPI had a problem (error ${response.status}). Try again.`)
  return response.json()
}

/** @param {{ name: string }[]} list PokéAPI gives [{ name, url }]; we only need the names. */
function names(list) {
  return list.map((item) => item.name)
}

/**
 * Fetches the types we haven't cached yet, all at once with Promise.all.
 * If one fails we leave it out; TeamSummary notices and says the list may be incomplete.
 * @param {string[]} types
 */
async function loadTypes(types) {
  const missing = types.filter((type) => !(type in team.typeData))
  const results = await Promise.allSettled(
    missing.map((type) => getJson(`https://pokeapi.co/api/v2/type/${type}`, `No type “${type}”.`)),
  )
  for (const result of results) {
    if (result.status === 'fulfilled') {
      const { name, damage_relations: relations } = result.value
      team.typeData[name] = {
        double_damage_from: names(relations.double_damage_from),
        half_damage_from: names(relations.half_damage_from),
        no_damage_from: names(relations.no_damage_from),
      }
    }
  }
}

/**
 * Adds a Pokémon by name. Throws an Error (with user-facing words) if a rule fails.
 * @param {string} rawName
 * @returns {Promise<Member>}
 */
export async function addPokemon(rawName) {
  const name = rawName.trim().toLowerCase()

  if (isTeamFull(team.members)) {
    throw new Error(`Your team already has ${MAX_MEMBERS} members. Remove one first.`)
  }
  // Check before fetching so we don't waste a request...
  if (isDuplicate(team.members, name)) {
    throw new Error(`${capitalize(name)} is already on your team.`)
  }

  const data = await getJson(
    `https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`,
    `Couldn’t find “${rawName.trim()}”. Check the spelling.`,
  )

  // ...and again after, because "25" and "pikachu" are the same Pokémon.
  if (isDuplicate(team.members, data.name)) {
    throw new Error(`${capitalize(data.name)} is already on your team.`)
  }

  /** @type {Member} */
  const member = {
    id: data.id,
    name: data.name,
    nickname: '',
    role: 'attacker',
    types: data.types.map((/** @type {{ type: { name: string } }} */ slot) => slot.type.name),
    sprite: data.sprites.front_default,
  }
  team.members.push(member)

  await loadTypes(member.types)
  return member
}

// ---- CHANGES ----

/**
 * @param {number} id
 * @param {string} nickname
 * @param {Role} role
 */
export function updateMember(id, nickname, role) {
  const member = team.members.find((each) => each.id === id)
  member.nickname = nickname
  member.role = role
  return member
}

/** @param {number} id */
export function removeMember(id) {
  const index = team.members.findIndex((each) => each.id === id)
  // splice changes the SAME array (no reassigning) and returns what it removed.
  return team.members.splice(index, 1)[0]
}
