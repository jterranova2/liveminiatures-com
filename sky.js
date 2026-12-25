/* Each thumbnail shows its place at the local time right now.
   An <img data-sun="lat,lon"> gets data-day, data-dusk and data-night pictures
   (and optional data-day-set, data-dusk-set, data-night-set srcsets). The sun's
   height at that place picks one: above 6° day, 6° to -6° dusk, below -6° night. */
(function () {
  var R = Math.PI / 180;
  function sunHeight(lat, lon, ms) {
    var d = ms / 864e5 - 10957.5;                         // days since J2000
    var g = (357.529 + 0.98560028 * d) * R;               // mean anomaly
    var q = 280.459 + 0.98564736 * d;                     // mean longitude
    var L = (q + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g)) * R;
    var e = (23.439 - 3.6e-7 * d) * R;                    // obliquity
    var ra = Math.atan2(Math.cos(e) * Math.sin(L), Math.cos(L));
    var dec = Math.asin(Math.sin(e) * Math.sin(L));
    var h = (280.46061837 + 360.98564736629 * d + lon) * R - ra;
    return Math.asin(Math.sin(lat * R) * Math.sin(dec) + Math.cos(lat * R) * Math.cos(dec) * Math.cos(h)) / R;
  }
  function paint() {
    var imgs = document.querySelectorAll('img[data-sun]');
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i], p = img.getAttribute('data-sun').split(',');
      var a = sunHeight(+p[0], +p[1], Date.now());
      var k = a > 6 ? 'day' : a > -6 ? 'dusk' : 'night';
      if (img.getAttribute('data-sky') === k) continue;
      var src = img.getAttribute('data-' + k);
      if (!src) continue;
      var set = img.getAttribute('data-' + k + '-set');
      if (set) img.srcset = set; else img.removeAttribute('srcset');
      img.src = src;
      img.setAttribute('data-sky', k);
    }
  }
  window.lmSunHeight = sunHeight;
  paint();
  setInterval(paint, 5 * 60 * 1000);
  addEventListener('pageshow', paint);
  document.addEventListener('visibilitychange', function () { if (!document.hidden) paint(); });
})();
