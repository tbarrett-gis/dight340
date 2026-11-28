// ---- DATA ----
// Same six starters as Spark 2.
const starterNames = ['pikachu', 'psyduck', 'snorlax', 'charmander', 'gastly', 'jigglypuff'];
const MAX_PARTY = 6;

// `let` because loadParty() replaces it, and adds/replaces change it.
let party = [];

// The Pokémon waiting to join while the "party is full" dialog is open.
let pending = null;

// ---- FIND ----
const form = document.querySelector('#add-form');
const input = document.querySelector('#name-input');
const addButton = document.querySelector('#add-button');
const status = document.querySelector('#status');
const list = document.querySelector('#party');
const dialog = document.querySelector('#replace-dialog');
const replaceMessage = document.querySelector('#replace-message');
const removeSelect = document.querySelector('#remove-select');

// ---- FETCH ONE (Spark 4, but `name` is now a parameter) ----
// Returns just the parts we use: { name, sprite, types }.
async function fetchPokemon(name) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);

  // A misspelled name gives a 404, but fetch does NOT throw for that.
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();
  return {
    name: data.name,
    sprite: data.sprites.front_default,
    types: data.types.map((entry) => entry.type.name),
  };
}

// ---- RENDER: DOM methods only (Spark 2 and 4) ----
function render() {
  list.replaceChildren();

  for (const pokemon of party) {
    const li = document.createElement('li');

    const heading = document.createElement('h3');
    heading.textContent = pokemon.name;
    li.append(heading);

    // A few Pokémon have no sprite (null), so only add an image if there is one.
    if (pokemon.sprite) {
      const img = document.createElement('img');
      img.src = pokemon.sprite;
      img.alt = `Front sprite of ${pokemon.name}`;
      li.append(img);
    }

    const types = document.createElement('p');
    types.className = 'types';
    types.textContent = `Types: ${pokemon.types.join(', ')}`;
    li.append(types);

    list.append(li);
  }
}

// ---- LOAD THE STARTING PARTY (Spark 3, upgraded to Promise.allSettled) ----
// To test: misspell one name in starterNames (e.g. 'psyduckk') and reload.
async function loadParty() {
  status.textContent = 'Loading your party…';

  // .map() starts all six fetches right now, in parallel.
  // allSettled waits for every one and NEVER rejects, so no try/catch here.
  // Each result is { status: 'fulfilled', value } or { status: 'rejected', reason }.
  const results = await Promise.allSettled(starterNames.map((name) => fetchPokemon(name)));

  // Keep the Pokémon that loaded.
  party = results
    .filter((result) => result.status === 'fulfilled')
    .map((result) => result.value);

  // Results come back in the same order as starterNames, so index matches name.
  const failed = starterNames.filter((name, index) => results[index].status === 'rejected');

  render();

  if (failed.length === 0) {
    status.textContent = `Loaded ${party.length} Pokémon.`;
  } else if (party.length === 0) {
    status.textContent = 'Your party could not load. Check your connection and refresh the page.';
  } else {
    status.textContent = `Loaded ${party.length} Pokémon. Could not load: ${failed.join(', ')}.`;
  }

  // Only now is it safe to add, because `party` won't be overwritten anymore.
  addButton.disabled = false;
}

// ---- ADD ONE FROM THE FORM ----
async function handleAdd(event) {
  event.preventDefault(); // stop the browser reloading the page

  // PokéAPI names are lowercase with hyphens, e.g. "mr-mime".
  const name = input.value.trim().toLowerCase().replaceAll(' ', '-');

  // Disabled = can't be pressed (or triggered by Enter) twice while we wait.
  addButton.disabled = true;
  status.textContent = `Looking up ${name}…`;

  try {
    const pokemon = await fetchPokemon(name);

    if (party.length < MAX_PARTY) {
      party.push(pokemon);
      render();
      status.textContent = `${pokemon.name} joined your party.`;
      form.reset();
    } else {
      askToReplace(pokemon);
    }
  } catch (error) {
    if (error.message.startsWith('HTTP')) {
      status.textContent = `Oh no, "${name}" cannot be found! Please check your spelling and try again.`;
    } else {
      status.textContent = `Looks like you're offline. Please reconnect and try again!`;
    }
  } finally {
    addButton.disabled = false;
  }
}

// ---- PARTY FULL: ask who to swap out ----
function askToReplace(pokemon) {
  pending = pokemon;
  status.textContent = `Your party can't have more than ${MAX_PARTY} Pokémon. Choose one to replace.`;
  replaceMessage.textContent = `Your party can't have more than ${MAX_PARTY} Pokémon. Choose one to remove so ${pokemon.name} can join.`;

  // One <option> per party member. The value is its position in the array.
  removeSelect.replaceChildren();
  party.forEach((member, index) => {
    const option = document.createElement('option');
    option.value = index;
    option.textContent = member.name;
    removeSelect.append(option);
  });

  // Esc does NOT change returnValue, so clear the old one first.
  dialog.returnValue = '';
  dialog.showModal();
}

// Runs however the dialog closes: Replace, Cancel, or Esc.
function handleDialogClose() {
  if (dialog.returnValue === 'replace') {
    const index = Number(removeSelect.value);
    const removed = party[index];
    party[index] = pending; // new Pokémon takes the same spot
    render();
    status.textContent = `${removed.name} left and ${pending.name} joined your party.`;
    form.reset();
  } else {
    status.textContent = `Cancelled. ${pending.name} did not join, and your party is unchanged.`;
  }

  pending = null;
  input.focus(); // send keyboard users back to the form
}

form.addEventListener('submit', handleAdd);
dialog.addEventListener('close', handleDialogClose);

loadParty();
