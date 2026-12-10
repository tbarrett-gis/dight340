// TEAM RULES: plain functions, no Svelte, no fetch.
// Because they only take data in and give data back, Vitest can test them
// with small made-up lists (see team-rules.test.js) and never call the API.

export const MAX_MEMBERS = 6
export const NICKNAME_MAX = 12

/** @typedef {{ name: string, types: string[] }} TeamMember */

// ---- SIZE AND DUPLICATES ----

/** @param {TeamMember[]} members */
export function isTeamFull(members) {
  return members.length >= MAX_MEMBERS
}

/**
 * True when a member with this species name is already on the team.
 * @param {TeamMember[]} members
 * @param {string} name
 */
export function isDuplicate(members, name) {
  const wanted = name.trim().toLowerCase()
  return members.some((member) => member.name.toLowerCase() === wanted)
}

// ---- NICKNAMES ----

/**
 * Returns '' when the nickname is fine, otherwise the words to show the user.
 * @param {string} nickname
 */
export function validateNickname(nickname) {
  if (nickname.length === 0) {
    return 'Enter a nickname.'
  }

  // TODO(human): a nickname made of only spaces ("   ") should fail too.
  // Return the message: 'A nickname can’t be only spaces.'
  // Hint: you did this in S09 with .trim(). One `if` is enough.
  // The test "rejects a nickname of only spaces" turns green when it works.

  if (nickname.length > NICKNAME_MAX) {
    return `Use ${NICKNAME_MAX} characters or fewer (you have ${nickname.length}).`
  }

  return ''
}

// ---- WEAK SPOTS ----
// typeData looks like this (one entry per type the team has):
//   { grass: { double_damage_from: ['fire', ...], half_damage_from: [...], no_damage_from: [] } }

/**
 * How hard one attack type hits a Pokémon with these types.
 * 2 = super effective, 4 = double super effective, 0.5 = resisted, 0 = no effect.
 * @param {string} attackType
 * @param {string[]} defenderTypes
 * @param {Record<string, { double_damage_from: string[], half_damage_from: string[], no_damage_from: string[] }>} typeData
 */
export function damageMultiplier(attackType, defenderTypes, typeData) {
  let multiplier = 1
  for (const type of defenderTypes) {
    const relations = typeData[type]
    // No data for this type (still loading, or the fetch failed): treat it as neutral.
    if (!relations) continue
    if (relations.double_damage_from.includes(attackType)) multiplier *= 2
    if (relations.half_damage_from.includes(attackType)) multiplier *= 0.5
    if (relations.no_damage_from.includes(attackType)) multiplier *= 0
  }
  return multiplier
}

/**
 * Attack types that hit TWO OR MORE members super effectively, most-hit first.
 * @template {TeamMember} M
 * @param {M[]} members
 * @param {Parameters<typeof damageMultiplier>[2]} typeData
 * @returns {{ attackType: string, members: M[] }[]}
 */
export function findWeakSpots(members, typeData) {
  // Only types listed in some double_damage_from can ever be super effective,
  // so those are the only attack types worth checking.
  const attackTypes = new Set()
  for (const relations of Object.values(typeData)) {
    for (const type of relations.double_damage_from) attackTypes.add(type)
  }

  const weakSpots = []
  for (const attackType of attackTypes) {
    const hit = members.filter((member) => damageMultiplier(attackType, member.types, typeData) > 1)
    if (hit.length >= 2) weakSpots.push({ attackType, members: hit })
  }

  // Most members hit first; ties in alphabetical order so the list doesn't jump around.
  weakSpots.sort(
    (a, b) => b.members.length - a.members.length || a.attackType.localeCompare(b.attackType),
  )
  return weakSpots
}
