// Dessin du mBot dans le simulateur (interface/simulateur-vue.js) : les LED dessinées portent les noms que
// l'affichage cherche (« LED gauche », « LED droite »). Un décalage faisait planter le simulateur de tous les
// exercices mBot (décembre 2026).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const source = fs.readFileSync(path.join(__dirname, '..', 'interface', 'simulateur-vue.js'), 'utf8');

test('les LED du dessin du mBot ont les noms lus par l’affichage', () => {
  const htmlMbot = source.slice(source.indexOf('function htmlMbot'), source.indexOf('function htmlMoveMotor'));
  assert.ok(htmlMbot.length > 0, 'fonction htmlMbot trouvée');
  const dessinees = [...htmlMbot.matchAll(/led\(\d+, '([^']+)'\)/g)].map((m) => m[1]);
  assert.deepEqual(dessinees, ['LED gauche', 'LED droite']);
  assert.match(source, /afficherRobot\(.*\['LED gauche', 'LED droite'\]\);/);
});
