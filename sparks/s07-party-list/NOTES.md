# NOTES — S07 · Party List

## Intent
The point of this exercise is to fix a totally broken "Render Party" page so that a trainer can view his Pokemon from his phone with ease. The main issues we will hope to address here are: 1) Fix the loading page (and add a message), 2) Handle a misspelled name, 3) Allow for dynamic Pokemon removal that doesn't require a mouse, 4) Keep the correct focus on the adjacent element after removal instead of dropping back to the top, and 5) Including a proper indication for an empty party instead of having a blank page. This really is an exercise in building out the page for accessibility and implementation for the convenience of the trainer.

Prediction: (1) The "Loading the party..." message will require `{#await} … {:then} … {:catch} … {/await}` syntax. (2) Handing the error of a mispelled name will also require the aforementioned await, then, and catch syntax as well as a key to properly identify (or in this case, won't be able to indentify) the reference Pokemon. (3) removing Pokemon will require event attributes (which run the function when prompted to remove the Pokemon), this will also need to fix `a11y_click_events_have_key_events` that runs on `<span onclick>` to that the remove button is clickable with more than just a mouse. (4) Event attributes will need to be referenced after running the remove Pokemon function, but ensuring that the focus remains is actually an enigma to me, I'll figure this out when we deploy the code. (5) Making sure a message shows when the party is empty will be linekd to the remove code (using event attributes) but itself will require `{:else}` inside `{#each}` (like `{:else}<li>Your party is empty.</li>`).

What it used: (1) Loading the party did indeed use `{#await} … {:then} … {:catch} … {/await}` syntax as well as `fetch(...)` and `response.status === 404` when the PokeAPI couldn't find the record. (2) `response.status === 404` and `throw new Error(...)` were used when a Pokemon was misspelled, (3) `onclick={() => removeMember(pokemon.id)}` removed the Pokemon (I was wrong about some of the specific functions), (4) and I was the one to build out the focus code which was as follows:
```
if (removeButtons.length === 0) {
      heading.focus()
    } else if (index > lastPosition) {
      removeButtons[removeButtons.length - 1].focus()
    } else {
      removeButtons[index].focus()
    }
```
whih used a simple `if` statement that determined what should happen to the focus based on where we were clicking. The whole notion of removing the buttons and fixing the focus was: When you click the remove button, first the Pokemon's position is saved as `index`, then the Pokemon is removed the page waits to update, and then the `moveFocus(index)` function runs which gives the saved number to `moveFocus()`. (5) The header is displayed alone when the Pokemon were removed, so the message of an empty party is displayed, this was simple.

One important note was that of using keys thoughout to identify Pokemon in the party: under `<main>` in the `App.svelte` file, individual Pokemon records are called by key (for id) as `{#each party as pokemon (pokemon.id)}` which allows each record to be associated with the specific Pokemon. In doing this assignment, I learned that not having the `#each` key meant that the ID for each record would have been set by the rows, which when deleting a specific Pokemon, shifts and created an unreliable chain of being able to alter the party. Thus, the importance of associating every record with its proper ID as pulled with a key from the APi.


## AI Use
I had AI (Claude Code, v2.1.332, Opus 5.5) set up the directory and initialize all of the files. While the first pass was succcessful, the way that Claude set up the Human TODO assignment required me to take its original code and rewrite it with differing syntax than what was suggested, so I eventually had to pass it an updated `if` statement block that I had been working on, and rewrite the entire TODO task, which it (after a few tries) finally successfully completed alongside proper conceptual explanation of how the index and focus actually worked. After that, I added my own code (attached above).

## Accepted / Changed / Rejected
As mentioned above, outside of initialization I had to push back A TON on Claude this go around. In more specific details, after prompting, planning, initialization (inclouding `App.Svelte`), and then environment buildout, I was given a Human TODO task where Claude gave me a block to write with some general instructions but no description of why this function was needed or what to develop with minor syntactical suggestions. After making a feeble attempt, I asked for clarification:
```
"I don't understand the variables well enough to know what to plug in where. `party` seems to be the `$state` of the individual pulled from the API, and message is enabled as a blank string at the beginning. I don't know how to call index and my attempt:
      if (party) {            // are there no buttons left?
        status.focus()         // which element is always on the page?
      } else {
        const nextIndex = index   // the same position, but never past the last button
        removeButtons[nextIndex].focus()
      }
  Did nothing really, it still doesn't tab properly... First, why is it helpful to know what comes after you remove Meltan and Patrat, and second, what do your comments even mean? `Status` is always on the page to tell you if you have a party or not, and the amount of buttons left are up to the user's discretion (how many times they click) not the code. What do I make of this?"
```
After this Claude, suggested that I completely overhaul the `if` conditional statement overall, using `heading.focus()` instead, appending a `Math.min()` statement, and completely changing the original structure which I rejected outright. I asked Claude to revisit the task and completely redo it, especially since it felt like Claude was asking me to complete an assignment by rewriting the instructions and inserting my own code ex nihilo. I asked for a complete deep-dive on how the index and focus functions are interconnected, what they do to one another, and how this whole thing was even meant to work conceptually before rewriting the code, after which I asked that it drop the notion of using `removeButtons[nextIndex].focus(Math.min(___, ___))`, etc. and had it finalize a syntax structure that I could work on. That included the final `if/else structure`, Claude verified using the `heading.focus()` lines, and helping me identify the `index > lastPosition` fix. After that, I was able to easily solve the task by myself.

My final TODO statement was different from the original spark (S02) where originally, I coded an entire whale of a block that created an element for each member of the party (as part of a `for` loop) that manually assigned the name, nickname, etc. of each Pokemon, created constants for Level Up and Down buttons, and then appended the buttons to the record. While this exercise needed to only display the name, today's code was significantly simpler by simply allowing me to remove the buttons and shift the focus based on a simple parameter of removing the focused buttons if they `===` 0, was greater or less than the legnth of the remaining index, or matched the previous index number. Both serve completely different functions (initializing the setup vs. matching focus on buttons) but they both needed and handled buttons from completely different angles.

## Dig Deeper
I had no idea even what a tick was before this assignment, so I decided to dig deeper by reading documentation on it at Svelte's site here: `https://svelte.dev/docs/svelte/lifecycle-hooks#tick`. It was here that instead of having an "after update hook" like other codebases, they instead have you use `tick` to update the page before continuing (which was important for our implementation of deleting a Pokemon, recording the index number, and then assigning the focus, dynamically, to that index number and then updating the page view). The goal of tick, in short, is to return a Promise after the statechange resolves.

## Open Questions
One interesting question I had was, "If you were to try and deploy a focus change in any other program (not Svelte) what would be different about implementation? And what makes Svelte simpler when it comes to using focus, or does it at all?" After digging in, I learned that simply, focus is a browser task and that every program handles this different. In our case, we had to create a function determining what `focus()` was supposed to do after removing buttons.