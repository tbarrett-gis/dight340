// ---- FAKE LOADER (from the Async 1 unit page; do not edit) ----
// Waits 1 second, then gives back { name }, or fails for 'missingno'.
const loadPokemon = (name) =>
  new Promise((resolve, reject) => {
    setTimeout(() => {
      if (name === 'missingno') reject(new Error(`No Pokémon called ${name}`));
      else resolve({ name });
    }, 1000);
  });

// ---- DATA ----
// Added 'missingno' to this list, it throws a properly caught failure message.
const names = ['pikachu', 'psyduck', 'snorlax'];

// ---- FIND ----
const list = document.querySelector('#party');
const status = document.querySelector('#status');

// ---- RENDER: same idea as Spark 2, DOM methods only ----
function render(party) {
  list.replaceChildren();
  for (const pokemon of party) {
    const li = document.createElement('li');
    li.textContent = pokemon.name;
    list.append(li);
  }
}

// ---- LOAD: VERSION 2, all at once with Promise.all ----
// (Version 1 used `await` inside a for loop: party: ~3005 ms.)
async function loadParty() {
  status.textContent = 'Loading your party…';
  console.time('party');

  try {
    // .map() calls loadPokemon for every name RIGHT NOW, so all the
    // 1-second timers start together. We get back an array of promises.
    const promises = names.map((name) => loadPokemon(name));

    // Promise.all waits for ALL of them. If any one rejects, it jumps
    // straight to `catch` and the other results are thrown away.
    const party = await Promise.all(promises);

    render(party);
    status.textContent = `Loaded ${party.length} Pokémon.`;
  } catch (error) {
    // TODO(human): tell the user (on the page, not just the console)
    // what went wrong. `error.message` holds the loader's message.
    status.textContent = `${error.message}.`;
  } finally {
    // `finally` runs whether it worked or failed, so the timer always stops.
    console.timeEnd('party');
  }
}

loadParty();
