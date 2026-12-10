# NOTES — S05 · Party Modules

## Intent
This spark is set up to emulate Spark 02, but this time separating the JavaScript sections out (the page code and the js code that essentially dictates how training +1 or removing Pokemon work), and then serving them using Vite and then testing them with Vitest. This allows the user to be able to test the code and its potential deficiencies by breaking it to see if it breaks the right way. As per the instructions, this adheres to the rule that a party cannot have more than one of the same character, and the party cannot exceed 6 Pokemon, which is coded (and was tested) in the JavaScript.

## AI use
I had AI (Claude Code, v2.1.332, Opus 5.5) first update the kit in my directory to adhere to new setups and AI policies. After spinning up a new Claude Code session, I initialized as follows: 

```
I'm starting Spark #5... The Nov 2 course kit update is copied in, committed, and pushed ("Update course kit for Nov 2"). This is a new session so the new hooks load. I've written (or am writing) my Intent in sparks/s05-party-modules/NOTES.md myself... go into plan mode and propose a plan for the Vite project setup in sparks/s05-party-modules/... Read my S02 folder to see the party code we're splitting up. Don't write any code until I agree to the plan.
```

Claude then built `party.js` and `party.test.js`, set up Vite and all its needed constituencies. The code in `party.js` hosted the logic of the Pokemon party (including leveling up, removing, and displaying the name of the character), while `party.test.js` included 9 tests that had 7 meant to pass and 2 fail until I completed my section of the code. 

For my TODO section, I added the following loop:
```
if (party.length >= MAX_PARTY_SIZE) {
    return false;
  } else if (party.some((pokemon) => pokemon.id === member.id)) {
    return false;
  } else {
    return true;
  } 
```
under the `export function canAddMember(party, member) {...}` function. This was super easy in terms of constructing the loop, but I did struggle with the `.some` bit because I wasn't sure how to pass the function to query for `member.id` until Claude conceptually explained how the code works after which I completed the task.

Following this section, Claude completed the `main.js` and `index.html` files, and I individually ran through every test and purposely broke the tests as per the spark instructions online.

## Accepted / changed / rejected
Claude and I had to bicker a bit to resolve how to set up the repo, after initial kit configuration (which I accepted Claude to do). My main difficulty is that since the kit update, Claude became very verbal and not succinct, which I at the beginning had to stop it, make it describe updates and changes to the code, the concepts undergirding the files and how they were all linked, how Vite and Vitest all worked in the first place and with this repo, etc. After it initialized the JavaScript files, however, I accepted the code as is, and filled out the human portion (TODO) because the rest of what it wrote worked just phenomenally. I also accepted its addition to main.js and what it wrote in the test files. 

## Dig deeper
Because I'm still new to this concept, I read MDN's entry on introducing automated testing: `https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Testing/Automated_testing`. It was in this article that I really realized that these tests aren't so much about the ceractiy of the code itself, as much as its about being able to test several important functions regardless of user device en masse so that steps to production could be accelerated. Rather than learning specific tactics or syntax, I really caught a glimpse of the value and scope of this whole section.

## Open questions
Still not sure I understand how to best approach these tests. Obviously they tackle and test for specific bugs but there are always things that we may not think to consider when writing the logic of the code (because there is no perfect logic). So how do you maximize the yield of tests and how do you reconcile the fact that you can't perfect code or tests?

## Test Outputs
```
thomas@Thomass-MacBook-Pro-59 s05-party-modules % npx vitest run

 RUN  v5.1.2 /Users/thomas/Documents/VSCode/DIGHT_340/dight340-exercises/sparks/s05-party-modules

 ✓ src/party.test.js (9 tests) 3ms
   ✓ displayName (2)
     ✓ uses the nickname when there is one 1ms
     ✓ falls back to the species name 0ms
   ✓ levelUp (2)
     ✓ raises only the chosen member by one level 0ms
     ✓ does not change the original party 0ms
   ✓ removeMember (2)
     ✓ removes the member with that id 0ms
     ✓ edge case: removing from an empty party gives an empty party 0ms
   ✓ the party rule (3)
     ✓ lets a new Pokémon join a party with room 0ms
     ✓ edge case: a full party refuses a seventh Pokémon 0ms
     ✓ edge case: refuses a duplicate id 0ms

 Test Files  1 passed (1)
      Tests  9 passed (9)
   Start at  18:19:13
   Duration  179ms (import 42%, transform 24%, tests 20%, worker 14%)
```

## Other
As per the assignment, I was asked to evaluate the tests to determine which provided the greatest value and which are the least trustowrthy, etc. The truth is that all of these tests are to test for bugs which is great, but only is as helpful as the specific bug it is trying to test for. An example of this is:

```
describe("displayName", () => {
  it("uses the nickname when there is one", () => {
    expect(displayName({ name: "pikachu", nickname: "Sparky" })).toBe("Sparky");
  });
})
```

which essentially tests if there is a nickname and if there is, does the nickname usurp the printout instead of the name. However, this only tests for a bug in if it prints out, but not necessarily in the quality / content of the printout. I can say this because for example, if you change the underlying code: 
```
export function displayName(member) {
  return member.nickname ?? member.name;
}
```
from having `??` to `||` which tests for a falsy value instead of a null value, you still get all tests passing. This highlights that the tests are only as powerful as the specific bugs they are targeting, but don't qualify the perfection / robustness of the actual code itself.