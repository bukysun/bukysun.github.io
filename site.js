const root = document.documentElement;
const theme = document.querySelector('#theme');
function setMode(dark) {
  root.classList.toggle('dark', dark);
  theme.setAttribute('aria-pressed', dark);
}
try { setMode(localStorage.getItem('theme') === 'dark'); } catch { setMode(false); }
theme.onclick = () => {
  setMode(!root.classList.contains('dark'));
  try { localStorage.setItem('theme', root.className); } catch {}
};
const links = [...document.querySelectorAll('nav a')];
function highlight() {
  const bottom = window.innerHeight + scrollY >= root.scrollHeight - 2;
  const target = document.querySelector(':target');
  const section = target?.closest('section');
  const selected = links.find(a => a.hash === '#' + section?.id &&
    target.getBoundingClientRect().top >= 0);
  const active = bottom ? (selected || (scrollY ? links.at(-1) : links[0])) : links.filter(a =>
    document.querySelector(a.hash).getBoundingClientRect().top <= document.querySelector("header").offsetHeight + 27
  ).pop() || links[0];
  links.forEach(a => a.classList.toggle('active', a === active));
}
window.addEventListener('scroll', highlight, {passive:true});
window.addEventListener('hashchange', highlight);
window.addEventListener('resize', highlight);
highlight();
