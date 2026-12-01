// Vorschau: Wahl zwischen den Varianten aus site.css. Entfällt mit dem Entscheid.
(function () {
  var LOOKS = [['kobalt', 'Kobalt', 'Newsreader'], ['karmin', 'Karmin', 'Besley'], ['messing', 'Messing', 'Fraunces']], KEY = 'agentica-look';
  var asked = new URLSearchParams(location.search).get('look'), stored = null;
  try { if (asked) localStorage.setItem(KEY, asked); stored = localStorage.getItem(KEY); } catch (e) { /* Speicher gesperrt: Wahl gilt nur für diese Adresse */ }
  var look = asked || stored || LOOKS[0][0];
  if (!LOOKS.some(function (l) { return l[0] === look; })) throw new Error('looks: unknown look ' + look);
  document.documentElement.dataset.look = look;
  document.addEventListener('DOMContentLoaded', function () {
    var bar = document.createElement('div'); // kein <nav>: dessen Regeln gelten der Kopfzeile
    bar.className = 'looks'; bar.setAttribute('role', 'navigation'); bar.setAttribute('aria-label', 'Variante');
    LOOKS.forEach(function (l) {
      var a = document.createElement('a');
      a.href = '?look=' + l[0]; a.textContent = l[1];
      var font = document.createElement('span'); font.textContent = ', ' + l[2]; a.appendChild(font); // Schrift: nur auf breiten Schirmen
      if (l[0] === look) a.setAttribute('aria-current', 'true');
      bar.appendChild(a);
    });
    document.body.appendChild(bar);
  });
})();
