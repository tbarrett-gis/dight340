<script>
  // Reads the shared team directly. Everything here is $derived, so it
  // recalculates by itself whenever a member is added, renamed, or removed.
  import { team, displayName } from './team.svelte.js'
  import { MAX_MEMBERS, findWeakSpots } from './team-rules.js'

  const roleCounts = $derived({
    attacker: team.members.filter((m) => m.role === 'attacker').length,
    defender: team.members.filter((m) => m.role === 'defender').length,
    support: team.members.filter((m) => m.role === 'support').length,
  })

  // new Set(...) drops repeats, so two Water members show "water" once.
  const teamTypes = $derived([...new Set(team.members.flatMap((m) => m.types))])

  const weakSpots = $derived(findWeakSpots(team.members, team.typeData))

  // True if any member has a type we couldn't load (or are still loading).
  const incomplete = $derived(
    team.members.some((m) => m.types.some((type) => !(type in team.typeData))),
  )

  /** @param {string[]} items "a, b and c" */
  function listInWords(items) {
    if (items.length < 2) return items.join('')
    return `${items.slice(0, -1).join(', ')} and ${items.at(-1)}`
  }
</script>

<p>{team.members.length} of {MAX_MEMBERS} members.</p>

<dl>
  <dt>Attackers</dt>
  <dd>{roleCounts.attacker}</dd>
  <dt>Defenders</dt>
  <dd>{roleCounts.defender}</dd>
  <dt>Support</dt>
  <dd>{roleCounts.support}</dd>
  <dt>Types</dt>
  <dd>{teamTypes.length > 0 ? teamTypes.join(', ') : 'none yet'}</dd>
</dl>

<h3>Weak spots</h3>
{#if team.members.length < 2}
  <p>Add at least two members to check for shared weaknesses.</p>
{:else if weakSpots.length === 0}
  <p>No attack type hits two or more of your members hard.</p>
{:else}
  <ul>
    {#each weakSpots as spot (spot.attackType)}
      <li>
        <strong class="type">{spot.attackType}</strong> attacks hit {spot.members.length} members
        hard: {listInWords(spot.members.map(displayName))}.
      </li>
    {/each}
  </ul>
{/if}
{#if incomplete}
  <p>Note: some type data is still loading or couldn’t load, so this list may be missing weak spots.</p>
{/if}

<style>
  dl {
    display: grid;
    grid-template-columns: max-content 1fr;
    gap: 0.25rem 1rem;
  }
  dt {
    font-weight: bold;
  }
  dd {
    margin: 0;
    text-transform: capitalize;
  }
  .type {
    text-transform: capitalize;
  }
</style>
