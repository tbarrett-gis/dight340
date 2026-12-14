<script lang="ts">
  import { checkSearch } from '../lib/met.js';

  let { onsearch }: { onsearch: (term: string) => void } = $props();
  let term = $state('');
  let error = $state('');
  let input: HTMLInputElement;

  function submit(event: SubmitEvent) {
    event.preventDefault(); // stay on this page
    error = checkSearch(term);
    if (error) input.focus();
    else onsearch(term.trim());
  }
</script>

<!-- novalidate turns off the browser's own pop-up, so ours is the only message. -->
<form onsubmit={submit} novalidate>
  <label for="met-search">Or Search for Something Yourself (ex. Egyptian Art)</label>
  <div>
    <input
      id="met-search"
      type="search"
      autocomplete="off"
      bind:this={input}
      bind:value={term}
      aria-invalid={error ? 'true' : undefined}
      aria-describedby="met-search-error"
    />
    <button class="button edge" type="submit">Search</button>
  </div>
  <p id="met-search-error" role="alert">{error}</p>
</form>

<style>
  form { margin-top: 1rem; }
  label { display: block; margin-bottom: 0.5rem; color: var(--muted); font-size: 0.8125rem; font-style: italic; }
  div { display: flex; gap: 0.45rem; }
  input { flex: 1; min-width: 0; min-height: 36px; padding: 0.2rem 0.75rem; border: 1px solid #6d777c; border-radius: 0; background: var(--bg); color: var(--ink); font: inherit; }
  input[aria-invalid] { border-color: var(--coral); }
  button { min-height: 36px; padding-block: 0.2rem; font-size: 0.8125rem; }
  p { margin: 0.45rem 0 0; color: var(--coral); font-size: 0.8125rem; }
  p:empty { margin: 0; }
</style>
