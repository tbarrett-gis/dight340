<script lang="ts">
  import { untrack } from 'svelte';
  import Artwork from './Artwork.svelte';
  import CategoryPicker from './CategoryPicker.svelte';
  import SearchForm from './SearchForm.svelte';
  import { CATEGORIES, drawArtwork, findIds } from '../lib/met.js';

  type Art = NonNullable<Awaited<ReturnType<typeof drawArtwork>>>;
  // The work fetched when the site was built, so the tool never opens empty.
  let { firstArtwork = null }: { firstArtwork?: Art | null } = $props();

  // This component owns all the data. The three inside it only show it,
  // or report what the visitor did.
  // untrack: we only want the first value, as a starting point.
  let artwork: Art | null = $state(untrack(() => firstArtwork));
  let status: 'start' | 'loading' | 'ready' | 'empty' | 'error' = $state(untrack(() => (firstArtwork ? 'ready' : 'start')));
  let selected: string | null = $state(null);
  let label = $state('');

  // Search results we already have, so a second click needs one request, not two.
  const savedIds = new Map<string, number[]>();
  let filters: Record<string, string | number | boolean> = {};
  let requestNumber = 0;

  const message = $derived(
    {
      start: '',
      loading: `Looking through ${label} at the Met…`,
      ready: artwork ? `Showing ${artwork.title}.` : '',
      empty: `Nothing to show for ${label}. Try another search.`,
      error: "The Met's collection didn't answer. Check your connection and try again.",
    }[status]
  );

  async function load() {
    requestNumber += 1;
    const mine = requestNumber;
    status = 'loading';
    try {
      const key = JSON.stringify(filters);
      const ids = savedIds.get(key) ?? (await findIds(filters));
      savedIds.set(key, ids);
      const found = await drawArtwork(ids, { skipId: artwork?.id });
      // If the visitor clicked again while we waited, drop this older answer.
      if (mine !== requestNumber) return;
      artwork = found;
      status = found ? 'ready' : 'empty';
    } catch {
      if (mine === requestNumber) status = 'error';
    }
  }

  function pickCategory(id: string) {
    const category = CATEGORIES.find((item) => item.id === id);
    if (!category) return;
    selected = id;
    label = category.label;
    filters = category.filters;
    load();
  }

  function search(term: string) {
    selected = null;
    label = `“${term}”`;
    filters = { q: term };
    load();
  }
</script>

<div class="tool edge">
  <div class="controls">
    <CategoryPicker categories={CATEGORIES} {selected} onpick={pickCategory} />
    <SearchForm onsearch={search} />
  </div>

  <div class="result">
    <!-- Always on the page, so screen readers hear each change. -->
    <p role="status">{message}</p>
    {#if status === 'error'}
      <button class="button edge" type="button" onclick={load}>Try Again</button>
    {/if}
    {#if artwork && (status === 'ready' || status === 'loading')}
      <div class="artwork" class:waiting={status === 'loading'}>
        <Artwork {artwork} />
      </div>
    {/if}
  </div>
</div>

<style>
  .tool { background: #0d0f10; }
  .controls { padding: 1.1rem 1.25rem 1.25rem; border-bottom: 1px solid var(--line); background: #15181a; }
  .result { padding: 0.8rem 1.25rem 1.25rem; }
  p { min-height: 1.3rem; margin: 0 0 0.8rem; color: var(--muted); font-size: 0.8125rem; }
  .artwork { transition: opacity 0.2s; }
  .waiting { opacity: 0.4; }
</style>
