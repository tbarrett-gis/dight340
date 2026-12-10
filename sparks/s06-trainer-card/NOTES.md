# NOTES — S06 · Trainer Card

## Intent
This spark is meant to build a Svelte component to create a "card" where a trainer can view the current state of their Pokemon. This component is simple, and allows the trainer to level up the Pokemon, see how many levels are left to go before evolution, and then sending them a message when the Pokemon is ready. 

## AI use
I had AI (Claude Code, v2.1.332, Opus 5.5) first update the kit in my directory to adhere to new setups and AI policies. After spinning up a new Claude Code session, I proceeded with Claude to set a plan (initialize the Svelta setup, which links an `index.html` to `main.js` to `App.svelte` for all programming to go there), removed demo files and icons, and then executed this stage for environment setup. After that we build the page (where it gave me grief even setting up the server, see rejected below), and then I completed the TODO (Human) section. 

What was helpful is that while I did do the Human portion by myself, this time Claude went out on a limb and suggested that before I built the code, I look into a conditional (ternary) operator, which after understanding how it worked, I was able to initialize the code by myself (this was a great use of AI where it gave me just enough resources to figure it out without leaving me in the dark, I completed the final `const`):

```
 // Use startingLevel once; after that, the buttons control the level.
  let level = $state(untrack(() => startingLevel))
  let message = $state('')
  let messageCount = $state(0)

  const evolutionStatus = $derived(level >= evolutionLevel ? `${name} is ready to evolve!` : `${evolutionLevel - level} more levels until ${name} is ready to evolve!`)
```
as well as this function that throws another announce message when reaching level 1
```
    if (level === 1) {
      announce(`Looks like ${name} has reached level ${level}. It all goes up from here!`)
      return
    }
```

## Accepted / changed / rejected
I straight up accepted the first initialization of the directory from Claude because it completed its initial setup correctly, although there were major bugs displaying the page in the first place after using LiveServer and then Vite to preview the page. After asking it to correct the mistake, it ran two more unsuccessful attempts and tried to test everything by trying to access a Chrome extension and I decided to manually stop it, and spin up the Vite server myself. I did this because I saw no reason for Claude to waste thousands more tokens and take more time (plus download extra extensions) when I could simply `cd` into the dir, and then run `npm run dev` (the same as what I did when I was building my Astro site last summer). That worked, and I had it correct the page layout and css accordingly before continuing with the TODO (Human) section.

Another point of acceptance was after building the second TODO section (listed above), I was having a hard time with the counter, which would jump from 20+ to 1 after recomputing, and after consulting with Claude, it reminded me that `=` resets the counter while using `===` makes it so that the announce function is thrown only when the counter reaches that number. Made for a simple change, but I did accept that help.

## Dig deeper
I completed a `/dig-deper` prompt to better understand the conditional (ternary) operator and answered its questions when it prompted me to define what would happen when certain elements were removed. In particular, it asked me what would happen to 
```
const evolutionStatus = $derived(level >= evolutionLevel ? `${name} is ready to evolve!` : `${evolutionLevel - level} more levels until ${name} is ready to evolve!`)
```
if `$derived()` had been removed. The answer was that the level number would change, but the evolution message wouldn't (after all, `evolutionStatus` is the only derived value, so it not being able to change would mean that the evolution message wouldn't trigger because the status of if the Pokemon could evolve wouldn't flip).

In addition, I looked at MDN's page for conditional operators (`https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Conditional_operator`). This was important in helping me understand the syntax so I could replicate it in the code and also learn its value in deploying something like this in future code.

## Open questions
I have understood the runes we used (props, state, and derived), but I still feel like I don't yet understand WHY we have these, what their purpose is. I don't know if I can formualte a great question, because I've tries to read up on them but they still feel abstract. What makes a rune so special? Why did they develop this?

## Bonus
Here are the runes that I used in this project:
- `$props`: these are used to pass in a value from another component (which we use to pass the Pokemon name and levels from `App.svelte` into the logic of `PokemonCard.svelte`).
- `$state`: this stores the values of the Pokemon levels as we click the buttons and dynamically change its level (this way the original value is not overwritten but the page still updates). `level`, `message`, and `messageCount` all fit under this rune.
- `$derived`: `evolutionStatus` was the derived value, this rune calculated a value from something else and then updates it.

I briefly looked into what this code would have looked like if we employed this in TypeScript, and it seems like the changes would be minimal -- in the header we would see an additional section defining `name` as a string and `startingLevel` and `evolutionLevel` as numbers. All other changes are minor syntax adjustments.