# INTENT — Final Project (Digital Humanities)

## Intent
**Reader:** This site is meant to be a visual showcase of the digital humanities for my friends (or family, think my grandfather at Christmas dinner) who frequently ask, "What do you do for work?" Because my degree and most of my work crosses the intersection of GIScience and cartography with digital humanities projects and archaeological analysis, it's often that my friends think that I do "something cool for work" but don't really understand what I do. This will be set up to help them catch a glimpse of this sick discipline.

**My definition, first draft:** The definition I will begin with is the definition I ended with in DIGHT 250, given that my understanding of the discipline has since developed and will continue to expand as I work on this page. Here is the definition: "The '*Digital Humanities*' describes an academic discipline where computational methods, digital technology, and the humanities all meet. Those immersed in this field seek to employ technological and computational methods to say something new and substantial about the human experience, past and present."

**Examples:** The digital humanities examples I will pull from are:
1. The BYU *Cambodian Oral History Project* which is a project I've been involved in since 2022, and has since conducted thousands of interviews for Khmer Rouge survivors and most recently launched an ASR model for the Khmer language trained on our data. See for reference: *https://news.byu.edu/intellect/byus-cambodian-oral-history-project-speeds-up-with-student-made-speech-recognition-model* and *https://cambodianoralhistoryproject.byu.edu/*
2. The Louvre's *MNR Collection*. The Musées Nationaux Récupération (MNR) is a collection of roughly 1,700 works of art repatriated to France after being looted by the Germans during WWII. The Louvre now houses many of these unclaimed pieces, and as part of a recent cartography project I mapped the origins and conditions of the present collection, which I will highlight here. See for reference: *https://thomasbarrettgeospatial.com/projects/mnr-louvre-project/* and *https://collections.louvre.fr/en/album/1*
3. The *Metropolitan Museum of Art Collection*: This final example will be a dynamic showcase of some of the Met's art, given that the museum is one of the finest examples of Digital Archives and Art. This will use the Met's API endpoint, which is available at `/public/collection/v1.1/search`, see for reference: *https://metmuseum.github.io/* and *https://www.metmuseum.org/*
The whole point of this exercise (and why I selected these examples) are to showcase the Digital Humanities as pertaining to the following categories: (1) Computational Linguistics and Oral Histories (COHP), (2) Maps & Spatial History (MNR), and (3) Digital Archives and Art (the Met).

**Data:** The data I will pull will be from the Met's API as stated above. All other material (such as information about COHP and the MNR collection) will be static because these are projects I have worked on in the past and are easier to present in static format. Thus, all JavaScript used for dynamic lookups will be pertaining to the Met's information. JavaScript will also be lifted and redesigned from past sparks to showcase all of the **NOTES** that I have written over the semester, which will be available in the `navbar`.

**Pages and islands:**
Home: Nothing really interactive lives here, so the whole page builds on load without a `client` snippet.
Collections: The globe element should be loaded immediately, while content inside the Met case study uses `client:idle` so that it loads only after the whole page is ready, and before the user has had time to scroll around and click on any of the buttons to look at the examples.
Reflection: Nothing really interactive lives here, either everything is static like `Home`.
Notes: These will built just like Spark 11. We could use `client:load` if we want it up upon render or `client:idle`, either works as far as I understand. I would lean towards the latter because JavaScript allows people to look at the NOTES.md files, but doesn't load the necessary JavaScript until after the page is up.

**My “done” list:**
- [x] 1. The site includes a dynamic web globe to spatially plot the three case studies for DH projects.
- [x] 2. The Met art tool generates images of the art along with details about its provenance, era, etc. or a description of the piece.
- [x] 3. The MNR page has a thumbnail gallery of all past maps of the project, as well as a comprehensive discussion of the scope of the project, and how it fits the digital humanities.
- [x] 4. Style must look unique, avoid the generic "AI looking" rounded pills, maintain the same basic style, colors, layout characteristics.
- [x] 5. The site should designed so that the viewer could tell you exactly what the digital humanities are after just a few minutes of viewing the site.
- [x] 6. Each of the case studies for digital humanities projects need to be stylistically simple so that anyone can quickly skim the material an understand the purpose of each project and its relationship to the digital humanities, but still have enough rich content to make it interesting and visually seamless.

**Risks:**
The most volatile material that may break doesn't pertain to the content, I already have a good idea of what to put where and how that's all going to work in my head. The **NOTES** collection will also be just fine as the code for that has been developed before. My only concern is in getting the Met API tap working just right. I am currently envisioning a "display case" tool that allows a user to click a certain tag representing an art category and the API extracts a random piece of art to display from that category. Should the schema of the API not fit what I'd like or if the fetch timing doesn't work, I'll need to pivot to a different idea on how to use the API (my backup is to have a normal lookup that allows people to look up artifacts by date, provenance, etc.) so we will have to see how this goes and if we need to pivot.

**Milestones:**
- [x] 1. Intent brief, with Changes after review.
- [x] 2. Astro skeleton live: layout and nav, home with definition draft and sources, one build-time data page, BASE_URL links.
- [x] 3. Collections: examples with schema and pages, notes index and pages.
- [x] 4. My island works live; analysis drafted for each example.
- [ ] 5. Vitest in Checks; axe DevTools scan clean on each kind of page; reflections drafted.
- [ ] 6. Screen-reader pass; NOTES.md complete; /check passes.

**Changes after review:**
1. As now stated on my website and in the `Reflections` page, I now have what I feel is a better definition of the Digital Humanities: "Digital Humanities is a field of study that allows humans to ask questions about the human experience through the use of computational methods and digital data. In turn, these methods not only allow us to analyze humanity, but also allow us to share what we find valuable about it with other humans, as assisted by technology."
2. While the original Sparks that build my semester `Notes` used `client:idle`, I actually had the site built into plain HTML so that there was no need to call information that would be easier to have built into the original site. In fact, right now there are only two things on the site that uses `client:`: the globe (which pulls from `countries.json`) and the tool to look up Met art (which fetches from the API).
3. As expected with the Risks section earlier, we did hit a minor snag when building the Met API bit out, where the image would glitch and load onto the page after the text had already changed. To mitigate this (it worked properly, it just didn't look slick), I had Claude add a fading and dimming feature that would allow the queried output in the component to render behind a faded/dimmed screen and then come back into view. That is what currently exists, and I think it looks slick.