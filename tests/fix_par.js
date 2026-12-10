// Para niveles que el test no gana con la cola recortada: los juega con la cola completa y dice qué par poner
global.planck = require('../www/js/planck.min.js');
var RS = require('../www/js/data.js'); global.RS = RS; require('../www/js/phys.js'); require('../www/js/levels.js');
var src = require('fs').readFileSync(__dirname + '/test_win.js', 'utf8');
eval(src.slice(src.indexOf('function simulate'), src.indexOf('var sample')));
var MODE = process.argv[2];
process.argv.slice(3).forEach(function (k) {
  var w = +k.split('-')[0], n = +k.split('-')[1], L;
  if (MODE === 'normal') { var t = RS.PAR[w].split(''); t[n - 1] = '0'; RS.PAR[w] = t.join(''); L = RS.makeLevel(w, n); }
  else if (MODE === 'hard') { RS.HARD_KEEP[k] = 1; L = RS.makeHardLevel(w, n); }
  else { RS.NO_PAR = true; L = RS.makeMountainLevel(w, n); }
  var shots = [], best = null;
  for (var i = 0; i < L.arms.length; i++) {
    best = null;
    for (var c = 0; c < CANDS.length; c++) { var r = simulate(L, shots, CANDS[c]); var sc = (r.win ? 1e7 - r.used * 1e5 : 0) - r.gems * 1e5 + r.score; if (!best || sc > best.sc) best = { sc: sc, c: CANDS[c], r: r }; }
    shots.push(best.c); if (best.r.win) break;
  }
  console.log(MODE, k, best.r.win ? 'GANA con ' + best.r.used + ' de ' + L.arms.length : 'NO ni con la cola completa (' + L.arms.length + ')');
});
