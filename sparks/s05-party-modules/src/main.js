// main.js: the PAGE. It draws the party and handles clicks.
// The rules live in party.js; this file only imports and uses them.
import { displayName, levelUp, removeMember } from "./party.js";

// ---- DATA ----
// `let` because each handler replaces it with the new array party.js returns.
let party = [
  { id: 25, name: "pikachu", level: 16, nickname: "Sparky" },
  { id: 54, name: "psyduck", level: 15, nickname: "Doug" },
  { id: 143, name: "snorlax", level: 30 },
  { id: 4, name: "charmander", level: 12, nickname: "Toasty" },
  { id: 92, name: "gastly", level: 25, nickname: "Boo" },
  { id: 39, name: "jigglypuff", level: 10 },
];

// ---- FIND: grab the elements we need once ----
const list = document.querySelector("#party");
const heading = document.querySelector("#party-heading");
const emptyMessage = document.querySelector("#empty-message");
const status = document.querySelector("#status");

// ---- RENDER: turn the array into list items ----
function render() {
  list.replaceChildren(); // clear the old picture before drawing a new one

  for (const member of party) {
    const li = document.createElement("li");

    const label = document.createElement("p");
    label.textContent = member.nickname
      ? `${member.nickname} the ${member.name}, level ${member.level}`
      : `${member.name}, level ${member.level}`;

    const levelButton = document.createElement("button");
    levelButton.textContent = `Level Up ${displayName(member)}`;
    levelButton.className = "level-up-button";
    levelButton.addEventListener("click", () => handleLevelUp(member.id));

    const removeButton = document.createElement("button");
    removeButton.textContent = `Remove ${displayName(member)}`;
    removeButton.className = "remove-button";
    removeButton.addEventListener("click", () => handleRemove(member.id));

    li.append(label, levelButton, removeButton);
    list.append(li);
  }

  emptyMessage.hidden = party.length !== 0;
}

// ---- HANDLERS: ask party.js for the new data, then re-render ----
function handleLevelUp(id) {
  const index = party.findIndex((member) => member.id === id);
  party = levelUp(party, id);
  const member = party[index];
  status.textContent = `${displayName(member)} is now level ${member.level}.`;

  render();

  // render() rebuilt every button, so put focus back on the
  // "Level up" button in the same spot.
  list.querySelectorAll(".level-up-button")[index].focus();
}

function handleRemove(id) {
  const index = party.findIndex((member) => member.id === id);
  const removed = party[index];
  party = removeMember(party, id);
  status.textContent = `${displayName(removed)} left the party.`;

  render();

  // Focus the Remove button that slid into this spot (or the last one).
  // If nobody is left, focus the heading so focus doesn't fall to <body>.
  const removeButtons = list.querySelectorAll(".remove-button");
  if (removeButtons.length === 0) {
    heading.focus();
  } else {
    removeButtons[Math.min(index, removeButtons.length - 1)].focus();
  }
}

// Draw the page once when it loads.
render();
