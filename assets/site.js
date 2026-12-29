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
    section.hidden = section !== page && !(home && ['projects', 'certifications'].includes(section.id));
  }
  for (const card of document.querySelectorAll('.extra')) card.hidden = home;
  projectTitle.textContent = home ? 'Selected projects' : 'All projects';
  projectLink.textContent = home ? 'All projects →' : '← Home';
  projectLink.href = home ? '#projects' : '#home';
  const active = page.matches('article') ? 'projects' : page.id === 'certifications' ? 'about' : page.id;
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
