'use strict';

const owner = 'carloswilliam342';
const projects = window.PORTFOLIO_PROJECTS;
const pageSize = 9;
const languageColors = new Map([
  ['JavaScript', '#f1e05a'], ['TypeScript', '#75baff'], ['Python', '#82bedb'],
]);

const byId = (id) => document.getElementById(id);
const search = byId('project-search');
const languageFilter = byId('language-filter');
const sort = byId('project-sort');
const grid = byId('repo-grid');
const dialog = byId('project-dialog');
const collator = new Intl.Collator('pt-BR', { sensitivity: 'base', numeric: true });
let currentPage = 1;

function element(tag, className = '', value = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function icon(name) {
  const node = element('span', `icon icon-${name}`);
  node.setAttribute('aria-hidden', 'true');
  return node;
}

function externalLink(url, className, label, glyph, title) {
  const link = element('a', className, label);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.setAttribute('aria-label', `${label}: ${title}`);
  link.append(icon(glyph));
  return link;
}

function projectCover(project) {
  const src = `./assets/prints/${project.image}.webp`;
  const cover = element('a', `project-cover${project.contain ? ' project-cover-contained' : ''}`);
  cover.href = src;
  cover.target = '_blank';
  cover.rel = 'noopener noreferrer';
  cover.setAttribute('aria-label', `Ampliar print de ${project.title}`);
  const shot = element('img');
  shot.src = src;
  shot.alt = project.alt;
  shot.loading = 'lazy';
  shot.decoding = 'async';
  shot.addEventListener('error', () => cover.remove(), { once: true });
  cover.append(shot);
  return cover;
}

function projectActions(project) {
  const actions = element('div', 'project-actions');
  if (project.live) {
    actions.append(externalLink(project.live, 'button button-live', project.liveLabel ?? 'Testar ao vivo', 'external', project.title));
  }
  if (project.repository) {
    const url = `https://github.com/${owner}/${encodeURIComponent(project.repository)}`;
    actions.append(externalLink(url, 'button button-border', 'GitHub', 'github', project.title));
  }
  return actions;
}

function tags(values) {
  const list = element('ul', 'tags');
  list.setAttribute('aria-label', 'Tecnologias');
  list.append(...values.map((value) => element('li', '', value)));
  return list;
}

function showDetails(project) {
  const content = byId('dialog-content');
  const title = element('h2', '', project.title);
  title.id = 'dialog-title';
  content.replaceChildren(element('p', 'detail-category', project.category), title,
    element('p', '', project.detail), tags(project.technologies));
  if (project.access) content.append(element('p', '', project.access));
  content.append(projectActions(project));
  dialog.showModal();
}

function buildCard(project, featured = false) {
  const card = element('article', featured ? 'feature-card' : 'repo-card');
  if (project.image) card.append(projectCover(project));
  const body = element('div', 'card-body');
  if (featured) body.append(element('span', 'category', project.category));
  body.append(element('h3', '', project.title), element('p', '', project.summary));

  if (featured) {
    const details = element('button', 'section-link text-button', 'Ver projeto');
    details.type = 'button';
    details.setAttribute('aria-label', `Ver projeto ${project.title}`);
    details.append(icon('right'));
    details.addEventListener('click', () => showDetails(project));
    body.append(tags(project.technologies), details);
  } else if (project.language) {
    const dot = element('span', 'language-dot');
    const color = languageColors.get(project.language);
    if (color) dot.style.setProperty('--language', color);
    const meta = element('span', 'repo-meta');
    meta.append(dot, document.createTextNode(project.language));
    body.append(meta);
  }
  body.append(projectActions(project));
  card.append(body);
  return card;
}

function searchText(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

function renderCatalog() {
  const query = searchText(search.value).trim().split(/\s+/).filter(Boolean);
  const language = languageFilter.value;
  const matches = projects.filter((project) => {
    if (language && project.language !== language) return false;
    const haystack = searchText([project.title, project.repository, project.category, project.summary,
      project.detail, project.language, ...project.technologies].join(' '));
    return query.every((term) => haystack.includes(term));
  });
  if (sort.value === 'name') matches.sort((a, b) => collator.compare(a.title, b.title));

  const count = matches.length;
  const pageCount = Math.ceil(count / pageSize);
  currentPage = Math.min(currentPage, Math.max(pageCount, 1));
  const start = (currentPage - 1) * pageSize;
  grid.replaceChildren(...matches.slice(start, start + pageSize).map((project) => buildCard(project)));

  const range = count ? `${start + 1}–${Math.min(start + pageSize, count)} de ${count}` : '0';
  byId('results-count').textContent = `${range} ${count === 1 ? 'projeto' : 'projetos'}`;
  byId('no-results').hidden = count > 0;
  byId('pagination').hidden = pageCount < 2;
  byId('page-indicator').textContent = `Página ${currentPage} de ${pageCount}`;
  byId('prev-page').disabled = currentPage <= 1;
  byId('next-page').disabled = currentPage >= pageCount;
}

function resetPage() {
  currentPage = 1;
  renderCatalog();
}

function changePage(offset) {
  currentPage += offset;
  renderCatalog();
  byId('results-count').scrollIntoView({ block: 'start' });
  grid.querySelector('a')?.focus({ preventScroll: true });
}

byId('catalog-controls').addEventListener('submit', (event) => event.preventDefault());
search.addEventListener('input', resetPage);
languageFilter.addEventListener('change', resetPage);
sort.addEventListener('change', resetPage);
byId('clear-filters').addEventListener('click', () => {
  search.value = '';
  languageFilter.value = '';
  resetPage();
  search.focus();
});
byId('prev-page').addEventListener('click', () => changePage(-1));
byId('next-page').addEventListener('click', () => changePage(1));
dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});

const art = document.querySelector('.hero-art');
const canTilt = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
art.addEventListener('pointermove', (event) => {
  if (!canTilt.matches) return;
  const bounds = art.getBoundingClientRect();
  art.style.setProperty('--shift-x', `${((event.clientX - bounds.left) / bounds.width - .5) * 25}px`);
  art.style.setProperty('--shift-y', `${((event.clientY - bounds.top) / bounds.height - .5) * 25}px`);
});
art.addEventListener('pointerleave', () => {
  art.style.removeProperty('--shift-x');
  art.style.removeProperty('--shift-y');
});

byId('project-total').textContent = String(projects.length);
const languages = [...new Set(projects.map((project) => project.language).filter(Boolean))].sort(collator.compare);
languageFilter.append(...languages.map((language) => new Option(language, language)));
const highlights = projects.filter((project) => project.featured);
byId('featured-grid').replaceChildren(...highlights.map((project) => buildCard(project, true)));
byId('destaques').hidden = !highlights.length;
renderCatalog();
