<script>
  import { tick } from 'svelte'
  import PartyMember from './PartyMember.svelte'

  // Six of the least-used Pokémon in Smogon's Oct 2026 National Dex stats.
  // To test the error message, misspell one and reload.
  const starterNames = ['dreepy', 'spewpa', 'patrat', 'skiddo', 'brionne', 'meltan']

  // JSDoc comments (/** ... */) tell VS Code what type each thing is.
  // They're only comments: the browser ignores them.

  // A Member is an object with these four properties.
  /** @typedef {{ id: number, name: string, sprite: string | null, level: number }} Member */

  // ---- STATE: PartyList OWNS the party. It's the only file that changes it. ----
  /** @type {Member[]} an array of Members */
  let party = $state([])
  let message = $state('')
  let partyPromise = $state(loadParty())

  // ---- ELEMENTS: bind:this fills these in once they're on the page ----
  // Each starts as null (nothing yet) until its element is on the page.
  /** @type {HTMLUListElement | null} */
  let list = $state(null)
  /** @type {HTMLParagraphElement | null} */
  let emptyMessage = $state(null)

  /** @param {string} name */
  function capitalize(name) {
    return name[0].toUpperCase() + name.slice(1)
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
      sprite: data.sprites.front_default,
      // PokéAPI has no level, so every member starts at 5.
      level: 5,
    }
  }

  async function loadParty() {
    party = await Promise.all(starterNames.map((name) => fetchPokemon(name)))
    message = `${party.length} Pokémon loaded.`
  }

  // ---- LEVEL UP ----
  function levelUp(id) {
    const member = party.find((each) => each.id === id )
    member.level += 1

    message = `${member.name} is now level ${member.level}.`
  }

  // ---- REMOVE ----
  /** @param {number} id */
  async function removeMember(id) {
    const index = party.findIndex((member) => member.id === id)
    const removed = party[index]

    party = party.filter((member) => member.id !== id)
    message = `${removed.name} left the party. ${party.length} remaining.`

    await tick()
    moveFocus(index)
  }

  // The focus code lives HERE, not in PartyMember: a single member can't
  // see the other members, but PartyList can see the whole list.
  /** @param {number} index */
  function moveFocus(index) {
    if (party.length === 0) {
      // ?. means "only if it's there": skip .focus() if emptyMessage is null.
      emptyMessage?.focus()
      return
    }
    if (!list) return
    // Each member now has two buttons, so look for Remove buttons by class,
    // not "the next button". Writing "button." in front tells VS Code these
    // are buttons, so it knows they have .focus().
    const removeButtons = list.querySelectorAll('button.remove-button')
    const lastPosition = removeButtons.length - 1
    removeButtons[Math.min(index, lastPosition)].focus()
  }
</script>

<!-- Always on the page, so screen readers notice when its text changes. -->
<p class="status" role="status">{message}</p>

{#await partyPromise}
  <p role="status">Loading your party…</p>
{:then}
  {#if party.length > 0}
    <ul bind:this={list}>
      {#each party as pokemon (pokemon.id)}
        <PartyMember
          {pokemon}
          onremove={() => removeMember(pokemon.id)}
          onlevelup={() => levelUp(pokemon.id)}
        />
      {/each}
    </ul>
  {:else}
    <!-- tabindex="-1" lets code focus this message without adding a Tab stop. -->
    <p tabindex="-1" bind:this={emptyMessage}>Your party is empty.</p>
  {/if}
{:catch error}
  <p class="error" role="alert"><strong>Error:</strong> {error.message}</p>
{/await}

<style>
  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .status {
    min-height: 1.5rem;
  }

  .error {
    padding: 1rem;
    border: 2px solid #991b1b;
    border-radius: 0.5rem;
    background: #fef2f2;
    color: #7f1d1d;
  }
</style>
