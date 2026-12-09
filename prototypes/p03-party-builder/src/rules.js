// Party rules, kept in a plain module (no Svelte) so Vitest can test them.

export const MAX_PARTY = 6

// Decide whether a Pokémon can join the party.
// Returns { ok: true } or { ok: false, reason: '...' } so the page can say WHY.
export function checkAdd(party, pokemon) {
  if (party.length >= MAX_PARTY) {
    return { ok: false, reason: `Party Full: You Already Have ${MAX_PARTY} Pokémon. Remove One First.` }
  }
  if (party.some((member) => member.id === pokemon.id)) {
    return { ok: false, reason: `${pokemon.name} Is Already in Your Party.` }
  }
  return { ok: true }
}
