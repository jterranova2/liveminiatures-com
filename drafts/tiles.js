/* Live Miniatures: greyed "Not public" tiles for the site's admin.
   Visitors download only this small file and nothing happens: it stops unless this browser holds an admin sign-in from
   liveminiatures.com/admin/. Then it loads the drafts code, which asks the private storage bucket for the admin's drafts
   and adds them under the public miniatures. The public page itself has no draft tiles and no draft names. */
(function () {
  try { if (!localStorage.getItem('lm-admin-auth')) return; } catch (e) { return; }
  function load(src) {
    return new Promise(function (ok, fail) {
      var s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = fail; document.head.appendChild(s);
    });
  }
  (window.supabase ? Promise.resolve() : load('/admin/supabase-2.118.0.js'))
    .then(function () { return window.LMDrafts ? null : load('/drafts/drafts.js?v=2'); })
    .then(function () { return window.LMDrafts.tiles(); })
    .catch(function () {});
})();
