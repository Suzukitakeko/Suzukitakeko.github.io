import { writeFile } from 'node:fs/promises';
import { profile as p, news, publications as papers, education, experience, services, openSource } from './profile.mjs';
import { icon } from './icons.mjs';

const authorName = p.name;
const isFirstAuthor = ({ authors, coFirstAuthors }) =>
  authors.slice(0, coFirstAuthors || 1).includes(authorName);
const publications = papers.toSorted((a, b) =>
  Number(isFirstAuthor(b)) - Number(isFirstAuthor(a)) || b.year - a.year
);

const escape = (s) => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const plain = (s) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replaceAll('**', '');
const external = 'target="_blank" rel="noopener noreferrer"';

function inline(text) {
  return escape(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((email|(?:#|https?:\/\/|mailto:|assets\/)[^)]+)\)/g,
      (_, label, href) => {
        if (href === 'email' && label === 'email') label = escape(p.email);
        if (href === 'email') href = p.email ? 'mailto:' + escape(p.email) : '';
        return href ? `<a href="${href}"${href.startsWith('https:') ? ' ' + external : ''}>${label}</a>` : label;
      });
}

function citation(paper) {
  if (paper.bibtex) return paper.bibtex;
  const { id, authors, title, year, conference, venue } = paper;
  return `@inproceedings{${id}${year},
  title     = {{${title}}},
  author    = {${authors.join(' and ')}},
  booktitle = {${conference || venue}},
  year      = {${year}}
}`;
}

function render() {
  const educationTitle = 'Education';
  const sections = [
    ['about', 'About'],
    ['education', educationTitle, education],
    ['news', 'News', news],
    ['publications', 'Publications', publications],
    ['open-source', 'Open Source', openSource],
    ['experience', 'Experience', experience],
    ['service', 'Service', services],
  ].filter(([, , data]) => !data || data.length);
  const name = escape(p.name);
  const cvTitle = 'Curriculum Vitae';
  const allPapers = 'Publications';
  const frame = p.portraitFrame;
  const portraitStyle = frame
    ? ` style="width: ${+frame.width}%; transform: translate(-${+frame.x}%, -${+frame.y}%)"` : '';
  const close = `<button class="square close" type="button" data-close aria-label="Close">${icon('close')}</button>`;
  const date = (ym) => {
    if (!ym) return 'Present';
    const [y,m] = ym.split('-');
    return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(new Date(+y, +m-1, 1));
  };
  const authorList = (paper) => paper.authors.map((author, index) => {
    const tag = author === authorName ? 'strong' : 'span';
    const mark = index < paper.coFirstAuthors ? '<sup>*</sup>' : '';
    return `<${tag}>${escape(author)}${mark}</${tag}>`;
  }).join(', ');
  const contributionNote = (paper) => paper.coFirstAuthors
    ? '<small class="contribution-note" lang="en">* Equal contribution</small>' : '';
  const more = (id, show, hide) => `
    <button type="button" class="text-action expand" aria-controls="${id}" aria-expanded="false" data-show="${show}" data-hide="${hide}">
      <span>${show}</span>${icon('down')}
    </button>`;
  const contact = (key, url, text, attrs = external) => url ?
    `<a href="${escape(url)}" ${attrs}>${icon(key)}<span>${text}</span></a>` : '';
  const contacts = [
    contact('mail', p.email && 'mailto:' + p.email, 'Email', `title="${escape(p.email)}"`),
    contact('scholar', p.scholar, 'Google Scholar'),
    contact('github', p.github, 'GitHub'),
    contact('orcid', p.orcid, 'ORCID'),
    p.cv ? contact('file', p.cv, cvTitle)
      : `<button type="button" data-open="cv" aria-haspopup="dialog">${icon('file')}<span>${cvTitle}</span></button>`,
  ].join('\n');

  const newsItems = news.map(([ym, text], i) => `
    <li${i >= 4 ? ' class="extra"' : ''}>
      <time datetime="${escape(ym)}">${date(ym)}</time>
      <div>${inline(text)}</div>
    </li>`).join('');

  const featured = publications.some(a => a.selected);
  const hasOtherPapers = featured && publications.some(a => !a.selected);
  const publicationItems = publications.map(paper => {
    const { id, title, venue, year, image, imageAlt, pdf, code, project, abstract } = paper;
    const paperTitle = escape(title);
    const primary = pdf || project || code;
    const heading = primary ? `<a href="${escape(primary)}" ${external}>${paperTitle}</a>` : paperTitle;
    const thumb = image ? `
      <button type="button" class="paper-figure" aria-haspopup="dialog" aria-label="Enlarge figure · ${paperTitle}">
        <img src="${escape(image)}" alt="${escape(imageAlt) || paperTitle}" loading="lazy">
        ${icon('zoom')}
      </button>` : '';
    const links = [
      contact('file', pdf, 'Paper'),
      contact('code', code, 'Code'),
      contact('link', project, 'Project'),
      contact('play', paper.demo, 'Demo'),
      abstract ? `<button type="button" aria-controls="abstract-${id}" aria-expanded="false" data-abstract>${icon('file')}Abstract</button>` : '',
      `<button type="button" data-cite="${escape(paper.citationNote)}" aria-haspopup="dialog">${icon('cite')}BibTeX</button>`,
    ].filter(Boolean).join('');
    return `
    <article id="${id}" class="paper${thumb ? ' illustrated' : ''}${featured && !paper.selected ? ' extra' : ''}">
      ${thumb}
      <div class="paper-info">
        <h3>${heading}</h3>
        <p class="authors">${authorList(paper)}</p>
        ${contributionNote(paper)}
        <p class="venue"><strong>${escape(venue)} ${year}</strong>${paper.note ? ' · '+escape(paper.note) : ''}</p>
        <div class="paper-links">${links}</div>
      </div>
      ${abstract ? `<p id="abstract-${id}" class="abstract" hidden>${escape(abstract)}</p>` : ''}
      <template>${escape(citation(paper))}</template>
    </article>`;
  }).join('');

  const month = ym => `<time datetime="${escape(ym)}">${escape(ym.replace('-', '.'))}</time>`;
  const educationList = `<ul class="education">${education.map(item => `
    <li>
      <div class="period">${month(item.start)} – ${month(item.end)}${item.expected ? ' <em>(expected)</em>' : ''}</div>
      ${item.emblem ? `<span class="emblem"><img src="${escape(item.emblem)}" alt=""></span>` : ''}
      <div class="school">
        <strong>${escape(item.school)}</strong>${item.abbreviation ? ' (' + escape(item.abbreviation) + ')' : ''}
        ${item.degree ? `<span class="degree">${escape(item.degree)}</span>` : ''}
      </div>
    </li>`).join('')}
  </ul>`;
  const experienceItems = experience.map(item => `
    <li><div class="period">${date(item.start)} – ${date(item.end)}</div>
      <div><h3>${escape(item.role)}<span> · ${escape(item.place)}</span></h3>
      ${item.detail ? `<p>${escape(item.detail)}</p>` : ''}</div>
    </li>`).join('');
  const serviceItems = services.map(item => `
    <div><dt>${escape(item.role)}</dt><dd>${escape(item.items)}</dd></div>`).join('');
  const projects = openSource.map(item => `
    <li>
      <a href="${escape(item.url)}" ${external}>${icon('github')}${escape(item.title)}${icon('link')}</a>
      <p>${escape(item.description)}</p>
    </li>`).join('');

  const cv = `
  <dialog id="cv" class="cv" aria-labelledby="cv-heading">
    <div class="dialog-controls">
      <button class="text-action" type="button" data-print>${icon('print')}Print / Save PDF</button>
      ${close}
    </div>
    <div class="resume">
      <h2 id="cv-heading">${name}</h2>
      <p>${[p.role, p.institution].filter(Boolean).map(escape).join(' · ')}</p>
      <p>${[p.email, p.location].filter(Boolean).map(escape).join(' · ')}</p>
      <h3>Research Interests</h3>
      <p>${escape(plain(p.bio[1] ?? p.bio[0] ?? ''))}</p>
      ${education.length ? `<h3>${educationTitle}</h3>${educationList}` : ''}
      ${experience.length ? `<h3>Experience</h3><ul class="positions">${experienceItems}</ul>` : ''}
      ${publications.length ? `<h3>${allPapers}</h3><ol>${publications.map(a =>
        `<li>${authorList(a)}. <em>${escape(a.title)}</em>. ${escape(a.venue)} ${a.year}.${contributionNote(a)}</li>`).join('')}</ol>` : ''}
      ${services.length ? `<h3>Academic Service</h3><dl class="service-list">${serviceItems}</dl>` : ''}
      ${openSource.length ? `<h3>Open Source</h3><ul class="projects">${projects}</ul>` : ''}
    </div>
  </dialog>`;

  return `<!doctype html>
<!-- Generated by build.mjs. Edit profile.mjs to update this page. -->
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${name} · ${escape(p.institution)} · Academic Homepage</title>
  <meta name="description" content="${escape(plain(p.bio.slice(0,2).join(' ')))}">
  <link rel="icon" href="assets/mark.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/source-serif-4.woff2" as="font" type="font/woff2" crossorigin>
  <script>
    document.documentElement.classList.add('js');
    try {
      if (localStorage.getItem('academic-theme') === 'dark') document.documentElement.dataset.theme = 'dark';
    } catch {}
  </script>
  <link rel="stylesheet" href="style.css">
  <script defer src="main.js"></script>
</head>
<body>
  <a class="skip" href="#bio">Skip to main content</a>
  <header class="masthead">
    <div class="container bar">
      <a class="brand" href="#about">
        <img src="assets/mark.svg" width="46" height="35" alt="">${name}
      </a>
      <nav id="navigation" aria-label="Sections">
        ${sections.map(([id, text], i) =>
          `<a href="#${id}"${i===0 ? ' aria-current="location"' : ''}>${text}</a>`).join('\n        ')}
      </nav>
      <div class="tools">
        <button class="square" type="button" id="theme" aria-label="Dark mode" aria-pressed="false">
          ${icon('moon')}${icon('sun')}
        </button>
        <button class="square" type="button" id="menu" aria-controls="navigation" aria-label="Menu" aria-expanded="false">
          ${icon('menu')}${icon('close')}
        </button>
      </div>
    </div>
  </header>
  <div class="container layout" id="about">
    <aside class="profile" aria-label="Profile">
      <div class="identity">
        ${p.portrait ? `<div class="portrait"><img src="${escape(p.portrait)}" alt="${name}"${portraitStyle}></div>` : ''}
        <div>
          <h1>${name}</h1>
          ${p.role ? `<p class="role">${escape(p.role)}</p>` : ''}
          <p class="${p.role ? 'institution' : 'role'}">${escape(p.institution)}</p>
          ${p.location ? `<p class="location">${icon('pin')}${escape(p.location)}</p>` : ''}
        </div>
      </div>
      <div class="contacts">${contacts}</div>
    </aside>
    <main>
      <section id="bio" aria-labelledby="about-heading">
        <div class="intro">
          <h2 id="about-heading">About Me</h2>
          ${p.bio.map(paragraph => `<p>${inline(paragraph)}</p>`).join('\n          ')}
        </div>
        ${p.illustration ? `<img class="campus" width="990" height="660" src="${escape(p.illustration)}" data-night="${escape(p.illustrationDark)}" alt="" fetchpriority="high">` : ''}
      </section>
      ${education.length ? `<section id="education" aria-labelledby="education-heading">
        <div class="heading"><h2 id="education-heading">${educationTitle}</h2></div>
        ${educationList}
      </section>` : ''}
      ${news.length ? `<section id="news" aria-labelledby="news-heading">
        <div class="heading">
          <h2 id="news-heading">News</h2>
          ${news.length > 4 ? more('updates', 'View all', 'Show less') : ''}
        </div>
        <ol id="updates" class="timeline">${newsItems}
        </ol>
      </section>` : ''}
      ${publications.length ? `<section id="publications" aria-labelledby="pub-heading">
        <div class="heading">
          <h2 id="pub-heading">${allPapers}</h2>
          ${hasOtherPapers ? more('papers', 'View all', 'Selected only')
            : p.scholar ? `<a class="text-action" href="${escape(p.scholar)}" ${external}>Google Scholar ${icon('link')}</a>` : ''}
        </div>
        <div id="papers">${publicationItems}
        </div>
      </section>` : ''}
      ${openSource.length ? `<section id="open-source" aria-labelledby="source-heading">
        <div class="heading"><h2 id="source-heading">Open Source</h2>
          ${p.github ? `<a class="text-action" href="${escape(p.github)}" ${external}>GitHub ${icon('link')}</a>` : ''}
        </div>
        <ul class="projects">${projects}</ul>
      </section>` : ''}
      ${experience.length ? `<section id="experience" aria-labelledby="exp-heading">
        <div class="heading"><h2 id="exp-heading">Experience</h2></div>
        <ul class="positions">${experienceItems}</ul>
      </section>` : ''}
      ${services.length ? `<section id="service" aria-labelledby="service-heading">
        <div class="heading"><h2 id="service-heading">Academic Service</h2></div>
        <dl class="service-list">${serviceItems}</dl>
      </section>` : ''}
    </main>
  </div>
  <footer>
    <div class="container foot">
      <span>© ${p.updated.slice(0,4)} ${name}</span>
      <span>Last updated ${date(p.updated)}</span>
      <a href="#about">Back to top${icon('up')}</a>
    </div>
  </footer>
  ${!p.cv ? cv : ''}
  <dialog id="citation" aria-labelledby="cite-heading">
    <div class="dialog-heading"><h2 id="cite-heading">BibTeX</h2>${close}</div>
    <pre tabindex="0" dir="ltr"></pre>
    <p class="citation-note"></p>
    <button type="button" class="primary" data-copy data-done="Copied" data-error="Select and copy manually">
      ${icon('copy')}<span aria-live="polite">Copy BibTeX</span>
    </button>
  </dialog>
  ${publications.some(paper => paper.image) ? `<dialog id="figure" aria-labelledby="figure-heading">
    <div class="dialog-heading"><h2 id="figure-heading"></h2>${close}</div>
    <img alt="">
  </dialog>` : ''}
</body>
</html>
`;
}

await writeFile(new URL('index.html', import.meta.url), render());
