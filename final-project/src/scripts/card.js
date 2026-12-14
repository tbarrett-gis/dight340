// Opens the project card as a real modal, and closes it again.
// Without JavaScript the card is still there, and its X is still a link.
import { navigate } from 'astro:transitions/client';

// Which project was just closed, so focus can go back to its link.
let justClosed = null;

// astro:page-load runs on the first visit and after every page change.
document.addEventListener('astro:page-load', () => {
  const card = document.querySelector('dialog.card');
  if (!card) {
    if (justClosed) document.querySelector(`#open-${justClosed}`)?.focus({ preventScroll: true });
    justClosed = null;
    return;
  }

  // showModal() dims the page, keeps Tab inside the card, and listens for Esc.
  card.close();
  card.showModal();

  const closeLink = card.querySelector('.close');
  const leave = () => {
    justClosed = card.dataset.id;
    navigate(closeLink.href);
  };
  // "cancel" is what the browser sends when Esc is pressed.
  card.addEventListener('cancel', (event) => {
    event.preventDefault();
    leave();
  });
  // A click on the dimmed page counts as a click on the dialog itself.
  card.addEventListener('click', (event) => {
    if (event.target === card) leave();
  });
  closeLink.addEventListener('click', () => {
    justClosed = card.dataset.id;
  });
});
