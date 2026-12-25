(() => {
  const slot = document.querySelector('#creator-demo-shortcut');
  if (!slot) return;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.onload = resolve;
      script.onerror = reject;
      document.head.append(script);
    });
  }

  let loading, run = 0;
  async function showShortcut() {
    const my = ++run;
    slot.hidden = true;
    slot.replaceChildren();
    if (!localStorage.getItem('lm-admin-auth')) return;
    loading ??= (async () => {
      if (!window.supabase) await loadScript('/admin/supabase-2.118.0.js');
      if (!window.LMDrafts?.menuList) await loadScript('/drafts/drafts.js?v=creator-progress-1');
    })();
    await loading;
    const drafts = await window.LMDrafts.menuList();
    if (my !== run || !localStorage.getItem('lm-admin-auth')) return; // signed out, or asked again, meanwhile
    const draft = drafts?.find(({title}) => /^northern california(?: miniature)?$/i.test(title.trim()));
    if (!draft) return;
    const link = document.createElement('a');
    link.href = '/drafts/?open=' + encodeURIComponent(draft.slug);
    link.textContent = draft.title + ' · In progress';
    link.rel = 'nofollow';
    slot.replaceChildren(link);
    slot.hidden = false;
  }

  function refresh() {
    showShortcut().catch(() => { loading = undefined; });
  }
  refresh();
  addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  addEventListener('storage', event => { if (event.key === 'lm-admin-auth') refresh(); });
})();
