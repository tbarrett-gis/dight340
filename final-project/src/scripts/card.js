// Opens the project card as a real modal, and closes it again.
// Without JavaScript the card is still there, and its X is still a link.
import { navigate } from 'astro:transitions/client';

// Which project was just closed, so focus can go back to its link.
let justClosed = null;

// Makes each map a link to its largest copy, since the labels are small.
function linkToFullSize(image) {
  // srcset looks like "small.webp 640w, big.webp 1600w". Keep the widest.
  const sizes = image.srcset.split(', ').map((item) => item.split(' '));
  const [largest] = sizes.sort((a, b) => parseInt(b[1], 10) - parseInt(a[1], 10))[0];
  const link = document.createElement('a');
  link.href = largest || image.src;
  link.target = '_blank';
  link.className = 'zoom';
  link.setAttribute('aria-label', `${image.alt}. Open full size in a new tab.`);
  image.replaceWith(link);
  link.append(image);
  link.parentElement.querySelector('em')?.append(' (Click the Map to Enlarge)');
}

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

  card.querySelectorAll('.zoomable img').forEach(linkToFullSize);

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
