# NOTES — S04 · Fetch One

## Intent
The point of this exercise is to demonstrate an API tap where we query the PokeAPI and return the data for a particular Pokemon based on user input. The user will be able to search the Pokemon by name (eventually, this is just a first step where it returns a hard-coded value) and its details will be provided, or in the event that a bad name was queried, a failure message will be returned.

The request can fail two ways: first, the user will misquery (misspell) a Pokemon name, in which the program will return: `"Oh no, [insert Pokemon name] cannot be found! Please check your spelling and try again."` In the case that the page cannot connect with the PokeAPI (which I simulated by blocking the request domain), then it throws an error saying `"Looks like you're offline. Please reconnect and try again!"`

## AI Use
I had AI (Claude Code, v2.1.332, Opus 5.5) initialize the spark by writing the initial instance of code. After tackling the TODO section, I asked for a parallel example of how syntax worked so I could figure out how to write what I wanted (I felt like I was conjuring up some of the syntax ex nihilo because I don't know the syntax), and that was helpful and enabled me to figure the rest out myself.

## Accepted / Changed / Rejected
I accepted the first instance of the code, which built the page, called the api, and created all the JavaScript except for the Human TODO section. I didn't actually reject any code per se, though some of the intial help that AI gave me was unclear, ex. ```That difference lets you tell the two cases apart inside catch. Look at String.prototype.startsWith() and an if/else.``` which makes sense in hindsight but not if you don't yet know how to tackle the code (or are just learning this material), so I pushed back on AI and had it explain both DevTools (because I am still elarning how to use the console and Network tabs to debug the code) and also some of the syntax elements that would be required before constructing the code myself. I also accepted its suggestion to "block the request domain" to simulate being "offline" because actually killing the network connection in DevTools wouldn't let me load anything more than the dinosaur game. That was helpful to know how that worked.

The block of code I inserted is as follows (directly under `catch (error)` on line 48):
```
if (error.message.startsWith('HTTP')) {
      card.textContent = `Oh no, "${name}" cannot be found! Please check your spelling and try again.`;
    } else {
      card.textContent = `Looks like you're offline. Please reconnect and try again!`;
    }
```
I did it this way so that like a loop, the actions are directed to do one of two things: either recognize that it did tap the API (the error message starts with 'HTTP' because we set it up to throw that error in line 41-42), or didn't lock on to the API and say that there was a problem with the network.

## Dig Deeper
This spark made me realize how one of my main deficiencies in the course if that I don't know how to debug and understand what's happening under the hood because I don't know how to properly use the DevTools panel (which I'm using in Brave, but looks identical to the Chrome tools). Thus, I looked into MDN's "What are browser developer tools?" page and Chrome's DevTools instructional page (`https://developer.chrome.com/docs/devtools`) to better understand how this all works on both Firefox and Chrome/Brave/Opera. From this I was able to better understand how to use the site to quickly address the state and styles of a page element, how the network requests come through and how console can be used to debug or throw errors. 

## Open Questions
Super broad question -- but what other obvious things am I missing? Because my background is in GIS first, my first exposure to coding and programs have always been through a GUI or by using AI to build Python but developing a site is a different beast, and I had no idea how helpful DevTools really was in tinkering right in a workspace that allows you to see the changes. What other game changers am I missing, and what other resources do developers have?