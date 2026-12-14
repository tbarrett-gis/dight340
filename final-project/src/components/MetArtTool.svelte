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
  const FADE_MS = 350; // matches the CSS transition below

  const message = $derived(
    {
      start: '',
      loading: `Looking through ${label} at the Met…`,
      ready: artwork ? `Showing ${artwork.title}.` : '',
      empty: `Nothing to show for ${label}. Try another search.`,
      error: "The Met's collection didn't answer. Check your connection and try again.",
    }[status]
  );

  const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

  // Resolves once the picture is downloaded and ready to draw. A broken or very
  // slow picture must not trap the visitor on "Loading", so we give up after 8s.
  function pictureReady(src: string) {
    const picture = new Image();
    picture.src = src;
    return Promise.race([picture.decode().catch(() => {}), wait(8000)]);
  }

  async function load() {
    requestNumber += 1;
    const mine = requestNumber;
    status = 'loading';
    const faded = wait(FADE_MS);
    try {
      const key = JSON.stringify(filters);
      const ids = savedIds.get(key) ?? (await findIds(filters));
      savedIds.set(key, ids);
      const found = await drawArtwork(ids, { skipId: artwork?.id });
      // Swap only when the picture is ready AND the old work has faded, so the
      // picture and its text always change together, out of sight.
      if (found) await pictureReady(found.image);
      await faded;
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
    {#if status === 'ready' || status === 'loading'}
      <div class="display">
        {#if artwork}
          <!-- inert: the old work can't be clicked while it's faded. -->
          <div class="artwork" class:waiting={status === 'loading'} inert={status === 'loading'}>
            {#key artwork.id}<Artwork {artwork} />{/key}
          </div>
        {/if}
        <!-- Hidden from screen readers: the status line above already says it. -->
        <div class="loading" class:shown={status === 'loading'} aria-hidden="true">Loading…</div>
      </div>
    {/if}
  </div>
</div>

<style>
  .tool { background: #0d0f10; }
  .controls { padding: 1.1rem 1.25rem 1.25rem; border-bottom: 1px solid var(--line); background: #15181a; }
  .result { padding: 0.8rem 1.25rem 1.25rem; }
  p { min-height: 1.3rem; margin: 0 0 0.8rem; color: var(--muted); font-size: 0.8125rem; }
  /* The fixed minimum height keeps the card from jumping between works. */
  .display { position: relative; display: grid; align-items: center; min-height: 25rem; overflow: hidden; }
  .artwork { transition: opacity 0.35s ease, filter 0.35s ease; }
  .waiting { opacity: 0.22; filter: blur(9px); }
  .loading {
    position: absolute;
    inset: 0;
    display: grid;
    place-items: center;
    font-size: 1.0625rem;
    letter-spacing: 0.04em;
    opacity: 0;
    transition: opacity 0.35s ease;
    pointer-events: none;
  }
  .shown { opacity: 1; }
</style>
