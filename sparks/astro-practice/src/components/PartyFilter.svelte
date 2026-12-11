<script>
  // ---- PROPS: data handed in by party.astro at BUILD time ----
  // Only plain data can cross from an .astro page into an island
  // (strings, numbers, arrays, objects). Functions can't, so there are none here.
  /** @type {{ party: { id: number, name: string, sprite: string, types: string[] }[] }} */
  let { party } = $props()

  // ---- STATE: what the visitor has typed ----
  let query = $state('')

  // ---- DERIVED: recalculated by Svelte whenever query (or party) changes ----
  // trim() ignores stray spaces; toLowerCase() makes "BULBA" match "bulbasaur".
  const matches = $derived(
    party.filter((pokemon) =>
      pokemon.name.includes(query.trim().toLowerCase())
    )
  )

  // The words a screen reader hears after each change.
  const status = $derived(
    matches.length === 0
      ? `No Pokémon match "${query.trim()}".`
      : `Showing ${matches.length} of ${party.length} Pokémon.`
  )
</script>

<!-- role="search" makes this a search landmark. The form never submits:
     results update as you type, so preventDefault stops a page reload on Enter. -->
<form role="search" onsubmit={(event) => event.preventDefault()}>
  <!-- for="party-filter" and id="party-filter" join the label to the box. -->
  <label for="party-filter">Filter the party by name</label>
  <input
    id="party-filter"
    type="search"
    autocomplete="off"
    bind:value={query}
    aria-describedby="party-filter-status"
  />
  <!-- Always on the page, so screen readers announce each new count.
       A count is news, not an emergency, so it's a status, not an alert. -->
  <p id="party-filter-status" role="status">{status}</p>
</form>

<ul class="party">
  {#each matches as pokemon (pokemon.id)}
    <li>
      <!-- Decorative: the name right below says who it is. -->
      <img src={pokemon.sprite} alt="" width="96" height="96" />
      <h2>{pokemon.name}</h2>
      <p>Type: {pokemon.types.join(', ')}</p>
    </li>
  {/each}
</ul>

<style>
  label {
    display: block;
    font-weight: bold;
  }

  input {
    width: 100%;
    box-sizing: border-box;
    padding: 0.4rem 0.5rem;
    border: 2px solid var(--muted);
    border-radius: 0.375rem;
    background: var(--paper);
    color: var(--ink);
    font: inherit;
  }

  /* Reserves space so the list doesn't jump when the text changes. */
  [role='status'] {
    min-height: 1.6rem;
    margin: 0.25rem 0 1rem;
    color: var(--muted);
  }

  .party {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(10rem, 1fr));
    gap: 1rem;
    list-style: none;
    padding: 0;
  }

  .party li {
    border: 1px solid var(--rule);
    border-radius: 0.5rem;
    padding: 0.5rem;
    text-align: center;
  }

  h2 {
    text-transform: capitalize;
    margin: 0;
  }
</style>
