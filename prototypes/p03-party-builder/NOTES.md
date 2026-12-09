# NOTES — P03 · Party Builder

## Intent
This tool is meant for a trainer who wants to quickly look up candidates by name, check their type, swap them out, etc. instead of having to rely on a note that resets. Many of these components undergirding the program (allowing for dynamic tabbing/accessibility/focus, keeping the party legal, etc.) are brought in from past sparks, but this time we build it out to cache the data so that you can close out of the tab and come back.

## AI Use
I had AI (Claude Code, v2.1.340, Opus 5.5) write all initial code scaffolding and initialization. When it came to the section where it gave me the TODO, I also went back and forth with Claude on explaining the scope of the code, where certain components and variables were called and what they do, and the logic behind what I was supposed to develop because its first three attempts at explaining it to me made little sense. This took a got lot of time to deal with because I just wasn't catching on.

## Accepted / Changed / Rejected
I accepted the initialization from the agent, as it was correct and set up all of the files appropriately. Where I did push back was in discussing scope and purpose behind the code with the agent. Specifically after initialization, I asked it to clarify the scope and my role. An itial stab at it listed the variables, files created, the components that get the code to work, and also the code I was supposed to write in an adjacent syntax example. This still left out specific background details I was much more interested in, so I qeuried it further:
```
I undertstand that the whole notion is to make it so if the dropdown says all (which, that's not an option in
  const TYPES = [
      'normal', 'fire', 'water', 'grass', 'electric', 'ice', 'fighting', 'poison', 'ground',
      'flying', 'psychic', 'bug', 'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy',
    ]
  ) then it shows everything (which is already what happens so why do I need to fix the current code using $derived?). I also understand that that the code should only show the pokemon whose types list contains the chosen type... or basically whatever you select to filter is what is shown. 

  Here is where this doesn't make sense to me: using a `const` out of nowhere doesn't work because we don't have an array sitting around anywhere. The data is pulled from an API and cached in the browser but idk where that data is actually stored (explain how this works, how to figure out the fields in a given JSON API, also what does REST in REST API mean?). Also `.includes` can't fit in the ternary and not in `$derived` right? You've explained how everything works in the abstract but I still struggle to understand how it all connects.
```

It was after that that Claude was able to actually address my particular misunderstandings about using the different `TYPES`, where the data actually lives in cache, and how to build the lines / how they connect. It was after this clarification that I was able to build the code by myself:

```
let visibleParty = $derived(
    typeFilter === 'all' ? party : party.filter((pokemon) => pokemon.types.includes(typeFilter))
  )
```

This was a tad embarrassing but I now understand how this actually works and I'm beginning to get a better handle on how code elements interact with one another, which is my greatest weakness.

## Dig Deeper
To understand the assignment, I wanted to brush up on local storage and how it works, so I read `https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-live` upon suggestion from Claude. While not directly about how local storage works, I was interested in ARIA anyways, so I read the article and learned more about `aria-live` which allows elements of a page to be dynamically updated for accessibility reasons as assistive technology may not be able to "see" changes to a dynamic webpage if updated or altered during usage. This attribute is set on an empty element, and when an update to the page occurs, this is filled with a message that alerts the assistive technology tool.

## Open Questions
How do I break over the hump of being able to look at the code and quickly get what's going on? I still find myself struggling to grasp anything beyond general setup for code when I first open the codebase, partially because I didn't build it myself but also because I'm struggling to identify what elements are what.

## Next Step: What I Tried
The program after build was robust enough to maintain its cached data in most instances unless I deliberately broke things. A simple hard refresh or close out of tab before reopening retained the data, but going into the DevTools and under Local Storage renaming the key effectively removed the data (it was still in the local storage, but not displayed on the page because it was renamed to a different key and therefore not called). Certainly it was robust enough (especially after vitest tests) to handle an average trainer but not somebody playing with the actual code or DevTools.

## Other Notes:
As part of this build, I checked that the build passed and had Claude run ESLint on the folder for issues, there were no problems in the console or issues thereabouts. I broke one test on purpose and fixed it as per the instructions, and also tested the page on Slow 4G. 

During this process, I also tried to "break" the keys, as earlier mentioned. I did this by going to Application —> Local Storage and taking the party of six I had added and changed the key name to "garbage" and then reloaded the site. The application broke cleanly, and instead regenerated a new empty `p03-party`, allowing a user to create a new party. I thought that this was brilliant because it didn't kill the whole application and the data was still on the backend, this time just bloatware.

If I had another hour to build, I would allow for the program to handle several parties. For instance, when I broke the key on the backend, the data still remained there but opened up a new party. I would love to see a frontend tool that allowed you to save several parties based on use cases, and then go through your saved parties using a dropdown.

At the beginning of the session, Claude was also prompted as per the instructions to provide some options for "persistence" and responded as follows:
```
Next step (saving the party between visits). The assignment says to ask for 2–3 options with their costs, so here they are:
1. $effect saves to localStorage, and the starting value is read with JSON.parse inside try/catch, checking that the result is an array. About 10 lines. It handles both missing data and broken data, which earns the Exceeds credit. (I recommend this one.)
2. Save only in the add and remove handlers. No $effect, but it's easy to forget a save path, and it teaches you less.
3. Store only the names and fetch them again on load. The saved data stays small, but every reload makes six network requests and needs loading states for each one.
```
to which I selected the first option, hence the logic of this build.