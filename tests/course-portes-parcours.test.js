// Parcours « La course aux portes » (3e, mBot + caméra) : 4 exercices libres, tous ouverts dès le départ
// (on passe de l'un à l'autre sans correction ; « J'ai terminé » marque l'exercice fait).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const E = require('../noyau/edition.js');
const S = require('../noyau/sauvegarde.js');
const { controler, preparer } = require('../noyau/parcours.js');
const { lireParcours } = require('../tools/construire-module.js');

const brut = lireParcours(fs.readFileSync(path.join(__dirname, '..', 'parcours', 'course-portes', 'parcours.js'), 'utf8'));
const paquet = preparer(brut);

test('le parcours est publiable', () => {
  assert.deepEqual(controler(brut), []);
  assert.deepEqual(E.controlerPublication(brut), []);
  assert.equal(brut.carte, 'mbot');
  assert.deepEqual(brut.niveaux, ['3']);
  assert.deepEqual(paquet.exercices.map((e) => e.numero), ['1', '2', '3', '4']);
});

test('les mêmes 4 commandes partout : l’IA n’est apprise qu’une fois', () => {
  for (const e of paquet.exercices) assert.deepEqual(e.camera.etiquettes, ['Avancer', 'Reculer', 'Gauche', 'Droite'], e.numero); // les départs ; le bonus en ajoute
  for (const e of paquet.exercices) assert.equal(e.blocsDepart, null, e.numero);
});

test('pas de correction : tous les exercices sont libres, avec « J’ai terminé »', () => {
  for (const e of paquet.exercices) {
    assert.ok(e.libre, e.numero);
    assert.deepEqual(e.scenarios, [], e.numero);
    assert.match(e.consigne, /J’ai terminé/, e.numero);
  }
});

test('tous les exercices sont ouverts dès le départ, dans l’ordre qu’on veut', () => {
  const d = S.creerSauvegarde({ eleves: ['Inès'], classe: '3B' }, { parcours: paquet });
  for (const e of paquet.exercices) assert.notEqual(S.etat(d, paquet, e.id), 'verrouille', e.numero);
  // Sans le réglage, le 2e exercice attend le 1er (le comportement des autres parcours ne change pas).
  const ferme = Object.assign({}, paquet, { exercicesOuverts: false });
  assert.equal(S.etat(d, ferme, 'cp-02'), 'verrouille');
});

test('dernier exercice : l’équipe ajoute ses propres étiquettes après les 4 commandes', () => {
  const e = paquet.exercices.find((x) => x.id === 'cp-04');
  assert.equal(e.camera.etiquettesLibres, true);
  assert.deepEqual(e.camera.etiquettes, ['Avancer', 'Reculer', 'Gauche', 'Droite']);
  for (const id of ['cp-01', 'cp-02', 'cp-03']) assert.ok(!paquet.exercices.find((x) => x.id === id).camera.etiquettesLibres, id);
  for (const b of ['repeter_n', 'mbot_deplacer_pendant', 'mbot_note', 'mbot_led']) assert.ok(e.blocsAutorises.includes(b), b);
});

test('entraînement et bonus en direct', () => {
  for (const id of ['cp-03', 'cp-04']) assert.ok(paquet.exercices.find((e) => e.id === id).modes.includes('direct'), id);
});
