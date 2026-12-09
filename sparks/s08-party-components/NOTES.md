# NOTES — S08 · Party Components

## Intent
This spark is meant to take the build that we developed in Spark 7 (which allows a trainer to view his Pokemon from his phone with ease, including removing specific Pokemon from the party) and enhance the program so that everything is split into components. This way if there is a problem with the code we cna know where to look instead of being forced to debug something small in a huge `app.Svelte` file. This is also helpful as data flows down through the components "tree" so that a component's "child" can read but not change the data (such as where `PartyList.svelte` hands `PartyMember.svelte` its Pokemon). As Claude put it while explaining this conceptually to me, "props go down and callbacks come up."

## AI Use
I had AI (Claude Code, v2.1.332, Opus 5.5) set up the directory and initialize all of the files, and accepted its initial build though I did have it fix the UI (as described below). After that point, no other code was needed from the agent so I built the HUMAN (TODO) section below:

```
  // ---- LEVEL UP ----
  function levelUp(id) {
    const member = party.find((each) => each.id === id )
    member.level += 1

    message = `${member.name} is now level ${member.level}.`
  }
```

## Accepted / Changed / Rejected
I accepted the agent's initial build (which essentially copied Spark 7 without node_modules, dist or NOTES.md, renamed it, and set up other needed dependenceies through `npm install`. It then created `Panel.svelte (the layout component)`, `PartyMember.svelte`, and `PartyList.svelte`. Because of these new files it also simplified the `app.Svelte` and updated the hub). 

After initialization, I actually went back and forth with Claude because I didn't like the UI, because adding the Level Up button alongside the Remove button made things wrap weird. After first prompting it, it reorganized both buttons to be under the sprite and title, but I didn't like the container size, alignment, etc. so I prompoted it to fix because why not?

## Dig Deeper
After concluding the spark, I asked Claude what tripped me up and it noted that scope (which has always been my biggest struggle, figuring out what variables came from where and what is a paramter vs function vs variable... though Claude did point out a few tricks that VSCode uses I didn't know about before to help read the code) and closures were my biggest conceptual deficiency. I read `https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures` to better understand closures and this was super interesting to me. Still kinda wrapping my head around it because MDN used terms like "lexical scoping" that I had to look up, and the concept is coneptual. But this helped me better understand code as if it were a backpack, where all variables created in a function are added to the bag and so after passing any internal function wrapped into another can still retain the information of its past runs, even if the code has run already. 

## Open Questions
We've gone over this before and I'm beginning to understand the value of Svelte in creating independent components that allow for proper processing without code corssover and everything "plugging" into each other... but what are other benefits of Svelte? I sometimes feel like this can get complicated and spread out given that this descendency of components work like this:
```
App.svelte              → the page shell (header, main)
└─ Panel.svelte         → a reusable box: "give me a title + content, I'll wrap it in a labelled section"
   └─ PartyList.svelte  → the OWNER: holds the party data, and is the only file allowed to change it
      └─ PartyMember.svelte (×6) → draws ONE row; can only display and report button presses
```
Which feels a bit scattered to me personally, because it feels like the logic is to create an insane amount of components and plug them in. What's the best way to keep things simple and consolidated but also independent?

## Other Notes:
**Prediction:**
1. **Problem:** A member's row is somewhere in one long app. **Solution:** Use props like `let { pokemon } = $props();` to pass data from parent to child, making it immutable.
2. **Problem:** Any line can change the party. **Solution:** This is why we're actually using props to pass components into each other like a tree, so that individual components are responsible for their own work and code for a different part of the old `app.Svelte` doesn't messing things up. By implementing this, any errors should be flagged `ownership_invalid_mutation` (which we trigger by adding a `onclick={() => pokemon.level++}` in the child).
3. **Problem:** Have to read everything to know what a member needs. **Solution:** This also goes back to why we're breaking the old `app.Svelte` into several different components. All components (parent and child) talk to each other by passing props and using callbacks (`<PartyMember {pokemon} />` and `onremove={remove}`, then `onremove(pokemon.id)` in the child). We do this callback thing so that we make sure not to taint the data which we want to remain immutable and read-only.
4. **Problem:** Adding a Box panel means copying markup. **Solution:** Add a simple `<Panel title="Box">`.
5. **Problem:** Focus after a remove. **Solution:** Copy the same logic we worked so exhaustively on back in Spark 7 (the logic of which we copy into this spark).

**What It Used:**
1. `PartyMember.svelte` lists the Pokemon as one in a list, in lines from 14-31 (this is basically the HTML for a Pokemon member) which is called in lines 118-122 in `PartyList.svelte` using `{#await partyPromise}`, and simple `{:then}` and `#if` to process a function. I was totally wrong about this.
2. I was correct in princple here, `PartyList.svelte` lines72 and 83 are the only two places the party changes (which uses `+= 1` and `filter` to do it).
3. `PartyMember.svelte` now lists the interface of `Props` right at the header of the file.
4. My guess on usage was correct (`app.Svelte` uses `<Panel title="Your Party">`) but the title and children come in through `$props()`.
5. Claude did end up simply copying the logic from the last spark, which uses `moveFocus` and compensates for the empty party case outlined in the previous spark's README.

**About `PartyMember`’s `Props` (which are now in TypeScript):**
```
pokemon: { id: number; name: string; sprite: string | null; level: number }
```
Roughly translates to:
`pokemon:` is a prop and it is `{ ... }` and object with the properlies in the curly brackets as follows: `id` which is a number, `name` which is a string, `sprite` which is a string, if there is no sprite than it is null, and `level` which is a number. 