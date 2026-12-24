// Optional enhancements: close the mobile menu after a jump, open legal sections on deep links, and a dialog lightbox.
// Without JS the menu and the gallery links still work (images open directly).
(() => {
  const menu = document.querySelector('.menu');
  if (menu) {
    menu.addEventListener('click', e => { if (e.target.closest('a')) menu.open = false; });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') menu.open = false; });
  }

  // Footer links and deep links to a legal section open it first, then scroll to it.
  const openLegal = () => {
    const d = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!d || !d.matches('details.ld')) return;
    d.open = true;
    d.scrollIntoView();
  };
  addEventListener('hashchange', openLegal);
  openLegal();

  const dlg = document.getElementById('lb');
  if (!dlg || !dlg.showModal) return;
  const img = dlg.querySelector('img');
  let set = [], i = 0;

  const show = n => {
    i = (n + set.length) % set.length;
    const a = set[i], t = a.querySelector('img');
    img.src = a.href;
    img.alt = t ? t.alt : '';
  };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-lb]');
    if (!a) return;
    e.preventDefault();
    set = [...a.closest('[data-gallery]').querySelectorAll('a[data-lb]')];
    show(set.indexOf(a));
    dlg.showModal();
  });
  dlg.querySelector('.lb-x').onclick = () => dlg.close();
  dlg.querySelector('.lb-p').onclick = () => show(i - 1);
  dlg.querySelector('.lb-n').onclick = () => show(i + 1);
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
})();
