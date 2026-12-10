<script>
  import { tick } from 'svelte'
  import Panel from './Panel.svelte'
  import AddPokemon from './AddPokemon.svelte'
  import TeamList from './TeamList.svelte'
  import MemberForm from './MemberForm.svelte'
  import TeamSummary from './TeamSummary.svelte'
  import { team, displayName, updateMember, removeMember } from './team.svelte.js'

  // App is the "parent" that owns the decisions: which member is being
  // edited, what to announce, and where focus goes next.
  /** @type {number | null} */
  let editingId = $state(null)
  let message = $state('')

  // Looked up from the shared team, never copied.
  const editing = $derived(team.members.find((m) => m.id === editingId))

  /** @param {number} id */
  function startEdit(id) {
    editingId = id
  }

  /**
   * @param {string} nickname
   * @param {'attacker' | 'defender' | 'support'} role
   */
  async function save(nickname, role) {
    const member = updateMember(editingId, nickname, role)
    message = `Saved ${displayName(member)} as ${role}.`
    await closeForm(member.id)
  }

  /** @param {number} id */
  async function closeForm(id) {
    editingId = null
    // tick() waits for Svelte to update the page; then send focus back
    // to the Edit button the user started from.
    await tick()
    document.getElementById(`edit-${id}`)?.focus()
  }

  /** @param {number} id */
  async function remove(id) {
    const removed = removeMember(id)
    if (editingId === id) editingId = null
    message = `Removed ${displayName(removed)}.`
    await tick()
    // That member's buttons are gone, so focus goes to the name box.
    document.getElementById('pokemon-name')?.focus()
  }
</script>

<header>
  <h1>Team Planner</h1>
  <p>Pick up to six Pokémon, give each a nickname and a role, and see where your team is weak.</p>
</header>

<main>
  <p class="status" role="status">{message}</p>

  <Panel title="Add a Pokémon">
    <AddPokemon />
  </Panel>

  <Panel title="Your team">
    <TeamList onEdit={startEdit} onRemove={remove} />
  </Panel>

  {#if editing}
    <Panel title="Edit {displayName(editing)}">
      <!-- {#key} rebuilds the form when you switch members, so its draft starts fresh. -->
      {#key editing.id}
        <MemberForm member={editing} onSave={save} onCancel={() => closeForm(editing.id)} />
      {/key}
    </Panel>
  {/if}

  <Panel title="Team summary">
    <TeamSummary />
  </Panel>
</main>

<style>
  header,
  main {
    max-width: 42rem;
    margin: 0 auto;
    padding: 0 1rem;
  }
</style>
