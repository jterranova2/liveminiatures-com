(() => {
  const maps = [
    ['/ewr/', 'Newark Airport'],
    ['/sf/', 'San Francisco'],
    ['/sjc/', 'San José Airport'],
    ['/port/', 'New York Harbor'],
    ['/charleston/', 'Port of Charleston'],
    ['/sacramento/', 'Sacramento'],
    ['/cali/', 'California']
  ];
  const current = document.documentElement.dataset.mapPath || location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/');
  const title = document.querySelector('.lm-cycle-middle .lm-cycle-title');
  const entry = maps.find(([path]) => path === current);
  if (!title || !entry) return;

  const middle = title.parentElement;
  middle.classList.add('lm-can-switch');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'lm-cycle-title lm-map-choice';
  button.setAttribute('aria-label', 'Switch miniature. Current map: ' + entry[1]);
  button.setAttribute('aria-controls', 'lm-public-maps');
  button.append(...title.childNodes);
  const chevron = document.createElement('span');
  chevron.className = 'lm-map-chevron';
  chevron.setAttribute('aria-hidden', 'true');
  button.append(chevron);
  title.replaceWith(button);

  const list = document.createElement('ul');
  list.id = 'lm-public-maps';
  list.setAttribute('aria-label', 'Public miniatures');
  for (const [path, name] of maps) {
    const row = document.createElement('li');
    const link = document.createElement('a');
    link.href = path;
    link.textContent = name;
    if (path === current) link.setAttribute('aria-current', 'page');
    row.append(link);
    list.append(row);
  }
  middle.append(list);

  function setOpen(open) {
    list.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  }
  setOpen(false);
  button.addEventListener('click', () => setOpen(list.hidden));
  list.addEventListener('click', event => { if (event.target.closest('a')) setOpen(false); });
  document.addEventListener('pointerdown', event => {
    if (!list.hidden && !button.contains(event.target) && !list.contains(event.target)) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !list.hidden) {
      event.preventDefault();
      setOpen(false);
      button.focus();
    }
  });
  addEventListener('pageshow', event => { if (event.persisted) setOpen(false); });
})();
