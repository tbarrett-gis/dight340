import { describe, it, expect } from "vitest";
import {
  MAX_PARTY_SIZE,
  displayName,
  levelUp,
  removeMember,
  canAddMember,
  addMember,
} from "./party.js";

// A small helper: builds a fresh test party each time, so one test
// can't accidentally change the data another test uses.
function makeParty() {
  return [
    { id: 25, name: "pikachu", level: 16, nickname: "Sparky" },
    { id: 143, name: "snorlax", level: 30 },
  ];
}

// Six different Pokémon: a full party.
function makeFullParty() {
  return [1, 2, 3, 4, 5, 6].map((id) => ({ id, name: `mon${id}`, level: 5 }));
}

describe("displayName", () => {
  it("uses the nickname when there is one", () => {
    expect(displayName({ name: "pikachu", nickname: "Sparky" })).toBe("Sparky");
  });

  it("falls back to the species name", () => {
    expect(displayName({ name: "snorlax" })).toBe("snorlax");
  });
});

describe("levelUp", () => {
  it("raises only the chosen member by one level", () => {
    const result = levelUp(makeParty(), 25);
    expect(result[0].level).toBe(17);
    expect(result[1].level).toBe(30);
  });

  it("does not change the original party", () => {
    const party = makeParty();
    levelUp(party, 25);
    expect(party[0].level).toBe(16);
  });
});

describe("removeMember", () => {
  it("removes the member with that id", () => {
    const result = removeMember(makeParty(), 25);
    expect(result.map((m) => m.id)).toEqual([143]);
  });

  it("edge case: removing from an empty party gives an empty party", () => {
    expect(removeMember([], 25)).toEqual([]);
  });
});

describe("the party rule", () => {
  it("lets a new Pokémon join a party with room", () => {
    const newcomer = { id: 54, name: "psyduck", level: 15 };
    expect(canAddMember(makeParty(), newcomer)).toBe(true);
    expect(addMember(makeParty(), newcomer)).toHaveLength(3);
  });

  it("edge case: a full party refuses a seventh Pokémon", () => {
    const full = makeFullParty();
    expect(full).toHaveLength(MAX_PARTY_SIZE);
    const seventh = { id: 7, name: "mon7", level: 5 };
    expect(canAddMember(full, seventh)).toBe(false);
    expect(addMember(full, seventh)).toHaveLength(MAX_PARTY_SIZE);
  });

  it("edge case: refuses a duplicate id", () => {
    const duplicate = { id: 25, name: "pikachu", level: 3 };
    expect(canAddMember(makeParty(), duplicate)).toBe(false);
    expect(addMember(makeParty(), duplicate)).toHaveLength(2);
  });
});
