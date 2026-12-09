<script>
  import { tick } from 'svelte'
  import PartyMember from './PartyMember.svelte'
  // The party and the functions that change it now live in party.svelte.js.
  // PartyList no longer keeps its own copy: it imports the shared one.
  import { party, displayName, loadParty, levelUp, removeMember } from './party.svelte.js'

  let message = $state('')
  let partyPromise = $state(load())

  // ---- ELEMENTS: bind:this fills these in once they're on the page ----
  /** @type {HTMLUListElement | null} */
  let list = $state(null)
  /** @type {HTMLParagraphElement | null} */
  let emptyMessage = $state(null)

  async function load() {
    await loadParty()
    message = `${party.length} Pokémon loaded.`
  }

  /** @param {number} id */
  function handleLevelUp(id) {
    const member = levelUp(id)
    message = `${displayName(member)} is now level ${member.level}.`
  }

  /** @param {number} id */
  async function handleRemove(id) {
    const { removed, index } = removeMember(id)
    message = `${displayName(removed)} left the party. ${party.length} remaining.`

    // Wait for Svelte to update the page, then move focus.
    await tick()
    moveFocus(index)
  }

  // The focus code stays HERE: it works with elements on the page, and
  // only PartyList can see the whole list.
  /** @param {number} index */
  function moveFocus(index) {
    if (party.length === 0) {
      emptyMessage?.focus()
      return
    }
    if (!list) return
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
          onremove={() => handleRemove(pokemon.id)}
          onlevelup={() => handleLevelUp(pokemon.id)}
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
