const root = document.documentElement;
const theme = document.querySelector('#theme');
function setTheme(mode) {
  root.dataset.theme = mode;
  document.querySelector('meta[name="theme-color"]').content = mode === 'light' ? '#fcfaf6' : '#15151d';
  theme.setAttribute('aria-label', mode === 'light' ? 'Switch to dark mode' : 'Switch to light mode');
}
let saved;
try { saved = localStorage.getItem('color-mode'); } catch {}
setTheme(saved === 'light' ? 'light' : 'dark');
theme.hidden = false;
theme.addEventListener('click', () => {
  setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  try { localStorage.setItem('color-mode', root.dataset.theme); } catch {}
});

// Hash navigation works with a file URL, a custom domain or a repository subpath.
const main = document.querySelector('main');
const pages = [...main.children];
const projectTitle = document.querySelector('#projects h2');
const projectLink = document.querySelector('#projects .section-title a');
const homepageTitle = document.title;
// The article holds the canonical URLs. Cards reuse those links without fetching
// external services, so a sleeping demo never blocks the portfolio.
const filters = document.querySelector('.filters');
const cards = [...document.querySelectorAll('#projects .card')];
for (const card of cards) {
  const title = card.querySelector('h3 a');
  const article = document.getElementById(title.hash.slice(1));
  const actions = article.querySelector('.actions').cloneNode(true);
  for (const anchor of actions.querySelectorAll('a')) {
    anchor.setAttribute('aria-label', title.textContent + ' — ' + anchor.textContent.replace(' ↗', ''));
    if (anchor.textContent === 'View source ↗') anchor.textContent = 'Source ↗';
  }
  if (article.querySelector('.access')?.textContent === 'Sign-in required') {
    const note = document.createElement('span');
    note.textContent = 'Sign-in required';
    actions.append(note);
  }
  card.append(actions);
}
const filterRules = {
  projects: () => true,
  live: card => !!card.querySelector('.app'),
  apis: card => !!card.querySelector('.api')
};
for (const item of filters.querySelectorAll('a')) {
  item.textContent += ' (' + cards.filter(filterRules[item.hash.slice(1)]).length + ')';
}

// Keep the home timeline independent of the full Experience page and its filters.
const internships = [...document.querySelectorAll('.internship')];
const toggleInternships = document.querySelector('#toggle-internships');
const isExpanded = row => row.getAttribute('aria-expanded') === 'true';
function expandInternship(row, open) {
  row.setAttribute('aria-expanded', open);
  row.nextElementSibling.inert = !open;
}
function updateTimelineLabel() {
  toggleInternships.textContent = internships.every(isExpanded) ? 'Collapse all' : 'Expand all';
}
for (const row of internships) {
  row.addEventListener('click', () => {
    expandInternship(row, !isExpanded(row));
    updateTimelineLabel();
  });
}
toggleInternships.hidden = false;
toggleInternships.addEventListener('click', () => {
  const open = !internships.every(isExpanded);
  for (const row of internships) expandInternship(row, open);
  updateTimelineLabel();
});

const timelineTabs = document.querySelector('.timeline-tabs');
const milestones = document.querySelectorAll('.timeline li');
timelineTabs.hidden = false;
for (const tab of timelineTabs.querySelectorAll('button')) {
  tab.addEventListener('click', () => {
    for (const button of timelineTabs.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', button === tab);
    }
    const kind = tab.dataset.kind;
    for (const milestone of milestones) {
      milestone.hidden = kind !== 'all' && milestone.dataset.kind !== kind;
    }
  });
}

function navigate(event) {
  const id = location.hash.slice(1);
  if (id === 'content' && event) return;
  const inProjects = Object.hasOwn(filterRules, id);
  const page = pages.find(section => section.id === (inProjects ? 'projects' : id)) || pages[0];
  const home = page.id === 'home';
  for (const section of pages) {
    section.hidden = section !== page && !(home && ['projects', 'certifications'].includes(section.id));
  }
  filters.hidden = !inProjects;
  document.querySelector('.startup').hidden = id !== 'live' && id !== 'apis';
  for (const item of filters.querySelectorAll('a')) {
    if (item.hash === '#' + id) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
  for (const card of cards) {
    card.hidden = inProjects ? !filterRules[id](card) : card.classList.contains('extra');
  }
  projectTitle.textContent = home ? 'Selected projects' : 'All projects';
  projectLink.textContent = home ? 'All projects →' : '← Home';
  projectLink.href = home ? '#projects' : '#home';
  const active = page.matches('article') ? 'projects' : page.id === 'certifications' ? 'about' : page.id;
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === '#' + active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  document.title = home ? homepageTitle : page.querySelector('h1,h2').textContent.replace(/\.$/, '') + ' — Vedant Patil';
  if (event && !filters.contains(document.activeElement)) main.focus({preventScroll:true});
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', navigate);
navigate();

// Both displays share one state. Native buttons also support Enter and Space.
const displays = document.querySelectorAll('.display');
const modes = ['smile', 'code', 'heart'];
let mode = 0;
function changeDisplay() {
  mode = (mode + 1) % modes.length;
  root.dataset.screen = modes[mode];
  for (const button of displays) {
    button.setAttribute('aria-label', 'Computer showing ' + modes[mode] + '. Change display');
  }
}
for (const button of displays) button.addEventListener('click', changeDisplay);

// Light just the existing grid near the pointer. No timer or animation loop at rest.
const light = document.querySelector('.grid-light');
const face = document.querySelector('.computer .gaze');
const computer = document.querySelector('.computer');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let x, y, frame, fade;
function draw() {
  frame = 0;
  const rect = computer.getBoundingClientRect();
  if (rect.width) {
    const dx = (x - rect.left) / rect.width - .53;
    const dy = (y - rect.top) / rect.height - .34;
    const length = Math.max(.6, Math.hypot(dx, dy));
    face.setAttribute('transform', 'translate(' + Math.round(3 * dx / length) + ' ' + Math.round(2 * dy / length) + ')');
  }
  light.style.setProperty('--x', x + 'px');
  light.style.setProperty('--y', y + 'px');
  light.classList.add('lit');
}
function rest() {
  cancelAnimationFrame(frame);
  frame = 0;
  light.classList.remove('lit');
  face.removeAttribute('transform');
}
function follow(event) {
  if (reducedMotion.matches) return;
  x = event.clientX;
  y = event.clientY;
  if (!frame) frame = requestAnimationFrame(draw);
  clearTimeout(fade);
  fade = setTimeout(rest, 1150);
}
document.addEventListener('pointermove', follow, { passive:true });
document.addEventListener('pointerdown', follow, { passive:true });
document.documentElement.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse') rest();
});
window.addEventListener('blur', rest);
reducedMotion.addEventListener('change', rest);
