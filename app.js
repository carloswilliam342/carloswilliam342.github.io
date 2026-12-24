'use strict';

const owner = 'carloswilliam342';
const pageSize = 9;
const featured = new Map([
  ['Sinapse_api', {
    title: 'Sinapse', category: 'Educação inclusiva',
    summary: 'API para acompanhar rotinas pedagógicas e gerar atividades com IA para alunos neurodivergentes.',
    detail: 'A API da Sinapse organiza dados e rotinas pedagógicas e integra o Gemini para auxiliar na criação de atividades. O repositório contém o backend da plataforma.',
    technologies: ['TypeScript', 'Express', 'PostgreSQL'],
  }],
  ['Sistema-DSC', {
    title: 'Sistema DSC', category: 'Pesquisa qualitativa',
    summary: 'Plataforma que ajuda pesquisadores a analisar relatos individuais e construir discursos coletivos.',
    detail: 'A plataforma segue a metodologia do Discurso do Sujeito Coletivo. Ela recebe relatos individuais, ajuda a identificar ideias centrais e gera relatórios comparativos com exportação em PDF e Excel.',
    technologies: ['JavaScript', 'Express', 'MySQL'],
  }],
  ['UmBora', {
    title: 'UmBora', category: 'Mobilidade',
    summary: 'Aplicativo que conecta motoristas e passageiros para organizar caronas.',
    detail: 'UmBora reúne o aplicativo móvel, a API e o banco de dados em um monorepo. O app usa React Native e Expo, com uma API Express e PostgreSQL.',
    technologies: ['React Native', 'Expo', 'PostgreSQL'],
  }],
]);

const projectMedia = new Map([
  ['Sinapse_api', {
    image: 'sinapse', alt: 'Tela de acesso à plataforma de educação inclusiva Sinapse',
    live: 'https://plataforma-sinapse-alpha.vercel.app/', access: 'A área interna exige uma conta.',
  }],
  ['Sistema-DSC', {
    image: 'dsc', alt: 'Página inicial da plataforma DSC do IFMA',
    live: 'https://fabrica.ifma.edu.br/dsc/', access: 'As ferramentas de pesquisa exigem uma conta.',
  }],
  ['UmBora', {
    image: 'umbora', alt: 'Tela de cadastro e acesso do aplicativo de caronas UmBora', contain: true,
  }],
  ['carloswilliam342.github.io', {
    image: 'portfolio', alt: 'Página inicial do portfólio de Carlos William',
    live: 'https://carloswilliam342.github.io/',
  }],
  ['portfolio_william', {
    image: 'portfolio-original', alt: 'Tela inicial da primeira versão do portfólio de Carlos William',
  }],
  ['memory-game', {
    image: 'memory', alt: 'Tabuleiro do jogo da memória com cartas, nome do jogador e cronômetro',
  }],
  ['mario-game', {
    image: 'mario', alt: 'Jogo de navegador com o personagem saltando em uma fase com obstáculos',
  }],
  ['diagramas-uml', {
    image: 'uml', alt: 'Diagrama UML das classes e relações de uma biblioteca', contain: true,
  }],
  // Capturas de execuções locais e materiais dos repositórios.
  ["Aplicacao-web-ii", { image: "aplicacao-web-ii", alt: "Rota inicial do servidor Express retornando Hello World na execução local", contain: true }],
  ["aplicativoquizzWilliam", { image: "aplicativoquizzwilliam", alt: "Tela do protótipo Quizz Beta exibida na execução local do aplicativo", contain: true }],
  ["app_task", { image: "app_task", alt: "Tela de acesso do aplicativo de tarefas em Ruby on Rails na instância local" }],
  ["atividade-programa-o-disp-moveis", { image: "atividade-programa-o-disp-moveis", alt: "Contador exibindo o valor três após usar o botão Incrementar na execução local", contain: true }],
  ["Aula-poo", { image: "aula-poo", alt: "Saída de execução do exercício de matrizes em Java" }],
  ["Aula-web-II", { image: "aula-web-ii", alt: "Saída do exercício de funções JavaScript com os valores calculados na execução" }],
  ["avaliacao-estatistica", { image: "avaliacao-estatistica", alt: "Gráfico de distribuição de frequência dos tempos gerado pelo exercício em Python", contain: true }],
  ["buttons-react-native", { image: "buttons-react-native", alt: "Tela local que compara os efeitos de toque de botões em React Native", contain: true }],
  ["calculadora-de-rankeada", { image: "calculadora-de-rankeada", alt: "Saída de execução da calculadora de saldo e patente em JavaScript" }],
  ["Classe-de-tipo-do-heroi", { image: "classe-de-tipo-do-heroi", alt: "Saída de execução do exercício de classes e ataques de heróis em JavaScript" }],
  ["Classificador-nivel-de-heroi", { image: "classificador-nivel-de-heroi", alt: "Resultado do classificador de nível por experiência em JavaScript" }],
  ["contador-de-palavras", { image: "contador-de-palavras", alt: "Frequências calculadas pelo programa em Python para duas páginas HTML de exemplo locais" }],
  ["cursoqa", { image: "cursoqa", alt: "Fluxo de trabalho do exercício de garantia de qualidade, extraído do PDF do repositório", contain: true }],
  ["dio-lab-open-source", { image: "dio-lab-open-source", alt: "Guia público do desafio Profile README do laboratório open source da DIO" }],
  ["estoque-ads", { image: "estoque-ads", alt: "Mensagem de boas-vindas exibida pelo servidor Express do protótipo de estoque", contain: true }],
  ["estrutura-de-dados-listas", { image: "estrutura-de-dados-listas", alt: "Saída de execução das inserções, remoções e cálculos em uma lista encadeada em Java" }],
  ["lab-natty-or-not", { image: "lab-natty-or-not", alt: "README público do laboratório da DIO sobre inteligência artificial generativa" }],
  ["prova-web-ii", { image: "prova-web-ii", alt: "Saída de execução do exercício de transformação de letras em JavaScript" }],
  ["python-basico", { image: "python-basico", alt: "Saída de dois testes do exercício de operadores com valores informados ao programa Python" }],
  ["React-native", { image: "react-native", alt: "Linha do tempo do aplicativo React Native exibida na execução local", contain: true }],
  ["sistema-de-notas", { image: "sistema-de-notas", alt: "Listagem do sistema de notas executado com registros fictícios em um banco local" }],
  ["sistema-escola", { image: "sistema-escola", alt: "Saída de execução do menu principal do sistema escolar em C" }],
  ["sistema-estoque", { image: "sistema-estoque", alt: "Tela de listagem de produtos do sistema de estoque em execução local" }],
  ["Site-loja-aula-web-ii", { image: "site-loja-aula-web-ii", alt: "Página da loja de exemplo servida pela aplicação Express em execução local", contain: true }],
  ["Status-bar-react-native", { image: "status-bar-react-native", alt: "Tela do exercício de StatusBar em React Native, executada localmente na web", contain: true }],
  ["tiktok-diario", { image: "tiktok-diario", alt: "Quadro do episódio sobre o triângulo de Kanizsa renderizado pelo código original do projeto", contain: true }],
]);

const languageColors = new Map([
  ['JavaScript', '#f1e05a'], ['TypeScript', '#75baff'], ['Python', '#82bedb'],
  ['HTML', '#ff9b83'], ['CSS', '#c7a5fa'], ['Java', '#ed9b57'], ['Ruby', '#ff8a9c'],
  ['C', '#b5bdce'], ['Handlebars', '#f4a969'], ['Jupyter Notebook', '#f6a671'],
]);

const byId = (id) => document.getElementById(id);
const search = byId('project-search');
const languageFilter = byId('language-filter');
const sort = byId('project-sort');
const grid = byId('repo-grid');
const featuredGrid = byId('featured-grid');
const dialog = byId('project-dialog');
const collator = new Intl.Collator('pt-BR', { sensitivity: 'base', numeric: true });
let repositories = window.PORTFOLIO_REPOSITORIES;
const initialDescriptions = new Map(repositories.map(({ name, description }) => [name, description]));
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

function externalLink(url, className, label, glyph) {
  const link = element('a', className, label);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.append(icon(glyph));
  return link;
}

function githubUrl(name) {
  return `https://github.com/${owner}/${encodeURIComponent(name)}`;
}

function projectCover(media, title) {
  const src = `./assets/prints/${media.image}.webp`;
  const cover = element('a', `project-cover${media.contain ? ' project-cover-contained' : ''}`);
  cover.href = src;
  cover.target = '_blank';
  cover.rel = 'noopener noreferrer';
  cover.setAttribute('aria-label', `Ampliar print de ${title}`);
  const shot = element('img');
  shot.src = src;
  shot.alt = media.alt;
  shot.loading = 'lazy';
  shot.decoding = 'async';
  shot.addEventListener('error', () => cover.remove(), { once: true });
  cover.append(shot);
  return cover;
}

function projectActions(repo, title, media) {
  const actions = element('div', 'project-actions');
  if (media?.live) {
    const live = externalLink(media.live, 'button button-live', 'Testar ao vivo', 'external');
    live.setAttribute('aria-label', `Testar ao vivo: ${title}`);
    actions.append(live);
  }
  const source = externalLink(githubUrl(repo.name), 'button button-border', 'GitHub', 'github');
  source.setAttribute('aria-label', `GitHub: ${title}`);
  actions.append(source);
  return actions;
}

function tags(values) {
  const list = element('ul', 'tags');
  list.setAttribute('aria-label', 'Tecnologias');
  list.append(...values.map((value) => element('li', '', value)));
  return list;
}

function showDetails(repo, highlight) {
  const content = byId('dialog-content');
  const media = projectMedia.get(repo.name);
  const title = element('h2', '', highlight.title);
  title.id = 'dialog-title';
  content.replaceChildren(element('p', 'detail-category', highlight.category), title,
    element('p', '', highlight.detail), tags(highlight.technologies));
  if (media?.access) content.append(element('p', '', media.access));
  content.append(projectActions(repo, highlight.title, media));
  dialog.showModal();
}

function renderFeatured() {
  const cards = [];
  for (const [name, highlight] of featured) {
    const repo = repositories.find((project) => project.name === name);
    if (!repo) continue;

    const card = element('article', 'feature-card');
    const media = projectMedia.get(name);
    if (media?.image) card.append(projectCover(media, highlight.title));

    const title = element('h3', '', highlight.title);
    const details = element('button', 'section-link text-button', 'Ver projeto');
    details.type = 'button';
    details.setAttribute('aria-label', `Ver projeto ${highlight.title}`);
    details.append(icon('right'));
    details.addEventListener('click', () => showDetails(repo, highlight));
    const body = element('div', 'card-body');
    body.append(element('span', 'category', highlight.category), title, element('p', '', highlight.summary),
      tags(highlight.technologies), details, projectActions(repo, highlight.title, media));
    card.append(body);
    cards.push(card);
  }
  featuredGrid.replaceChildren(...cards);
  byId('destaques').hidden = !cards.length;
}

function buildRepositoryCard(repo) {
  const highlight = featured.get(repo.name);
  const title = highlight?.title ?? repo.name;
  const media = projectMedia.get(repo.name);
  const summary = highlight?.summary || repo.description?.trim();
  const meta = element('span', 'repo-meta');
  if (repo.language) {
    const dot = element('span', 'language-dot');
    const color = languageColors.get(repo.language);
    if (color) dot.style.setProperty('--language', color);
    meta.append(dot, document.createTextNode(repo.language));
  }
  if (repo.fork) meta.append(document.createTextNode(repo.language ? ' · Fork' : 'Fork'));
  if (repo.archived) meta.append(document.createTextNode(meta.textContent ? ' · Arquivado' : 'Arquivado'));

  const body = element('div', 'card-body');
  body.append(element('h3', '', title));
  if (summary) body.append(element('p', '', summary));
  if (meta.textContent) body.append(meta);
  body.append(projectActions(repo, title, media));
  const card = element('article', 'repo-card');
  if (media?.image) card.append(projectCover(media, title));
  card.append(body);
  return card;
}

function searchText(text) {
  return text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

function availableLanguages() {
  const previous = languageFilter.value;
  const languages = [...new Set(repositories.map((repo) => repo.language).filter(Boolean))].sort(collator.compare);
  languageFilter.replaceChildren(new Option('Todas as linguagens', ''), ...languages.map((language) => new Option(language, language)));
  languageFilter.value = languages.includes(previous) ? previous : '';
}

function sortedRepositories() {
  const query = searchText(search.value).trim().split(/\s+/).filter(Boolean);
  const selectedLanguage = languageFilter.value;
  const matches = repositories.filter((repo) => {
    if (selectedLanguage && repo.language !== selectedLanguage) return false;
    const highlight = featured.get(repo.name);
    const haystack = searchText([repo.name, repo.description, repo.language, ...repo.topics,
      highlight?.title, highlight?.category, highlight?.summary, ...(highlight?.technologies ?? [])].join(' '));
    return query.every((term) => haystack.includes(term));
  });

  if (sort.value === 'name') return matches.sort((a, b) => collator.compare(a.name, b.name));

  const priority = [...featured.keys()];
  const rank = (name) => priority.includes(name) ? priority.indexOf(name) : priority.length;
  return matches.sort((a, b) => rank(a.name) - rank(b.name)
    || (b.pushed ?? '').localeCompare(a.pushed ?? '') || collator.compare(a.name, b.name));
}

function renderCatalog() {
  const matches = sortedRepositories();
  const count = matches.length;
  const pageCount = Math.ceil(count / pageSize);
  currentPage = Math.min(currentPage, Math.max(pageCount, 1));
  const start = (currentPage - 1) * pageSize;
  grid.replaceChildren(...matches.slice(start, start + pageSize).map(buildRepositoryCard));

  const range = count ? `${start + 1}–${Math.min(start + pageSize, count)} de ${count}` : '0';
  byId('results-count').textContent = `${range} ${count === 1 ? 'repositório' : 'repositórios'}`;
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

async function refreshRepositories() {
  const live = [];
  const signal = AbortSignal.timeout(8500);
  try {
    for (let page = 1; ; page += 1) {
      const response = await fetch(`https://api.github.com/users/${owner}/repos?type=owner&per_page=100&page=${page}`, { signal });
      if (!response.ok) return;
      const batch = await response.json();
      if (!Array.isArray(batch)) return;
      for (const repo of batch) {
        if (repo.visibility !== 'public' || repo.owner?.login !== owner || typeof repo.name !== 'string') continue;
        const description = repo.description?.trim() || initialDescriptions.get(repo.name) || null;
        live.push({ name: repo.name, description, language: repo.language, homepage: repo.homepage,
          pushed: repo.pushed_at, topics: repo.topics ?? [], archived: repo.archived, fork: repo.fork });
      }
      if (batch.length < 100) break;
    }
  } catch {
    // O catálogo inicial segue disponível quando a API não responde.
    return;
  }

  if (JSON.stringify(live) === JSON.stringify(repositories)) return;
  const applyUpdate = () => {
    if (dialog.open) {
      dialog.addEventListener('close', applyUpdate, { once: true });
      return;
    }
    const active = document.activeElement;
    if ([grid, featuredGrid, languageFilter, byId('pagination')].some((node) => node.contains(active))) {
      active.addEventListener('focusout', () => setTimeout(applyUpdate, 0), { once: true });
      return;
    }
    repositories = live;
    byId('repo-total').textContent = String(live.length);
    availableLanguages();
    renderFeatured();
    renderCatalog();
  };
  applyUpdate();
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

byId('repo-total').textContent = String(repositories.length);
availableLanguages();
renderFeatured();
renderCatalog();
refreshRepositories();
