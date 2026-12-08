(() => {
  const menu = document.querySelector('.lm-creator-menu');
  if (!(menu instanceof HTMLDetailsElement)) return;
  const summary = menu.querySelector('summary');
  document.addEventListener('pointerdown', e => {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener('focusin', e => {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener('keydown', e => {
    if (!menu.open || e.key !== 'Escape') return;
    e.preventDefault(); e.stopImmediatePropagation();
    menu.open = false; summary.focus();
  }, true);
  addEventListener('pageshow', () => { menu.open = false; });
})();