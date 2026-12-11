# NOTES — S12 Data Island

## Intent
This spark builds on the same `astro-practice/` directory we set up in S10, but this time we are supposed to define what elements of the site could be rendered as static and defining an island. For this section I was asked, which part of the party page needs to be interactive, and which parts are better as plain HTML?

As a response, elements that are part of the page html can be static (title, subtitle, headers and text), while all of the executable content (the area of Pokemon that are loaded based on what is searched, the search bar and button) is interactive and should be rendered as the island.

Prediction: For this exercise, we will use `client:` to determine when to load the island. Generally this is used as follows:
1. `client:load` is used to load the island upon entering/refreshing the site
2. `client:visible` is used to lead the island once the island appears on the page, basically putting it off until needed
3. `client:idle` is used to stall hydration until the whole page is generated.
If I were to guess, I assume that the code will use `load` or `visible` because the island is actually near the top and would load anyway.

Also, the following issues were to be tackled here:
1. Fix a Svelte component that has a picture and dead buttons, the solution is to use `client:` and idle, load, or visible.
2. Fix the whole page so not everything uses JavaScript, the solution is to use the Astro islands for the JS material.
3. Fix it so JavaScript still shows the party even when JS is not enabled, this requires us to move fetching the API to build time instead of when the user accesses the page.
4. The data is fetched every time in the browser, this solution is the same as #3.
5. When pages change, there is a flash, this solution is to add a transition if needed, but rendering the data in build almost solves this.

What it used: We actually used `client:idle` because, as Claude put it, nobody will type for the first 100 ms and it would be better to make it load smoothly after everything else had been built. In hindsight, the logic makes sense. Glad this pop quiz doesn't condemn me to developer hell. 

## AI use
I used Claude Code v2.1.341, Opus 5.5 to read in the old `astro-practice/` directory from before and then added Svelte integration, runes into `src/components/PartyFilter.svelte` and then integration. Claude actually didn't assign me a TODO section, so I approved all the code it wrote.

## Accepted / changed / rejected
I accepted the initial Svelte setup from the agent as per the instructions. Because it executed properly, I accepted everything it proposed.

Claude also suggested that we move fetch to build time, which I accepted. This means that rather than have the page load data from the PokeAPI every single time we load, the data is featched from the API at the site build, when it is pushed, essentially baking in the data. That's super helpful in terms of making things fast and smooth, and the page runs without JavaScript enabled (which I tested), but it does mean that if data in the API changes after pushing the site, it won't update until you redeploy the site. Still good for our use case though.

## Dig deeper
For more details, I read up on template directives here: `https://docs.astro.build/en/reference/directives-reference/#client-directives` which not only explained the client directives out there (apparently there were more than the three we covered and that was helpful to know), but also explained server directives (which determine when to render components into server islands), and other common directives. It was nice to quickly survey the area and see what's out there.

## Open questions
The dig deeper made me realize that there is more than just client directives (such as server directives)... what else is out there? What capabilities does Astro have that make stuff like islands valuable, and when would you replace capabilities with stuff like Svelte components? I understand generally how a lot of this stuff works but not yet when to use it.