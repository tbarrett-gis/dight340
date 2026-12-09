# NOTES — S09 · Party Nicknames

## Intent
This is supposed to take the same tool we set up on Spark 8, but now also allow a trainer / friend / user to add nicknames that will be saved. This should also be set up so that screen readers can access the content and read the nicknames, and also be keyboard enabled to allow you to add, remove, and rename the Pokemon.

Prediction: Before building the code, my best guess at code implementation would look like this:
1. **Problem:** The label vanishes. **Solution:** `<label for>` names the input and makes it visible.
2. **Problem:** Enter reloads the page. **Solution:** `onsubmit` allows you to submit the form and not leave the page.
3. **Problem:** A too-long nickname only gets a red border. **Solution:** `aria-invalid` and `aria-describedby` notes the error and says the field is wrong which otherwise wouldn't be noted by screen readers despite the red outline.
4. **Problem:** Focus is lost after an error. **Solution:** Uses `bind:this` and `.focus()` to maintain focus back to field to fix despite the original error.
5. **Problem:** The summary shows an old copy of the party. **Solution:** Use a a `.svelte.js` module to import any component, every party can be seen by all importers.

What it Used:
1. I was right, `NicknameForm.svelte` uses `<label for>`, see lines 77-79, and the `bind:` on line 82.
2. Also right, the same file uses `<form onsubmit={save}>` on line 63.
3. Mostly right, `NicknameForm.svelte` does use `aria-invalid={error !== ''}` and `aria-describedby="nickname-error` in lines 84-85 but also `<p role="alert">` in line 90 to set the alert.
4. Also correct, `NicknameForm.svelte` uses `bind:this={nicknameInput}` in line 83.
5. Wrong, the `party.svelte` used `export const party = $state([])` to export a variable instead of using an imbedded let instead of a module. I had a sneaky suspicion I was wrong about this from the beginning but didn't have a good alternative answer off the top of my head.

## AI Use
I had AI (Claude Code, v2.1.341, Opus 5.5) set up the directory and initialize all of the files. After first initialization and as I was writing the prediction before previewing the code, I realized that I would like AI to more closely adhere to the syntax and examples we had in the lesson plan at `https://matthewgibbons-work.github.io/340/units/svelte-forms/` so I had Claude review the code against this content and rewrite anything that was out of line, that way we were on the same page and I knew what I could expect from this. After that, I asked for conceptual explanation on scope and what we were trying to do, after which I was able to write the whole bit by myself.

## Accepted / Changed / Rejected
As mentioned above, I accepted the first and second initializations, though between the two I corrected Claude by having it refine the code to more closely match the syntax proposed in the class lecture. 

After writing the code, Claude suggested that I use  use `…${MAX_LENGTH} characters or fewer.` so that I could make a message say specifically how many characters to shoot for if I add too long of a name, which I accepted as a good idea. VSCode was rendering some redlines and it did suggest that I fix it with these instructions:
```
Near the top of the file, nicknameInput was declared like this:
/** @type {HTMLInputElement | null} */
let nicknameInput = $state(null)
HTMLInputElement | null means "an input box, or nothing". It starts as null and only becomes the input after Svelte puts the box on the page and bind:this fills it in.

VS Code reads nicknameInput.focus() and warns: "this could be null, and null.focus() would crash." In practice, by the time someone presses Save the box exists, so it won't crash. But the editor can't know that.

Fix: add one character on both lines:
nicknameInput?.focus()
?. means "only call .focus() if it's not null". That's the right use for ?.: something that might not exist yet, as opposed to the earlier bug, where it hid a target that never existed.
```
But I didn't bother if it was only a visualization thing, so I skipped that suggestion.

## Dig Deeper
In problem #3 above (where we determined how to make more than just the text input turn red), I noted that `aria-invalid` and `aria-describedby` would be used but didn't see `<p role="alert">` coming. Upon suggestion from Claude, I decided to look into `https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/alert_role` and `https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role` to determine what the difference between status and alert roles and why I really needed them here.

Expecting something dense, I actually found that these are just simple: ARIA needs to have an alert that can be attached to text content (not dynamic material), so this is made just for that. It's exactly what we've seen before — an alert. The status role is similar to an alert but comes up as a live region that provides information but isn't time sensitive. I honestly thought this would be a lot deeper, but is pretty simple.

## Open Questions
Still don't fully understand `bind:this`, when is the best time to use it given that you are just tying a variable to state? Or do you use it all the time?