// ¿Se pueden ganar los niveles? Búsqueda voraz de disparos (sin usar habilidades, peor caso).
global.planck = require('../www/js/planck.min.js');
var RS = require('../www/js/data.js'); global.RS = RS;
require('../www/js/phys.js'); require('../www/js/levels.js');

function simulate(level, shots, extra) {
  var P = new RS.Phys(level), all = shots.concat(extra ? [extra] : []);
  for (var k = 0; k < all.length; k++) {
    var s = all[k], d = { x: Math.cos(s.a), y: Math.sin(s.a) };
    P.launch(level.arms[k], { x: 0.1 + d.x * 1.62, y: 1.2 + d.y * 1.62 }, s.a, s.p);
    for (var t = 0; t < 60 * 7; t++) {
      P.step(1 / 60); P.drain();
      if (t > 90 && P.settled && P.settled()) break;
    }
    P.balls.forEach(function (u) { u.dead = true; P.dead.push(u.body); }); P.step(1 / 60); P.drain();
    if (P.racs.length ? P.racsLeft() === 0 : P.gemsLeft() === 0) return { win: true, gems: 0, score: P.score, used: k + 1 };
  }
  return { win: false, gems: P.racs.length ? P.racsLeft() : P.gemsLeft(), score: P.score, used: all.length };
}
var CANDS = []; if (process.argv[5] === 'mount' && process.env.NOPAR) RS.NO_PAR = true;
(process.argv[5] === 'mount' || process.argv[2] === 'mount' ? [0.45, 0.65, 0.85, 1.0, 1.15, 1.3, 1.42] : [0.15, 0.35, 0.55, 0.75, 0.95]).forEach(function (a) { for (var p = 0.45; p <= 1.001; p += 0.05) CANDS.push({ a: a, p: p }); });


// niveles de la campaña con piezas nuevas (v0.7): se juegan con la cola completa y se anota el par
var out = {}, t0 = Date.now(), w0 = +(process.argv[2] || 7), w1 = +(process.argv[3] || 18);
for (var w = w0; w <= w1; w++) RS.NEW7_N.forEach(function (n) {
  if (!process.env.CHECK) RS.PAR7[w + '-' + n] = 0; if (!RS.isNew7(w, n)) return;
  var L = RS.makeLevel(w, n), shots = [], best = null;
  for (var k = 0; k < L.arms.length; k++) {
    best = null;
    for (var c = 0; c < CANDS.length; c++) {
      var r = simulate(L, shots, CANDS[c]);
      var sc = (r.win ? 1e7 - r.used * 1e5 : 0) - r.gems * 1e5 + r.score;
      if (!best || sc > best.sc) best = { sc: sc, c: CANDS[c], r: r };
    }
    shots.push(best.c);
    if (best.r.win) break;
  }
  out[w + '-' + n] = best.r.win ? best.r.used : 0;
  console.log(w + '-' + n, best.r.win ? 'GANA con ' + best.r.used + '/' + L.arms.length : 'NO', ((Date.now() - t0) / 1000).toFixed(0) + 's');
});
console.log('PAR7 ' + JSON.stringify(out));
