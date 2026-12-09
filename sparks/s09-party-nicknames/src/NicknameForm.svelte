<script>
  // Same shared party as PartyList and TeamSummary: no copy, no props.
  import { party, rename } from './party.svelte.js'

  const MAX_LENGTH = 12

  // ---- FORM STATE: bind: keeps these in sync with the form ----
  /** @type {number | null} the id of the chosen member (null = none yet) */
  let selectedId = $state(null)
  let nickname = $state('')
  // error is '' when there's no problem. Otherwise it holds the words to show.
  let error = $state('')
  let message = $state('')

  // ---- ELEMENTS: bind:this fills these in, so code can move focus ----
  /** @type {HTMLInputElement | null} */
  let nicknameInput = $state(null)
  /** @type {HTMLFieldSetElement | null} */
  let memberChoices = $state(null)

  /** @param {SubmitEvent} event */
  function save(event) {
    // Stop the browser from sending the form and reloading the page.
    event.preventDefault()

    // No member chosen yet (or the chosen one was removed from the party).
    const member = party.find((each) => each.id === selectedId)
    if (!member) {
      error = 'Choose a party member to rename.'
      message = ''
      // "input" in front tells VS Code it's an input, so it knows about .focus().
      memberChoices?.querySelector('input')?.focus()
      return
    }

    // trim() drops spaces at the start and end, so "   " counts as empty.
    const trimmed = nickname.trim()
    
    if (trimmed === '') {
      error = 'The nickname field is empty, please add your nickname.'
      message = ''
      nicknameInput.focus()
      return
    } 

    if (trimmed.length > MAX_LENGTH) {
      error = `Your nickname is too long, try something ${MAX_LENGTH} characters or fewer.`
      message = ''
      nicknameInput.focus()
      return
    }

    // ---------------------------------------------------------------------------------------------------------------------

    // Valid: clear the error, save, and say what happened.
    error = ''
    rename(member.id, trimmed)
    message = `${member.name} is now called ${trimmed}.`
    nickname = ''
  }
</script>

<form onsubmit={save}>
  <fieldset bind:this={memberChoices} aria-describedby="nickname-error">
    <legend>Party member</legend>
    {#each party as member (member.id)}
      <label class="choice">
        <input type="radio" name="member" value={member.id} bind:group={selectedId} />
        {member.nickname || member.name}
      </label>
    {:else}
      <p>Your party is empty or still loading.</p>
    {/each}
  </fieldset>

  <!-- for="nickname" and id="nickname" join the label to the box. -->
  <label for="nickname">Nickname (up to {MAX_LENGTH} characters)</label>
  <input
    id="nickname"
    type="text"
    autocomplete="off"
    bind:value={nickname}
    bind:this={nicknameInput}
    aria-invalid={error !== ''}
    aria-describedby="nickname-error"
  />

  <!-- Always on the page (empty until there's a problem), so screen
       readers announce it the moment words appear. -->
  <p id="nickname-error" class="error" role="alert">{error}</p>

  <button type="submit">Save Nickname</button>

  <!-- A success is good news, not urgent, so it's a status, not an alert. -->
  <p class="status" role="status">{message}</p>
</form>

<style>
  fieldset {
    margin: 0 0 1rem;
    border: 1px solid #93c5fd;
    border-radius: 0.5rem;
  }

  legend {
    font-weight: bold;
  }

  .choice {
    display: block;
  }

  label[for='nickname'] {
    display: block;
    font-weight: bold;
  }

  input[type='text'] {
    width: 100%;
    box-sizing: border-box;
    padding: 0.4rem 0.5rem;
    border: 2px solid #1e40af;
    border-radius: 0.375rem;
    font: inherit;
  }

  /* The red border is extra: the words in the alert carry the meaning. */
  input[aria-invalid='true'] {
    border-color: #b91c1c;
  }

  .error {
    min-height: 1.5rem;
    margin: 0.25rem 0 0.75rem;
    color: #b91c1c;
    font-weight: bold;
  }

  /* In dark mode, a lighter red keeps enough contrast. */
  @media (prefers-color-scheme: dark) {
    .error {
      color: #fca5a5;
    }
    input[type='text'] {
      border-color: #93c5fd;
    }
    input[aria-invalid='true'] {
      border-color: #fca5a5;
    }
  }

  button {
    padding: 0.4rem 0.9rem;
    border: 2px solid #1d4ed8;
    border-radius: 999px;
    background: #1d4ed8;
    color: #ffffff;
    font: inherit;
    font-weight: bold;
    cursor: pointer;
  }

  button:hover {
    background: #1e3a8a;
    border-color: #1e3a8a;
  }

  .status {
    min-height: 1.5rem;
  }
</style>
