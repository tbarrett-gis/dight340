<script lang="ts">
  import TeamMember from './TeamMember.svelte'
  import { team } from './team.svelte.js'

  // TeamList doesn't edit or remove anyone itself. It passes the clicks
  // up to App through these two callback props.
  // (id: number) => void means "a function that takes a number and returns nothing".
  interface Props {
    onEdit: (id: number) => void
    onRemove: (id: number) => void
  }

  let { onEdit, onRemove }: Props = $props()
</script>

{#if team.members.length === 0}
  <p>No members yet. Add up to six Pokémon above.</p>
{:else}
  <ul>
    {#each team.members as member (member.id)}
      <li><TeamMember {member} {onEdit} {onRemove} /></li>
    {/each}
  </ul>
{/if}

<style>
  ul {
    list-style: none;
    padding: 0;
    display: grid;
    gap: 0.75rem;
  }
</style>
