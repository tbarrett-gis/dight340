# NOTES — P04 · Team Planner

## Intent
This tool is meant to be helfpul for a group of friends planning a tournament team. This is largely based on the party nicknames (S09 Project), which means that most of the logic deployed here was already developed architecturally. Here, we will contribute roles, rule functions with tests, a PokéAPI fetch, and the weak-spots feature.

## AI use
I had AI (Claude Code, v2.1.341, Opus 5.5) write all initial code scaffolding and initialization, which admittedly, it didn't much from scratch given that most of the foundational stuff was already in S09, so we copied that material and after planning with Claude, it built the code and gave me the classic Human(TODO) section.

Interestingly, Claude gave me the assignment to complete the second `if` statement in this block:
```
export function validateNickname(nickname) {
  if (nickname.length === 0) {
    return 'Enter a nickname.'
  }

  const trimmed = nickname.trim()

  if (trimmed === '') {
    return 'A nickname can’t be only spaces.'
  }

  if (trimmed.length > NICKNAME_MAX) {
    return `Use ${NICKNAME_MAX} characters or fewer (you have ${trimmed.length}).`
  }

  return ''
}
```
and when I quickly solved it (it asked me to code for an edge case if someone submitted a nickname of no characters but spaces), I asked if this was difficult enough to qualify for a Human(TODO) section. I anticipated it would give me another but it justified it thus:
```
No, it matches the instructions.

The P4 page describes the TODO(human) as something you write yourself, "a validation rule, or which component owns focus." A validation rule is the first example it gives, so you did what was asked. The TODO isn't graded on how hard it is. It's there so one decision in the code is yours and you can explain it.

If you'd like it to be more of a decision than a fill-in, there's a real question hiding in this function. Think about it before you write NOTES.md:

MemberForm saves nickname.trim(), but validateNickname checks the length before trimming. So " Sparkysparky" (1 space + 12 letters) is rejected as 13 characters, even though only 12 would be saved.

Should the 12-character limit count the trimmed nickname or the raw one? Either answer is fine if you can explain why. If you change it, add one test for that case next to the others in team-rules.test.js and write a test name that states your decision. It's about 5 minutes of work, and it turns "I added an if" into "I found an edge case, decided how to handle it, and wrote a test for it."
```
In my mind, the obvious idea would be to accept any nickname that is 12 characters or less *AFTER* trimming the spaces from the beginning and end of the nickname string, that way it handles accidental typing (so many people add spaces at the end of names) but would still accept and maintain the space in a nickname like "Mama T". 

Fortunately, this would be easy to handle because `.trim` already operates on the premise that it's trimming the beginning and end of a string. But I decided to write a test that could check for this, which is found here:
```
it('counts 12 characters after trimming the ends, and keeps middle spaces', () => {
    expect(validateNickname(' Sparkysparky ')).toBe('')
    expect(validateNickname('Mama T')).toBe('')
  })
```
which passed its tests.

I know, I kinda went overboard on it but I couldn't help myself getting into the nitty-gritty.

## Accepted / changed / rejected
Upon first beginning this assignment, I planned with the agent and it suggested we build on S09 (which I approved), and it also asked how to manage weak spots as follows:
```
The assignment says to choose from 2–3 options and explain your choice in NOTES.md:

1. Fetch each type once and cache it (recommended). When a member is added, fetch /type/{name} for any type we haven't fetched yet. A team needs at most about 12 requests, often fewer, and each type is fetched only once. If a type fails to load, the page says "weak spots incomplete." The result is correct for any team, which is the Exceeds route.
2. Promise.all of every member's types, run each time the team changes. Simpler code, but it repeats requests, and one failure breaks the whole result.
3. A hard-coded weakness chart in JS. No requests and nothing can fail, but about 18×18 data has to be typed in by hand and kept correct.
```
I selected option 1 as it made the most sense to develop. After that, it developed the directory which I accepted as it completed the task thoroughly and successfully.

As I mentioned earlier, I pushed back on the Human(TODO) section but eventually accepted the suggested task as long as I could complete the logical assessment and tests (and the wild goose chase along the way) too.

**Next Step: What I Tried**
As addressed above, to handle weak spots I chose to "fetch each type once and cache it" (see the complete idea above). In short, it showed me when a built team was weak and allowed me to check for weaknesses on any team I select. If I had more time (and knowledge of how Pokemon works) then perhaps it would be worth looking into on showing the types your team resists or even maybe suggesting a Pokemon that could cover a weakness in the party.

## Dig deeper
As if I didn't go wayyyy deep enough in the assignment, Claude suggested I brush up on `https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions#calling_functions` because the bugs I made mistakes on today were in running `nickname.trim` without the `()` which gave me the function without running, as well as my mistake of using `nickname.trimmed()` to try to call a stored string as if it were a function. These mistakes, after reading the article, made more sense and the article section reminded me that functions are defined and executed seperately (duh) but also that "functions must be in scope when they are called, but the function declaration can be hoisted." All a good reminder.

## Open questions
In this prototype, I tackled writing a bit of bonus code and also a test, but it reminded me of the question I still am a bit lost on: how much do you test and when do you know what to test and how worthwhile it is? I haven't had a lot of practice with tests and it feels like a logical exercise to think around the box to test functionality without code feigning correct implementation. So how do you learn to think through that and then write?