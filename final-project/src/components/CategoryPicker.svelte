<script lang="ts">
  type Category = { id: string; label: string };
  // onpick is a callback prop: the parent decides what happens after a click.
  let { categories, selected, onpick }: {
    categories: Category[];
    selected: string | null;
    onpick: (id: string) => void;
  } = $props();
</script>

<fieldset>
  <legend>Select a Category to Preview</legend>
  {#each categories as category (category.id)}
    <button
      class="button edge"
      type="button"
      aria-pressed={category.id === selected}
      onclick={() => onpick(category.id)}
    >
      {category.label}
    </button>
  {/each}
</fieldset>

<style>
  /* Four equal columns make two full rows of four. */
  fieldset { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.45rem; margin: 0; padding: 0; border: 0; }
  legend { padding: 0; margin-bottom: 0.5rem; color: var(--muted); font-size: 0.8125rem; font-style: italic; }
  button { min-height: 34px; padding: 0.2rem 0.4rem; font-size: 0.8125rem; }
  button[aria-pressed='true'] { background: var(--accent); color: var(--bg); }
  @media (max-width: 640px) { fieldset { grid-template-columns: repeat(2, 1fr); } }
</style>
