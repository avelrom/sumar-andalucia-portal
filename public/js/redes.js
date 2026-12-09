// Vista previa de redes sociales (revisión interna). Compatible con <ClientRouter>.
(() => {
  function init() {
    const datos = document.getElementById('sm-data');
    if (!datos) return;
    const scope = [];
    const listen = (t, type, fn, opts) => { t.addEventListener(type, fn, opts); scope.push(() => t.removeEventListener(type, fn, opts)); };
    const data = JSON.parse(datos.textContent);
  const tabs = document.querySelectorAll('[data-net]');
  const show = (net) => {
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.net === net)));
    document.querySelectorAll('[data-panel]').forEach((p) => (p.hidden = p.dataset.panel !== net));
  };
  tabs.forEach((t) => t.addEventListener('click', () => { history.replaceState(null, '', `#${t.dataset.net}`); show(t.dataset.net); }));
  if (location.hash === '#bluesky') show('bluesky');

  const dialog = document.querySelector('.viewer');
  const img = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  let items = [];
  let at = 0;
  const paint = () => {
    img.src = items[at].img;
    caption.textContent = items[at].text;
    caption.hidden = !items[at].text;
    dialog.querySelectorAll('.viewer__nav').forEach((n) => (n.style.visibility = items.length > 1 ? 'visible' : 'hidden'));
  };
  const open = (list, i) => { items = list; at = i; paint(); dialog.showModal(); };
  const step = (n) => { at = (at + n + items.length) % items.length; paint(); };

  document.querySelectorAll('[data-post]').forEach((b) =>
    b.addEventListener('click', () => open(data.posts, Number(b.dataset.post))));
  const stories = data.highlights.flatMap((h) => h.slides.map((s) => ({ img: s, text: '' })));
  document.querySelectorAll('[data-story]').forEach((b) =>
    b.addEventListener('click', () => {
      const first = data.highlights.slice(0, Number(b.dataset.story)).reduce((n, h) => n + h.slides.length, 0);
      open(stories, first);
    }));

  dialog.querySelector('.viewer__close').addEventListener('click', () => dialog.close());
  dialog.querySelector('.viewer__nav--prev').addEventListener('click', () => step(-1));
  dialog.querySelector('.viewer__nav--next').addEventListener('click', () => step(1));
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1); });

    return () => scope.forEach((off) => off());
  }
  let off = null;
  const run = () => { if (off) off(); off = init() || null; };
  document.addEventListener('astro:before-swap', () => { if (off) off(); off = null; });
  document.addEventListener('astro:page-load', run);
  document.addEventListener('DOMContentLoaded', () => setTimeout(() => { if (!off) run(); }, 0));
})();
