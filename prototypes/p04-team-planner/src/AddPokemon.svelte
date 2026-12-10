<script>
  // Imports the shared team directly: no props needed.
  import { team, addPokemon, displayName } from './team.svelte.js'
  import { MAX_MEMBERS } from './team-rules.js'

  let name = $state('')
  let loading = $state(false)
  // '' = nothing to say. Otherwise the words to show (and announce).
  let error = $state('')
  let status = $state('')

  /** @type {HTMLInputElement | null} */
  let nameInput = $state(null)

  /** @param {SubmitEvent} event */
  async function add(event) {
    event.preventDefault()
    // Ignore a second Enter while the first lookup is still running.
    if (loading) return

    error = ''
    if (name.trim() === '') {
      error = 'Type a Pokémon name first.'
      nameInput.focus()
      return
    }

    loading = true
    status = `Looking up ${name.trim()}…`
    try {
      const member = await addPokemon(name)
      status = `Added ${displayName(member)}. Your team has ${team.members.length} of ${MAX_MEMBERS}.`
      name = ''
    } catch (err) {
      status = ''
      error = err.message
      nameInput.focus()
    } finally {
      loading = false
    }
  }
</script>

<form onsubmit={add} novalidate>
  <label for="pokemon-name">Pokémon name or number</label>
  <div class="row">
    <input
      id="pokemon-name"
      type="text"
      autocomplete="off"
      bind:value={name}
      bind:this={nameInput}
      aria-invalid={error !== ''}
      aria-describedby="add-error"
    />
    <button type="submit" aria-disabled={loading}>{loading ? 'Adding…' : 'Add to team'}</button>
  </div>

  <!-- Both are always on the page (empty when quiet), so screen readers
       announce new words the moment they appear. -->
  <p id="add-error" class="error" role="alert">{error}</p>
  <p class="status" role="status">{status}</p>
</form>

<style>
  label {
    display: block;
    font-weight: bold;
  }
  .row {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  input {
    flex: 1 1 12rem;
    padding: 0.4rem 0.5rem;
    border: 2px solid #1e40af;
    border-radius: 0.375rem;
    font: inherit;
  }
  input[aria-invalid='true'] {
    border-color: #b91c1c;
  }
  .error {
    min-height: 1.5rem;
    margin: 0.25rem 0;
    color: #b91c1c;
    font-weight: bold;
  }
  @media (prefers-color-scheme: dark) {
    .error {
      color: #fca5a5;
    }
    input {
      border-color: #93c5fd;
    }
    input[aria-invalid='true'] {
      border-color: #fca5a5;
    }
  }
</style>
