# NOTES — P01 · Async Party

## Intent
The point of this prototype is to build a slick interface that uses JavaScript to allow a trainer to plan his party of six Pokemon by displaying them all, as pulled from the PokeAPI. This is supposed to helpful because it allows them to visually plan their party while allowing them to swap out characters for others. We also set this up so that when the party is full (up to 6 Pokemon), any attempt to add another character tells them that they can't exceed a party of six, and then provides a dropdown to select a Pokemon to remove. After that form is submitted, the Pokemon selected is removed and the searched Pokemon is added to the party. 

## AI use
I had AI (Claude Code, v2.1.332, Opus 5.5) create a plan for execution and after adjusting its conceptual ideas for the prototype (including what it should do to handle when the party is filled and if a user tries to add another Pokemon), I accepted its code, had it adjust styling, and then went ahead with the TODO human addition.

The JavaScript I added was the `catch(error)` bit (I have included the whole try... catch statement for context):
```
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
```
which was similar to the work I did in Sparks 03 and 04, which caught the errors of if a spelling mistake was made and also if the network wasn't correct. 

## Accepted / changed / rejected
I accepted the first instance of the code that Claude gave me, which included a `dialog.showModal()` command that allowed me to make it so that if the user tried to add a Pokemon when the party was filled, the page would prompt them to swap an existing member out for the new addition. If they wanted to back out, this command allowed them to hit Esc and wouldn't let them do anything else on the page until resolved. I had never heard of this before and accepted the addition, I also looked into this on MDN to better understand what it was capable of.

After accepting the original instance of the code, I rejected all of the styling of the cards just simply because it didn't look super stellar, so we made a few quick tweaks to the css to ensure centered text and sprites, and also acommodate a 3x2 grid.

To exceed expectations as part of this prototype, I returned back to the principle of S03 which used `Promise.all` to load all of the Pokemon in parallel, allowing each to load in just over 1 sec instead of 3 sec. In this assignment, we also used the similar `Promise.allSettled()` which never rejects anything but instead sends the request to the API, determines if the query status is fulfilled or rejected, after which `filter()` filters the successes, and `map()` maps all fulfilled (which actually does tap the API) into the page while any failures are flagged. We used `Promise.allSettled()` instead of `Promise.all` because if we used the latter, a single rejection would have failed the query and meant that nothing could have been printed onto the page. Using the former allows us to filter and then print all fulfilled instead.

## Dig deeper
As part of the included above, I looked into the MDN page "Promise.allSettled()" (`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled`) section which helped me understand that it passes an iterable (didn't know that word until now, it's like an array) of promises and that it is helpful to run "when you have multiple asynchronous tasks that are not dependent on one another to complete successfully, or you'd always like to know the result of each promise." This was helpful in our case because we needed to still have an incomplete set of tiles for Pokemon should one of the default be misspelled (thus not breaking the output altogether but showing an incomplete tileset), which to do, we needed to run and return independently of one another.

## Open questions
Other than testing for network speed (which I had previously tested by blocking request domains because I didn't know that I could go "offline" and test without refreshing, I didn't do it earlier because I would refresh and get the dino game), and testing for connection errors, what other common "tests" should I always think to run? I'd love to have a mental checklist of things to always test when deploying code.