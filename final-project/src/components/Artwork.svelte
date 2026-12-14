<script lang="ts">
  type Art = {
    title: string;
    image: string;
    url: string;
    facts: { label: string; value: string }[];
  };
  let { artwork }: { artwork: Art } = $props();
</script>

<article>
  <img src={artwork.image} alt="{artwork.title}, from the Met collection" decoding="sync" />
  <div>
    <h3>{artwork.title}</h3>
    <dl>
      {#each artwork.facts as fact (fact.label)}
        <div><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
      {/each}
    </dl>
    <p><a href={artwork.url}>See It at the Met<span class="hidden">: {artwork.title}</span></a></p>
  </div>
</article>

<style>
  article { display: grid; grid-template-columns: 1.25fr 1fr; gap: 1.6rem; align-items: center; }
  img { display: block; width: 100%; height: 20rem; object-fit: contain; }
  h3 { margin: 0 0 0.75rem; font-size: 1.2rem; overflow-wrap: anywhere; }
  dl { margin: 0; border-top: 1px solid var(--line); }
  dl div { padding: 0.45rem 0; border-bottom: 1px solid var(--line); }
  dt { color: var(--muted); font-size: 0.8125rem; }
  dd { margin: 0; font-size: 0.875rem; }
  p { margin: 0.8rem 0 0; }
  a { color: var(--accent); }
  .hidden { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  @media (max-width: 640px) { article { grid-template-columns: minmax(0, 1fr); } }
</style>
