<script>
  import { tick } from 'svelte'
  import { checkAdd, MAX_PARTY } from './rules.js'

  const STORAGE_KEY = 'p03-party'

  // Fixed list, so the filter still works after you remove everyone of a type.
  const TYPES = [
    'normal', 'fire', 'water', 'grass', 'electric', 'ice', 'fighting', 'poison', 'ground',
    'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy',
  ]

  // Next step: read the saved party once, at start-up.
  // Missing data → empty party. Broken data (bad JSON, not an array) → empty party.
  function loadParty() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved === null) return []
      const parsed = JSON.parse(saved)
      if (!Array.isArray(parsed)) return []
      // Keep only entries that look like real party members.
      return parsed.filter((p) => p && typeof p.id === 'number' && typeof p.name === 'string' && Array.isArray(p.types))
    } catch {
      return []
    }
  }

  let party = $state(loadParty())
  let name = $state('')
  let status = $state('idle') // one value: 'idle' | 'loading' | 'error'
  let message = $state('') // what the aria-live region announces
  let typeFilter = $state('all')

  let nameInput
  let listEl

  let visibleParty = $derived(
    typeFilter === 'all' ? party : party.filter((pokemon) => pokemon.types.includes(typeFilter))
  )

  // Next step: save every time `party` changes ($effect re-runs when party changes).
  $effect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(party))
  })

  function titleCase(text) {
    return text
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ')
  }

  async function addPokemon(event) {
    event.preventDefault()
    if (status === 'loading') return // guard against a double press

    const query = name.trim().toLowerCase()
    if (query === '') {
      status = 'error'
      message = 'Type a Pokémon Name First.'
      return
    }

    status = 'loading'
    message = `Looking Up ${titleCase(query)}…`

    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(query)}`)
      if (!response.ok) {
        status = 'error'
        message = response.status === 404
          ? `No Pokémon Named “${name.trim()}”. Check the Spelling.`
          : `PokéAPI Error (${response.status}). Try Again.`
        return
      }
      const data = await response.json()
      const pokemon = {
        id: data.id,
        name: titleCase(data.name),
        types: data.types.map((t) => t.type.name),
        sprite: data.sprites.front_default,
      }

      const result = checkAdd(party, pokemon)
      if (!result.ok) {
        status = 'error'
        message = result.reason
        return
      }

      party.push(pokemon)
      status = 'idle'
      message = `Added ${pokemon.name}. Party: ${party.length} of ${MAX_PARTY}.`
      name = ''
    } catch {
      status = 'error'
      message = 'Network Error: Could Not Reach PokéAPI. Check Your Connection.'
    }
  }

  async function removePokemon(id) {
    const index = visibleParty.findIndex((p) => p.id === id)
    const removed = party.find((p) => p.id === id)
    party = party.filter((p) => p.id !== id)
    status = 'idle'
    message = `Removed ${removed.name}. Party: ${party.length} of ${MAX_PARTY}.`

    // Move focus: next card's Remove button, else the previous one, else the name box.
    await tick()
    const buttons = listEl ? listEl.querySelectorAll('button') : []
    const target = buttons[index] ?? buttons[index - 1]
    if (target) {
      target.focus()
    } else {
      nameInput.focus()
    }
  }
</script>

<header>
  <h1>Party Builder</h1>
  <p>Build a Legal Party (Up to {MAX_PARTY}, No Duplicates) for the Water-Type Gym.</p>
</header>

<main>
  <section aria-labelledby="add-heading">
    <h2 id="add-heading">Add a Pokémon</h2>
    <form onsubmit={addPokemon}>
      <label for="pokemon-name">Pokémon Name</label>
      <input
        id="pokemon-name"
        bind:value={name}
        bind:this={nameInput}
        autocomplete="off"
        aria-describedby="status-message"
      />
      <button type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Looking Up…' : 'Add to Party'}
      </button>
    </form>

    <!-- Present from page load, so screen readers announce every change. -->
    <p id="status-message" class="status" role="status" aria-live="polite">{message}</p>
  </section>

  <section aria-labelledby="party-heading">
    <h2 id="party-heading">Your Party ({party.length} of {MAX_PARTY})</h2>

    <label for="type-filter">Filter by Type</label>
    <select id="type-filter" bind:value={typeFilter}>
      <option value="all">All Types</option>
      {#each TYPES as type (type)}
        <option value={type}>{titleCase(type)}</option>
      {/each}
    </select>

    {#if party.length === 0}
      <p>Your Party Is Empty. Add a Pokémon Above.</p>
    {:else if visibleParty.length === 0}
      <p>No Party Members Are {titleCase(typeFilter)} Type.</p>
    {:else}
      <ul class="party" bind:this={listEl}>
        {#each visibleParty as pokemon (pokemon.id)}
          <li class="card">
            {#if pokemon.sprite}
              <img src={pokemon.sprite} alt={pokemon.name} width="96" height="96" />
            {/if}
            <h3>{pokemon.name}</h3>
            <p>Type: {pokemon.types.map(titleCase).join(' / ')}</p>
            <button type="button" onclick={() => removePokemon(pokemon.id)}>
              Remove <span class="visually-hidden">{pokemon.name}</span>
            </button>
          </li>
        {/each}
      </ul>
    {/if}
  </section>
</main>

<style>
  .visually-hidden {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
</style>
