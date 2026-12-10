# NOTES — S03 · Promise Party


## Intent
The point of this exercise is to 1) load a Pokemon party in parallel using promises and 2) test for if an error is properly caught. In this exercise, the user is pulling from his array of Pokemon, which if it is complete then will load all in parallel (using Promise.all) by running through the fake `loadPokemon(name)` to load the party. If it fails (which we test by adding `missingno` to the array of Pokemon characters), then the error will be caught and a message will be printed. The user should see an initial loading page, and either the rendered Pokemon or a message saying `"No Pokémon called missingno."`

## AI use
I had AI (Claude Code, v2.1.327, Opus 5.5) act as my moderator as I initialized the spark. It first wrote the code that used `loadPokemon` to load each pokemon one after the other as per the instructions (which after testing in DevTools in Brave, showed that the Pokemon loaded in 3005.79ms because the Pokemon were loaded after the previous loaded), which I approved and then had it edit the code to render the party in parallel (after which the Pokemon would render in 1001.94ms, all in tandem). Both of these edits were approved by me. At this point I had misunderstood the instructions (because I actually didn't know what `missingno` even was until I looked it up and realized it was a Pokemon thing, not a code thing embrassingly), and asked Claude for a brief review of several JavaScript concepts up to this point, including all the concepts from the start of the class until the present to refresh my mind and understand the scope of this assignment. After completing that, it asked me to complete the rest of the assignment, to which I added `missingno` ot the array, tested in in DevTools, added the code that caught and printed the error message, and then reverted to its final form so that it does print the party of three.

## Accepted / changed / rejected
I accepted the first two instances of the code (the first that rendered the party in a row, the second loaded the Pokemon in parallel, so in a single second instead of three). After that and a review I mention above (in AI use), I then wrote the rest of the code myself. I allowed Claude to give me hints as to conceptual understandings of the code when I was lost but I didn't end up actually rejecting any of AI's code (this was a super simple project) and completed the human portion by myself.

For the `TODO(human)` section, I simply added ```status.textContent = `${error.message}.`;```  so that I could quickly call the error message already supplemented:
```
function render(party) {
  list.replaceChildren();
  for (const pokemon of party) {
    const li = document.createElement('li');
    li.textContent = pokemon.name;
    list.append(li);
  }
}
```


## Dig deeper
For this section, I wanted a refresher on asynchronous functions (appropriate given the lesson), which was found at `https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function` and also on the await operator (`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/await`). In the former case, I was able to reorient myself on the content's syntax (with `async function` creating an object and then returning a `Promise`), which I just wanted a refresher on. Understanding the `await` operator was also helpful because it helped me realize that it not only enables "asynchronous, promise-based behavior," but also does it in a way that it is not only cleaner but also doesn't require you to configure the `Promise` chain. 

## Open questions
I actually realized from this assignment that the reason we use something like Svelte to save us time and headache when it comes to managing the mess of global code. I understood the value of components in terms of organization but didn't realize it was also to avoid other issues of code breaking because global code leans on one another implicitly. One question I have is this--what else does Astro or Svelte do when it comes to managing lower level code? Are some of the functions built to handle entire code structures to alleviate the weight of actually getting the program or app to compile properly? If so, how?