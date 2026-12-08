/* The header never authorizes access; Creator verifies the same server-side admin allowlist as its dashboard. */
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

  const links = [...document.querySelectorAll('.lm-header-creator')];
  if (!links.length) return;

  const storageKey = 'lm-admin-auth';
  const hasAuth = () => {
    try { return Boolean(localStorage.getItem(storageKey)); } catch { return false; }
  };
  let loading;
  const loadClient = () => loading ??= (window.supabase ? Promise.resolve() : new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = '/admin/supabase-2.118.0.js';
    script.onload = resolve;
    script.onerror = reject;
    document.head.append(script);
  })).then(() => window.supabase.createClient('https://bbrznvcfsrkdcppsphfi.supabase.co', 'sb_publishable_VcvK39pFfjGDswffVIMQEw_xuq4jHgh', {
    auth: { persistSession: true, autoRefreshToken: false, detectSessionInUrl: false, flowType: 'pkce', storageKey },
  })).catch(error => { loading = null; throw error; });
  let turn = 0;
  const show = visible => links.forEach(link => { link.hidden = !visible; });
  const check = async () => {
    const run = ++turn;
    if (!hasAuth()) { show(false); return; }
    try {
      const client = await loadClient();
      const {data, error} = await client.auth.getSession();
      if (error || !data?.session?.user || data.session.user.is_anonymous) {
        if (run === turn) show(false);
        return;
      }
      const admin = await client.rpc('am_i_admin');
      if (run === turn) show(!admin.error && admin.data === true && hasAuth());
    } catch { if (run === turn) show(false); }
  };
  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) { show(false); void check(); }
  });
  window.addEventListener('pageshow', event => { if (event.persisted) { show(false); void check(); } });
  void check();
})();