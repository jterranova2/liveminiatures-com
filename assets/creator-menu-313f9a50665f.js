(() => {
  const menu = document.querySelector('.lm-creator-menu');
  if (!(menu instanceof HTMLDetailsElement)) return;
  const summary = menu.querySelector('summary');
  const progress = menu.querySelector('.lm-in-progress');
  const progressSummary = progress.querySelector('summary');
  const results = progress.querySelector('.lm-progress-results');
  const panel = menu.querySelector('.lm-creator-panel');
  function fitPanel() {
    if (!menu.open) return;
    panel.style.removeProperty('translate');
    const box = panel.getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const shift = Math.max(8 - box.left, 0) - Math.max(box.right - width + 8, 0);
    if (shift) panel.style.translate = shift + 'px 0';
  }
  addEventListener('resize', fitPanel);
  let request = 0;
  let lib;

  function load(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src; script.onload = resolve;
      script.onerror = () => { script.remove(); reject(new Error('Could not load drafts')); };
      document.head.append(script);
    });
  }
  function library() {
    if (!lib) lib = (window.supabase ? Promise.resolve() : load('/admin/supabase-2.118.0.js'))
      .then(() => window.LMDrafts?.menuList ? null : load('/drafts/drafts.js?v=creator-progress-1'))
      .then(() => window.LMDrafts)
      .catch(error => { lib = null; throw error; });
    return lib;
  }
  function line(copy, action) {
    const p = document.createElement('p');
    p.className = 'lm-progress-note';
    p.textContent = copy;
    if (action) {
      const a = document.createElement('a');
      a.href = '/admin/#drafts'; a.textContent = action;
      results.replaceChildren(p, a);
    } else results.replaceChildren(p);
  }
  function appendIdeas() {
    const ideas = document.querySelector('#lm-home-concepts');
    if (ideas instanceof HTMLTemplateElement) results.append(ideas.content.cloneNode(true));
  }
  function render(drafts) {
    if (!drafts.length) {
      line('No unfinished miniatures.');
      appendIdeas();
      return;
    }
    line('Estimated visual readiness · Newark is the benchmark.');
    const ul = document.createElement('ul');
    for (const draft of drafts) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '/drafts/?open=' + encodeURIComponent(draft.slug);
      a.className = 'lm-progress-row';
      a.style.setProperty('--progress', draft.readiness == null ? '0%' : draft.readiness + '%');
      const title = document.createElement('span');
      title.textContent = draft.title;
      const score = document.createElement('span');
      score.className = 'lm-progress-score';
      score.textContent = draft.readiness == null ? 'Not rated' : draft.readiness + '%';
      a.append(title, score);
      li.append(a); ul.append(li);
    }
    results.append(ul);
    appendIdeas();
  }
  progress.addEventListener('toggle', async () => {
    const token = ++request;
    fitPanel();
    if (!progress.open || !menu.open) { results.replaceChildren(); return; }
    let signedIn = false;
    try { signedIn = Boolean(localStorage.getItem('lm-admin-auth')); } catch {}
    if (!signedIn) return line('Sign in to see your private drafts.', 'Sign in');
    line('Loading private drafts...');
    try {
      const drafts = await (await library()).menuList();
      if (token !== request || !progress.open || !menu.open) return;
      if (drafts === null) line('Sign in as an admin to see your private drafts.', 'Open admin');
      else render(drafts);
    } catch {
      if (token === request && progress.open && menu.open) line('Could not load drafts.', 'Open admin');
    }
  });
  menu.addEventListener('toggle', () => {
    if (menu.open) fitPanel();
    else { ++request; progress.open = false; results.replaceChildren(); }
  });
  document.addEventListener('pointerdown', e => {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener('focusin', e => {
    if (menu.open && !menu.contains(e.target)) menu.open = false;
  });
  document.addEventListener('keydown', e => {
    if (!menu.open || e.key !== 'Escape') return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (progress.open) { progress.open = false; progressSummary.focus(); }
    else { menu.open = false; summary.focus(); }
  }, true);
  addEventListener('pageshow', () => { menu.open = false; });
})();