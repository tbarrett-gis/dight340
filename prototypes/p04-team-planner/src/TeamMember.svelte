<script lang="ts">
  import { displayName } from './team.svelte.js'

  // member is READ-ONLY here: this component shows it, never changes it.
  // `string | null` means "a string, or null when there's no picture".
  interface Props {
    member: {
      id: number
      name: string
      nickname: string
      role: string
      types: string[]
      sprite: string | null
    }
    onEdit: (id: number) => void
    onRemove: (id: number) => void
  }

  let { member, onEdit, onRemove }: Props = $props()
</script>

<article class="card">
  {#if member.sprite}
    <!-- The name is right next to it in text, so the picture is decorative. -->
    <img src={member.sprite} alt="" width="72" height="72" />
  {/if}
  <div class="info">
    <h3>{displayName(member)}</h3>
    {#if member.nickname}<p class="species">{member.name}</p>{/if}
    <p>Types: {member.types.join(', ')}</p>
    <p>Role: <strong>{member.role}</strong></p>
  </div>
  <div class="actions">
    <!-- The hidden name makes each button unique for screen readers:
         "Edit Pikachu", not six buttons all called "Edit". -->
    <button type="button" id="edit-{member.id}" onclick={() => onEdit(member.id)}>
      Edit <span class="visually-hidden">{displayName(member)}</span>
    </button>
    <button type="button" onclick={() => onRemove(member.id)}>
      Remove <span class="visually-hidden">{displayName(member)}</span>
    </button>
  </div>
</article>

<style>
  .card {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.75rem;
    padding: 0.5rem 0.75rem;
    border: 1px solid #93c5fd;
    border-radius: 0.5rem;
  }
  .info {
    flex: 1 1 10rem;
  }
  h3 {
    margin: 0;
  }
  p {
    margin: 0.15rem 0;
  }
  .species {
    text-transform: capitalize;
    font-style: italic;
  }
  .actions {
    display: flex;
    gap: 0.5rem;
  }
</style>
