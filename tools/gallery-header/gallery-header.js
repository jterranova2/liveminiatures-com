(() => {
  const root = document.documentElement;
  const button = document.querySelector('.lm-cycle-full');
  if (button instanceof HTMLButtonElement) {
    const label = button.querySelector('.lm-action-text');
    const fallback = () => root.classList.contains('lm-map-expanded');
    const update = () => {
      const expanded = Boolean(document.fullscreenElement) || fallback();
      const name = expanded ? 'Exit full screen' : 'Full screen';
      button.setAttribute('aria-pressed', String(expanded));
      button.setAttribute('aria-label', name);
      button.title = name;
      label.textContent = name;
    };
    button.hidden = false;
    button.addEventListener('click', async () => {
      if (document.fullscreenElement) {
        try { await document.exitFullscreen(); } catch { /* leave browser fullscreen controls available */ }
      } else if (fallback()) {
        root.classList.remove('lm-map-expanded');
      } else {
        try {
          if (typeof root.requestFullscreen !== 'function' || document.fullscreenEnabled === false) throw Error('not available');
          await root.requestFullscreen();
        } catch {
          root.classList.add('lm-map-expanded');
          window.scrollTo(0, 0);
        }
      }
      update();
    });
    document.addEventListener('fullscreenchange', update);
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && fallback()) {
        root.classList.remove('lm-map-expanded');
        update();
        button.focus();
      }
    });
    update();
  }

})();