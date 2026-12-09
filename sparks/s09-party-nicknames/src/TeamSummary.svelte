<script>
  // The SAME party the form changes, so this updates the moment a
  // nickname saves. No prop and no copy.
  import { party, displayName } from './party.svelte.js'

  // $derived recalculates whenever the party (or a nickname in it) changes.
  const names = $derived(party.map(displayName).join(', '))
  const count = $derived(party.length === 1 ? '1 member' : `${party.length} members`)
</script>

{#if party.length > 0}
  <p>{count}: {names}</p>
{:else}
  <p>No members yet.</p>
{/if}
