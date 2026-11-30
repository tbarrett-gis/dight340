<script>
  import { tick } from 'svelte'

  // Six of the least-used Pokémon in Smogon's Oct 2026 National Dex stats.
  // To test the error message, misspell one and reload.
  const starterNames = ['dreepy', 'spewpa', 'patrat', 'skiddo', 'brionne', 'meltan']

  // ---- STATE: when this data changes, Svelte updates the page ----
  let party = $state([])
  let message = $state('')
  // The Promise tracks the loading. The party is separate, so removing
  // a member doesn't fetch everyone again.
  let partyPromise = $state(loadParty())

  // ---- ELEMENTS: bind:this fills these in once they're on the page ----
  // They're outside {#await} and never replaced, so they don't need $state.
  let heading
  let partySection

  // PokéAPI names are lowercase. Change the text itself (not just the CSS),
  // so the button names and alt text match what's on screen.
  function capitalize(name) {
    return name[0].toUpperCase() + name.slice(1)
  }

  // ---- FETCH ----
  async function fetchPokemon(name) {
    let response

    try {
      response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
    } catch {
      // fetch throws when it can't get a response, such as when you're offline.
      throw new Error("Couldn't reach PokéAPI. Check your connection, then reload the page.")
    }

    // A misspelled name gets a 404 response, which fetch does NOT throw for.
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
    }
  }

  async function loadParty() {
    // .map() starts every fetch right away; Promise.all waits for them all.
    // If one fails, Promise.all fails too, and {:catch} shows its message.
    party = await Promise.all(starterNames.map((name) => fetchPokemon(name)))
    message = `${party.length} Pokémon loaded.`
  }

  // ---- REMOVE ----
  async function removeMember(id) {
    // Save the position now, before the member is gone.
    const index = party.findIndex((member) => member.id === id)
    const removed = party[index]

    party = party.filter((member) => member.id !== id)
    message = `${removed.name} left the party. ${party.length} remaining.`

    // Svelte hasn't updated the page yet. Wait until it has, then move focus.
    await tick()
    moveFocus(index)
  }

  // Runs after a Pokémon is removed and the page has updated.
  // index = the position the removed Pokémon used to have.
  function moveFocus(index) {
    // Get the Remove buttons that are still on the page, in order.
    const removeButtons = partySection.querySelectorAll('.remove-button')

    // Positions start at 0, so the last one is 1 less than the number of buttons.
    const lastPosition = removeButtons.length - 1

    if (removeButtons.length === 0) {
      heading.focus()
    } else if (index > lastPosition) {
      removeButtons[removeButtons.length - 1].focus()
    } else {
      removeButtons[index].focus()
    }
  }
</script>

<header>
  <h1>Party List</h1>
  <p><a href="../../">Back to the hub</a></p>
</header>

<main>
  <section bind:this={partySection} aria-labelledby="party-heading">
    <!-- tabindex="-1" lets code focus the heading without adding a Tab stop. -->
    <h2 id="party-heading" tabindex="-1" bind:this={heading}>Your Party</h2>

    <!-- Always on the page, so screen readers notice when its text changes. -->
    <p class="status" role="status">{message}</p>

    {#await partyPromise}
      <p role="status">Loading your party…</p>
    {:then}
      {#if party.length > 0}
        <ul>
          <!-- (pokemon.id) is the key. -->
          {#each party as pokemon (pokemon.id)}
            <li>
              <!-- A few Pokémon have no sprite (null). -->
              {#if pokemon.sprite}
                <img src={pokemon.sprite} alt={`Front sprite of ${pokemon.name}`} width="96" height="96" />
              {/if}
              <h3>{pokemon.name}</h3>
              <button type="button" class="remove-button" onclick={() => removeMember(pokemon.id)}>
                Remove {pokemon.name}
              </button>
            </li>
          {/each}
        </ul>
      {:else}
        <p>Your party is empty.</p>
      {/if}
    {:catch error}
      <!-- role="alert" tells screen readers about the error right away. -->
      <p class="error" role="alert"><strong>Error:</strong> {error.message}</p>
    {/await}
  </section>
</main>

<style>
  ul {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  li {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
    margin-bottom: 0.75rem;
    padding: 0.75rem;
    border: 2px solid #1e40af;
    border-radius: 0.75rem;
    background: #ffffff;
    color: #172554;
  }

  h3 {
    flex: 1;
    margin: 0;
  }

  .remove-button {
    padding: 0.75rem 1rem;
    border: 0;
    border-radius: 0.5rem;
    background: #1d4ed8;
    color: #ffffff;
    font: inherit;
    font-weight: bold;
    cursor: pointer;
  }

  .remove-button:hover {
    background: #1e3a8a;
  }

  /* The cards are always white, so this outline must always be dark. */
  .remove-button:focus-visible {
    outline-color: #172554;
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
