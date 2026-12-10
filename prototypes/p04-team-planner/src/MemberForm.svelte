<script lang="ts">
  import { untrack } from 'svelte'
  import { validateNickname, NICKNAME_MAX } from './team-rules.js'

  interface Props {
    member: { id: number; name: string; nickname: string; role: string }
    onSave: (nickname: string, role: string) => void
    onCancel: () => void
  }

  let { member, onSave, onCancel }: Props = $props()

  // A DRAFT: the form edits its own copy, never the member it was handed.
  // Nothing changes on the team until Save calls onSave.
  // untrack(...) says "read the starting value once; don't follow later changes".
  // (App wraps this form in {#key}, so a new member gets a fresh form.)
  let nickname = $state(untrack(() => member.nickname))
  let role = $state(untrack(() => member.role))
  let error = $state('')

  const roles = ['attacker', 'defender', 'support']

  let nicknameInput: HTMLInputElement | null = $state(null)

  // When the form opens, move focus into it so keyboard users land here.
  $effect(() => {
    nicknameInput?.focus()
  })

  function save(event: SubmitEvent) {
    event.preventDefault()
    error = validateNickname(nickname)
    if (error !== '') {
      nicknameInput?.focus()
      return
    }
    onSave(nickname.trim(), role)
  }
</script>

<form onsubmit={save} novalidate>
  <label for="nickname">Nickname (1–{NICKNAME_MAX} characters)</label>
  <input
    id="nickname"
    type="text"
    autocomplete="off"
    bind:value={nickname}
    bind:this={nicknameInput}
    aria-invalid={error !== ''}
    aria-describedby="nickname-error"
  />
  <p id="nickname-error" class="error" role="alert">{error}</p>

  <fieldset>
    <legend>Role</legend>
    {#each roles as option (option)}
      <label class="choice">
        <input type="radio" name="role" value={option} bind:group={role} />
        {option}
      </label>
    {/each}
  </fieldset>

  <div class="actions">
    <button type="submit">Save {member.name}</button>
    <button type="button" onclick={onCancel}>Cancel</button>
  </div>
</form>

<style>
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
  input[aria-invalid='true'] {
    border-color: #b91c1c;
  }
  .error {
    min-height: 1.5rem;
    margin: 0.25rem 0 0.75rem;
    color: #b91c1c;
    font-weight: bold;
  }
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
    text-transform: capitalize;
  }
  .actions {
    display: flex;
    gap: 0.5rem;
  }
  button[type='submit'] {
    text-transform: capitalize;
  }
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
</style>
