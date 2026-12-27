'use strict';

const root = document.documentElement;
const byId = (id) => document.getElementById(id);
const theme = byId('theme');
const menu = byId('menu');
const nav = byId('navigation');
const navLinks = [...nav.querySelectorAll('a')];
const sections = navLinks.map(link => document.querySelector(link.hash));

const artwork = document.querySelector('.campus');
const daytime = artwork?.getAttribute('src');
function updateTheme() {
  const dark = root.dataset.theme === 'dark';
  theme.setAttribute('aria-pressed', dark);
  if (artwork?.dataset.night) artwork.src = dark ? artwork.dataset.night : daytime;
}
updateTheme();
theme.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  updateTheme();
  try { localStorage.setItem('academic-theme', root.dataset.theme); } catch {}
});

function setMenu(open) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
}

menu.addEventListener('click', () => {
  const open = !nav.classList.contains('open');
  setMenu(open);
  if (open) navLinks[0].focus({ preventScroll: true });
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.masthead')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});

// Remember the requested section if it is too close to the bottom to reach the header.
function activeSection() {
  const threshold = nav.closest('header').offsetHeight + 80;
  const bottom = window.scrollY + window.innerHeight >= root.scrollHeight - 3;
  if (bottom && window.scrollY > 1) {
    const anchor = sections.find(s => '#' + s.id === location.hash);
    if (anchor && anchor.getBoundingClientRect().top >= threshold - 80) return anchor;
    return sections.at(-1);
  }
  return sections.filter(s => s.getBoundingClientRect().top <= threshold).at(-1) || sections[0];
}

let current;
function updateSection() {
  const section = activeSection();
  if (current === section) return;
  current = section;
  navLinks.forEach((link, i) => {
    if (sections[i] === section) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}

function toggleList(button, expanded) {
  const id = button.getAttribute('aria-controls');
  byId(id).classList.toggle('show-all', expanded);
  button.setAttribute('aria-expanded', expanded);
  button.querySelector('span').textContent = expanded ? button.dataset.hide : button.dataset.show;
  updateSection();
}

document.querySelectorAll('.expand').forEach(button => {
  button.addEventListener('click', () => {
    toggleList(button, button.getAttribute('aria-expanded') !== 'true');
  });
});

// Links from news can point directly at papers outside the selected list.
function revealPaper(hash) {
  const paper = byId(hash.slice(1));
  if (!paper?.classList.contains('extra') || byId('papers').classList.contains('show-all')) return;
  toggleList(document.querySelector('[aria-controls="papers"]'), true);
}
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', () => revealPaper(link.hash));
});
function followHash() {
  if (location.hash) {
    revealPaper(location.hash);
    const target = byId(location.hash.slice(1));
    if (target?.classList.contains('paper')) target.scrollIntoView();
  }
  updateSection();
}
window.addEventListener('hashchange', followHash);
window.addEventListener('scroll', updateSection, { passive: true });
window.addEventListener('resize', () => {
  if (window.innerWidth > 900) setMenu(false);
  updateSection();
});
followHash();

document.querySelectorAll('[data-abstract]').forEach(button => {
  button.addEventListener('click', () => {
    const abstract = byId(button.getAttribute('aria-controls'));
    abstract.hidden = !abstract.hidden;
    button.setAttribute('aria-expanded', !abstract.hidden);
  });
});

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
});
document.querySelector('[data-open="cv"]')?.addEventListener('click', () => {
  byId('cv').showModal();
  byId('cv').scrollTop = 0;
});
document.querySelector('[data-print]')?.addEventListener('click', () => window.print());

const figure = byId('figure');
document.querySelectorAll('.paper-figure').forEach(button => {
  button.addEventListener('click', () => {
    const img = button.querySelector('img');
    figure.querySelector('img').src = img.src;
    figure.querySelector('img').alt = img.alt;
    byId('figure-heading').textContent = button.closest('article').querySelector('h3').textContent;
    figure.showModal();
  });
});

const citation = byId('citation');
const reference = citation.querySelector('pre');
const copyButton = citation.querySelector('[data-copy]');
const copyLabel = copyButton.querySelector('span');
const originalLabel = copyLabel.textContent;
document.querySelectorAll('[data-cite]').forEach(button => {
  button.addEventListener('click', () => {
    reference.textContent = button.closest('article').querySelector('template').content.textContent;
    citation.querySelector('.citation-note').textContent = button.dataset.cite;
    copyLabel.textContent = originalLabel;
    citation.showModal();
  });
});
copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(reference.textContent);
    copyLabel.textContent = copyButton.dataset.done;
  } catch {
    window.getSelection().selectAllChildren(reference);
    copyLabel.textContent = copyButton.dataset.error;
  }
});

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
}

document.querySelectorAll('[data-copy-email]').forEach(link => {
  const label = link.querySelector('span');
  const original = label.textContent;
  let resetTimer;
  link.addEventListener('click', async event => {
    event.preventDefault();
    if (await copyText(link.dataset.copyEmail)) {
      label.textContent = link.dataset.done;
      clearTimeout(resetTimer);
      resetTimer = setTimeout(() => { label.textContent = original; }, 1800);
    } else {
      location.href = link.href;
    }
  });
});
