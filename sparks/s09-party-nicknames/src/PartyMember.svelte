<script lang="ts">
  // Everything one member's row needs, in one place.
  interface Props {
    // nickname is '' until someone gives this member one.
    pokemon: { id: number; name: string; nickname: string; sprite: string | null; level: number }
    onremove: () => void
    onlevelup: () => void
  }

  // This component only READS pokemon. To change anything, it calls a
  // callback, and PartyList (which owns the party) makes the change.
  let { pokemon, onremove, onlevelup }: Props = $props()

  // Show the nickname if there is one. $derived keeps it up to date
  // when the nickname changes.
  const shownName = $derived(pokemon.nickname || pokemon.name)
</script>

<li>
  <!-- Sprite + name sit side by side in this row, and the row is centered as a unit. -->
  <div class="identity">
    <!-- A few Pokémon have no sprite (null). -->
    {#if pokemon.sprite}
      <img src={pokemon.sprite} alt={`Front sprite of ${shownName}`} width="96" height="96" />
    {/if}
    <div>
      <h3>{shownName}</h3>
      <p class="level">
        <!-- With a nickname, also show the species so it's still clear who this is. -->
        {#if pokemon.nickname}{pokemon.name} · {/if}Level {pokemon.level}
      </p>
    </div>
  </div>
  <!-- Grouping the buttons keeps them side by side, and they wrap together on narrow screens. -->
  <div class="actions">
    <button type="button" class="levelup-button" onclick={onlevelup}>Level up {shownName}</button>
    <button type="button" class="remove-button" onclick={onremove}>Remove {shownName}</button>
  </div>
</li>

<style>
  /* The card stacks its two rows (identity, then buttons) top to bottom,
     and align-items: center centers each row horizontally. */
  li {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 0.75rem;
    padding: 0.75rem 1rem 1rem;
    border: 1px solid #bfdbfe;
    border-radius: 0.75rem;
    background: #ffffff;
    color: #172554;
  }

  /* Inside the identity row, the sprite and text sit side by side. */
  .identity {
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }

  /* PokéAPI sprites have a lot of empty, see-through space around the
     Pokémon. A negative margin lets that space overlap its neighbors,
     so the card doesn't look padded on one side. */
  img {
    margin: -1rem -0.5rem;
  }

  h3 {
    font-size: 1.125rem;
    line-height: 1.2;
  }

  h3,
  .level {
    margin: 0;
  }

  .level {
    color: #1e40af;
    font-size: 0.875rem;
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.5rem;
  }

  button {
    padding: 0.4rem 0.8rem;
    border: 2px solid #1d4ed8;
    border-radius: 999px;
    font: inherit;
    font-size: 0.875rem;
    font-weight: bold;
    cursor: pointer;
  }

  /* Level up is the secondary action: outlined, so the two buttons
     look different by shape AND color, not color alone. */
  .levelup-button {
    background: #ffffff;
    color: #1d4ed8;
  }

  .levelup-button:hover {
    background: #dbeafe;
  }

  .remove-button {
    background: #1d4ed8;
    color: #ffffff;
  }

  .remove-button:hover {
    background: #1e3a8a;
    border-color: #1e3a8a;
  }

  /* The cards are always white, so this outline must always be dark. */
  button:focus-visible {
    outline-color: #172554;
  }
</style>
