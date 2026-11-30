<script>
  import { untrack } from 'svelte'

  const { name, startingLevel, evolutionLevel } = $props()

  // Use startingLevel once; after that, the buttons control the level.
  let level = $state(untrack(() => startingLevel))
  let message = $state('')
  let messageCount = $state(0)

  const evolutionStatus = $derived(level >= evolutionLevel ? `${name} is ready to evolve!` : `${evolutionLevel - level} more levels until ${name} is ready to evolve!`)

  function announce(text) {
    message = text
    messageCount += 1
  }

  function levelUp() {
    level += 1
    announce(`${name} is now level ${level}. ${evolutionStatus}`)
  }

  function levelDown() {
    if (level === 1) {
      announce(`Looks like ${name} has reached level ${level}. It all goes up from here!`)
      return
    }

    level -= 1
    announce(`${name} is now level ${level}. ${evolutionStatus}`)
  }
</script>

<article>
  <h2>{name}</h2>

  <dl>
    <dt>Level</dt>
    <dd>{level}</dd>
    <dt>Evolution</dt>
    <dd>{evolutionStatus}</dd>
  </dl>

  <div class="buttons">
    <button type="button" onclick={levelUp}>Level Up {name}</button>
    <button type="button" onclick={levelDown}>Level Down {name}</button>
  </div>

  <div class="status" role="status">
    {#key messageCount}
      <p>{message}</p>
    {/key}
  </div>
</article>

<style>
  article {
    overflow: hidden;
    border: 3px solid #1e40af;
    border-radius: 1rem;
    background: #ffffff;
    color: #172554;
  }

  h2 {
    margin: 0;
    padding: 1rem 1.5rem;
    background: #1e40af;
    color: #ffffff;
    font-size: 2rem;
  }

  dl {
    margin: 1.5rem;
  }

  dt {
    font-weight: bold;
  }

  dd {
    margin: 0 0 1rem;
    font-size: 1.5rem;
  }

  .buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin: 1.5rem;
  }

  button {
    flex: 1 1 10rem;
    padding: 0.75rem 1rem;
    border: 0;
    border-radius: 0.5rem;
    background: #1d4ed8;
    color: #ffffff;
    font: inherit;
    font-weight: bold;
    cursor: pointer;
  }

  button:hover {
    background: #1e3a8a;
  }

  button:focus-visible {
    outline: 3px solid #172554;
    outline-offset: 3px;
  }

  .status {
    min-height: 4rem;
    padding: 0 1.5rem;
    background: #dbeafe;
  }

  .status p {
    margin: 0;
    padding: 1rem 0;
  }
</style>
