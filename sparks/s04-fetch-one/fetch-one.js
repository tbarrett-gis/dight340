// ---- DATA ----
// Change this to 'pikachuu' (misspelled) to test the error message.
const name = 'pikachuu';

// ---- FIND ----
const status = document.querySelector('#status');
const card = document.querySelector('#card');

// ---- RENDER: DOM methods only (same idea as Spark 2) ----
function render(pokemon) {
  const heading = document.createElement('h2');
  heading.textContent = pokemon.name;

  const img = document.createElement('img');
  img.src = pokemon.sprites.front_default;
  img.alt = `Front sprite of ${pokemon.name}`;

  // PokéAPI gives types as [{ type: { name: 'electric' } }, ...]
  const typeList = document.createElement('ul');
  for (const entry of pokemon.types) {
    const li = document.createElement('li');
    li.textContent = entry.type.name;
    typeList.append(li);
  }

  const typeLabel = document.createElement('p');
  typeLabel.textContent = 'Types:';

  card.replaceChildren(heading, img, typeLabel, typeList);
}

// ---- LOAD ----
async function loadPokemon() {
  status.textContent = 'Loading…';

  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

    // A misspelled name gives a 404, but fetch does NOT throw for that.
    // So we check response.ok ourselves and throw before calling .json().
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const pokemon = await response.json();
    render(pokemon);
  } catch (error) {
    if (error.message.startsWith('HTTP')) {
      card.textContent = `Oh no, "${name}" cannot be found! Please check your spelling and try again.`;
    } else {
      card.textContent = `Looks like you're offline. Please reconnect and try again!`;
    }

  } finally {
    // Runs whether it worked or failed, so "Loading…" always goes away.
    status.textContent = '';
  }
}

loadPokemon();
