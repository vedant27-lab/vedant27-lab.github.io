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
const projectLink = document.querySelector('.section-title a');
const homepageTitle = document.title;
function navigate(event) {
  const id = location.hash.slice(1);
  if (id === 'content' && event) return;
  const page = pages.find(section => section.id === id) || pages[0];
  const home = page.id === 'home';
  for (const section of pages) {
    section.hidden = section !== page && !(home && section.id === 'projects');
  }
  for (const card of document.querySelectorAll('.extra')) card.hidden = home;
  projectTitle.textContent = home ? 'Selected projects' : 'All projects';
  projectLink.textContent = home ? 'All projects →' : '← Home';
  projectLink.href = home ? '#projects' : '#home';
  const active = page.matches('article') ? 'projects' : page.id;
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === '#' + active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  document.title = home ? homepageTitle : page.querySelector('h1,h2').textContent.replace(/\.$/, '') + ' — Vedant Patil';
  if (event) main.focus({preventScroll:true});
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', navigate);
navigate();
