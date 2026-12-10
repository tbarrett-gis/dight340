# NOTES — S11 · Notes Collection

## Intent
This spark is set to create a "Notes" page in which Professor Gibbons and myself can look at all of the notes I've written for pas sparks and prototypes. And judge them. Harshly. lol

The greater purpose is to reflect on the progress that I've seen in developing these pages, the overally concepts we've covered, and how they funnel into each other as each spark has built on the last.

**Prediction:** Which part of a content collection fixes the following: ?
1. **Problem:** Reading them one GitHub folder at a time. **Solution:** To create an index of all notes to a site, you read every directory's NOTES.md as a markdown which feeds into a content collection, which is Astro's specialty. The main setup for this is found in `src/content.config.js`. Inside that file is a `defineCollection()` which determines the collection that handles something (in this case, markdown files) with its assigned loader and the schema of the markdown files.
2. **Problem:** An empty section isn't being caught. **Solution:** `.min(1, 'message')` should be used to refuse an empty string, and generate a build error message if the markdown it processes is empty (fortunately this won't be a problem).
3. **Problem:** A new note lives in isolation. **Solution:** A loader (like `loader: notesLoader`) loads all markdown notes (because the loader can be set up to process any object with a `load()` function). The loader reposible for loading all markdown files will be `glob`.
4. **Problem:** The order depends on folder listing. **Solution:** I'm actually not sure, I thought that this can be customized by the `src/content.config.js` file, but when I look at the `src/content.config.ts` file that I built for my own personal website way back when (which uses Astro) it doesn't have a list of which order to render the pages, this was actually something I put in a different TypeScript file in another directory (in my case, for project cards), which creates a `const` and then calls that elsewhere, not in `src/content.config.ts`... so no idea how this one is doing to deploy given that the setup I've used before was custom.

**What it Used:** 
1. I was almost there — the loader finds and reads every NOTES.md, and `getCollection()` gives them to a page. You can see that in the `notes-loader.js` for reference (this didn't build with `glob` but with the custom loader you gave me).
2. This is up to the Schema, which the loader runs itself, I was right in that it actually did run code like `.min(1, '… is empty')`.
3. This is reliant on the dynamic route (which I explore in the dig deeper). `getStaticPaths()` is used to run at build time and `params: { id: note.id }` is used to turn the folder name into the slug.
4. `getCollection()` defines no order, so our own code sorts. This can be manually done as I described in my prediction, for us, `lib/notes.js` uses `.sort(…)` with `localeCompare()` to do this.

**Schema Line Displayed in Plain Words:**
```
function section(name) {
  return z
    .string({ error: `${name} is missing` })
    .min(1, `${name} is empty`);
}
```
Is an example of schema. In short, this bit creates a function that (after importing z from zod) throws and error if the name is missing from a markdownfile, and then if the text is empty (hoesn't have a minimum of 1 character) then it will throw an error that the named content (like any ## section) is empty and needs to be filled out.

## AI use
I had AI (Claude Code, v2.1.341, Opus 5.5) set up the directory and initialize all of the files, though I pushed back heavily during the build of this particular spark (which is now housed at `sparks/astro-practice` as per the instructions). For more details of what I accepted and rejected, see below. In all cases, I planned with Claude on the spark but due to its poor execution I had to take a tighter reins on execution.

## Accepted / changed / rejected
Initially, Claude proposed taking the baseline site from spark 10 and adding the loader and building out from there, but it did so in a scratchpad to test (no idea why? it definitely broke parameters there) and then built it in Spark 10 instead of creating a new dir. After that, I had to get after it to follow the instructions and create it in `sparks/astro-practice`. Upon setting the dir up as well, the build kept failing because I had (in the past) written all of my markdown sections using Title Case (because non-title case drives me nuts) and that consistently broke the build. At this point, Claude suggested that it could go through all past markdown files and change it back to non-title case, but then build some extra code in the site that renders it title case online, which I accepted. After fixing all these issues, I finally ran `npm run build` in the directory and it built successfully. 

## Dig deeper
As part of this build, Claude suggested I look into routing preference, so I read through Astro's documentation at `https://docs.astro.build/en/reference/routing-reference/#getstaticpaths` which exposed me to the `getStaticPaths()` which generates multiple prerendered pages from a single Astro component. I'd love to see this used in real life (or maybe I need to dig into my old portfolio to see if I'm using it, I'm near certain that I am because I also have a collection that creates project pages generated from markdown files) to ensure that I understand proper implementation. But for now, the documentation was super helpful to expose me to the power of this element and its syntax.

## Open questions
I've touched on a similar theme before (when do you prefer to use Astro / Svelte / React), but I'll advance it a step further: because Astro is an all-in-one agnostic web framework it can host Svelte islands, React components, etc. So when do you know when it would be advantageous to use what?