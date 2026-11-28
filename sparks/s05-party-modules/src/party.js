// party.js: the party's RULES. No `document` here, ever.
// Every function takes party data and returns a result, so Vitest can
// test them in Node without a web page.

// A party holds at most six Pokémon.
export const MAX_PARTY_SIZE = 6;

// Nickname if there is one, otherwise the species name. (Same as S02.)
export function displayName(member) {
  return member.nickname ?? member.name;
}

// Returns a NEW array where the member with this id is one level higher.
// The old array and the old member object are left untouched.
export function levelUp(party, id) {
  return party.map((member) =>
    member.id === id ? { ...member, level: member.level + 1 } : member,
  );
}

// Returns a NEW array without the member with this id.
export function removeMember(party, id) {
  return party.filter((member) => member.id !== id);
}

// THE RULE: may this member join this party?
// Return true if they can join, false if they can't.
// `party` is an array of { id, name, level, nickname? } objects;
// `member` is one object of that same shape.
export function canAddMember(party, member) {
  // This is the section that I wrote, that enforces "no seventh Pokémon" and also "no duplicates".
  if (party.length >= MAX_PARTY_SIZE) {
    return false;
  } else if (party.some((pokemon) => pokemon.id === member.id)) {
    return false;
  } else {
    return true;
  }  
}

// Returns a NEW array with the member added, or the SAME party
// unchanged if canAddMember says no.
export function addMember(party, member) {
  if (!canAddMember(party, member)) {
    return party;
  }
  return [...party, member];
}
