<script lang="ts">
  import type { Snippet } from 'svelte'

  // A Panel needs a title (text) and children (whatever goes between
  // <Panel> and </Panel>). Snippet is Svelte's type for "a chunk of markup".
  interface Props {
    title: string
    children: Snippet
  }

  let { title, children }: Props = $props()

  // $props.id() makes an id that's unique to this Panel, so two Panels
  // on one page never share an id.
  const headingId = $props.id()
</script>

<section aria-labelledby={headingId}>
  <h2 id={headingId}>{title}</h2>
  {@render children()}
</section>

<style>
  section {
    margin-bottom: 2rem;
  }
</style>
