<script>
  import Panel from './Panel.svelte'
  import PartyList from './PartyList.svelte'
  import NicknameForm from './NicknameForm.svelte'
  import TeamSummary from './TeamSummary.svelte'
</script>

<header>
  <h1>Party Nicknames</h1>
  <p><a href="../../">Back to the hub</a></p>
</header>

<main>
  <!-- Two columns on wide screens, one on narrow ones (see the style below). -->
  <div class="layout">
    <Panel title="Your Party">
      <PartyList />
    </Panel>

    <div>
      <Panel title="Rename a Member">
        <NicknameForm />
      </Panel>
      <Panel title="Team Summary">
        <TeamSummary />
      </Panel>
    </div>
  </div>
</main>

<style>
  /* auto-fit + minmax: as many 18rem-wide columns as fit, else one. */
  .layout {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(18rem, 1fr));
    gap: 2rem;
    align-items: start;
  }
</style>
