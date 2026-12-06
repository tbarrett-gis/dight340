<script>
  import { getTotal, formatName, getStrongestStat, getBarWidth } from './stats.js'

  // State: things that change because of the user or the network.
  let typedName = $state('')
  let pokemon = $state(null) // the full PokéAPI response, or null
  let message = $state('') // loading / error text, read aloud by the live region

  // Derived: worked out from state by the stats.js functions.
  // They recalculate on their own whenever `pokemon` changes, so no $effect is needed.
  let total = $derived(pokemon ? getTotal(pokemon.stats) : 0)
  let strongest = $derived(pokemon ? getStrongestStat(pokemon.stats) : '')

  async function lookUp(event) {
    event.preventDefault() // stop the form from reloading the page

    // PokéAPI names are lowercase with hyphens: "Mr. Mime" → "mr-mime"
    const query = typedName.trim().toLowerCase().replaceAll('.', '').replaceAll(' ', '-')
    if (query === '') {
      message = 'Type a Pokémon name first.'
      return
    }

    message = `Loading ${query}…`
    try {
      const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${query}`)
      if (!response.ok) {
        pokemon = null
        message =
          response.status === 404
            ? `Error: no Pokémon named "${typedName}". Check the spelling and try again.`
            : `Error: PokéAPI answered with status ${response.status}. Try again in a moment.`
        return
      }
      pokemon = await response.json()
      message = `Showing ${formatName(pokemon.name)}.`
    } catch {
      // fetch only throws when the request never got an answer (offline, blocked, etc.)
      pokemon = null
      message = 'Error: could not reach PokéAPI. Check your connection and try again.'
    }
  }
</script>

<header>
  <h1>Pokémon Stat Card</h1>
</header>

<main>
  <form onsubmit={lookUp}>
    <label for="pokemon-name">Pokémon name</label>
    <div class="row">
      <input id="pokemon-name" type="text" bind:value={typedName} autocomplete="off" />
      <button type="submit">Look up</button>
    </div>
  </form>

  <!-- On the page from the start (even when empty) so screen readers announce changes. -->
  <p class="message" role="status" aria-live="polite">{message}</p>

  {#if pokemon}
    <article class="card" aria-labelledby="card-title">
      <h2 id="card-title">{formatName(pokemon.name)}</h2>

      {#if pokemon.sprites.front_default}
        <img src={pokemon.sprites.front_default} alt="Front view of {formatName(pokemon.name)}" width="96" height="96" />
      {/if}

      <p><strong>Type:</strong> {pokemon.types.map((entry) => formatName(entry.type.name)).join(', ')}</p>
      <p><strong>Strongest stat:</strong> {strongest}</p>

      <table>
        <caption>Base stats</caption>
        <thead>
          <tr>
            <th scope="col">Stat</th>
            <th scope="col">Value</th>
          </tr>
        </thead>
        <tbody>
          {#each pokemon.stats as entry (entry.stat.name)}
            <tr>
              <th scope="row">{formatName(entry.stat.name)}</th>
              <td>
                <div class="stat-cell">
                  <span class="value">{entry.base_stat}</span>
                  <!-- The bar is just a picture of the number beside it, so screen readers skip it. -->
                  <span class="bar" aria-hidden="true">
                    <span class="fill" style:width="{getBarWidth(entry.base_stat)}%"></span>
                  </span>
                </div>
              </td>
            </tr>
          {/each}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row">Total</th>
            <td><span class="value">{total}</span></td>
          </tr>
        </tfoot>
      </table>
    </article>
  {/if}
</main>
