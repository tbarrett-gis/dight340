# NOTES — P02 · Stat Card

## Intent
The point of this prototype is to create a quick card for a trainer to look up any Pokemon to see its strengths. Its employability is based in the user's ability to quickly look up any Pokemon and see its type, strongest statistic, and all base stats. Simple, but helpful when planning a party.

## AI use
I had AI (Claude Code, v2.1.332, Opus 5.5) write all initial code scaffolding, including enabling the Svelte project (create package.json, vite.config.js (base: './'), svelte.config.js, index.html and src/main.js, etc.), create the stats.js and a test file, and then link it to my hub. After it did that, the agent gave me the TODO(human) task which I filled out as follows:
```
// Returns the readable name of the highest stat, e.g. 'Speed'.
export function getStrongestStat(stats) {
  const highest = Math.max(...stats.map((entry) => entry.base_stat))

// I completed this section:
  return stats
    .filter((entry) => entry.base_stat === highest)
    .map((entry) => formatName(entry.stat.name))
    .join(' and ')
}
```

As I explain below, I also used AI to drill the scope and purpose of the TODO and to explain how the code was linked together for personal understanding (and so I could build the above code).

## Accepted / changed / rejected
I accepted the initialization of this project as described in the AI use section. After immediate setup, Claude pointed out that there was an edge case we would need to handle: that some Pokemon have several stats that were the same value, and it suggested that we just display the first hit for strongest stat returned, or we find a way to dynamically display more than one "highest stat." I rejected its suggestion that we only show one, because I felt it would be more comprehensive and helpful for the trainer to see both of the highest stats if there was a tie, so we moved that direction.

My primary critique (and I have seen this with libraries like svelte that have multiple code files that link... it's hard to understand everything under the hood because it's not in front of you) was that after building the code, Claude dropped me in on my head and gave me little context for what I should build to get the final test to pass. I had to take a stab at the syntax, realize I didn't even understand the scope of what we were trying to do, and then prompt Claude to explain the structure of the code (how this is supposed to work, and the purpose of the code) before I could even tackle this. Immediately on my second try (and after being given a couple syntax pieces), I was able to write the TODO section all by myself. Essentially, I rejected the original setup that Claude gave me and drilled it until I understood the task itself before I was able to figure out how to implement it of my own volition. I'm finding that this is common: I can accept initializations of code from Claude but it often misses the scope of what context I need to know to complete my task and I have to push back.

## Dig deeper
Because I ended up tinkering with accessibility stuff, I went and skimmed a ton of MDN guides on ARIA because it's something I understand in abstract (that a screen reader can't read a screen and has to pull content from an accessibility tree to describe the page) but don't understand implementation in concept (for instance, MDN lists structure roles, composite roles, attributes, and so many other jargon-heavy stuff that I get lost every time I try to read up on it). In digging deeper I learned that ARIA essentially labels everything appropriately inside the tree itself (which I kinda knew because it is often found in the HTML), but also that ARIA live regions are responsible for allowing JavaScript-enabled areas that dynamically change to be read. I also learned that ARIA can have roles, states, and properties (a role determines what the element is, a property is a fixed fact / relationship like `aria-label`, `aria-labelledby`, etc. and that states change as the user interacts with it, ex. `aria-expanded`, `aria-checked`). Each of these have attributes but being able to mentally categorize how ARIA magically comes up and works was at least a little more helpful to me.

`https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA`
`https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides`
`https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Techniques`

In addition to further digging into the documentation, as part of this assignment I began fiddling with the original code and breaking tests (for instance, I changed 309 to 310 in the `getTotal` test to make sure the values recorded as `charmanderStats` matched the expected calculated result in the test, and the test successfully caught the mismatch and failed the test, indicating that the test actually checks for false positives). I also tested for the `Loading...` message and tested correct and typo names to ensure that the search handled everything fine (they did).

As part of the "exceeds" requirement, I also ran a few accessibility checks, the first was to ensure that the screen readers would repeat back correct values for each Pokemon in conversational tone. I tinkered with this and at first thought that my Accessibility was failing because it wouldn't read into the table, but I eventually learned (thanks to Claude) that you have to hit control + option to enter the table, and that control + option + down would let you read the values as in "Row 3 of 8 Attack 55" which I verified. I was flabbergasted that accessibility was SO verbose and was really hard to understand and listen to, but it was working.

## Open questions
One of my biggest struggles with JavaScript thus far has been in identifying and remembering what variables to use where. For example, in writing this code:
```
return stats
    .filter((entry) => entry.base_stat === highest)
    .map((entry) => formatName(entry.stat.name))
    .join(' and ')
```
I remember wondering, where did `stat` come from? It's not a variable or `const` we declare anywhere else in the code, though we see `stats` elsewhere. I understand that we're essentially passing data into a new parameter but I can't mentally visualize how it works — it's so abstract I'm struggling to grasp it for the same reason that `for stat in stats` way back when we started loops was wacky to me. How do I work to understand the abstract mental mapping of terms and how everything is passing through everything else?

In answer to my own question, I had Claude do some more explaining and to my embarrasement, `stat` was a parameter in the original json structure. Goes to show again how easy it is for me to lose track of what term is what and where it comes from, but this makes a lot more sense as to why I needed it (which I admittedly got the first time as a guess, so this was great to have explained).