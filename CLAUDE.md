# Consignes pour Claude Code — Labo Blocs

## À lire avant de travailler
1. `docs/BRIEF-CLAUDE-CODE-labo-blocs.md` — contraintes non négociables, décisions, jalons.
2. `docs/PLAN.md` — plan validé : arborescence, formats, découpage.
3. `docs/BRIEF-CLAUDE-DESIGN-labo-blocs.md` et la maquette https://claude.ai/artifact/NUiEuKMzsMxzubE188MAoH
4. `docs/CAHIER-DES-CHARGES-outil-blocs.md` (v5) quand il est présent : §4.10, §6, §10 (R1–R8).

## Règles
- Tout en **français** : interface, messages, commentaires, noms de fichiers et de fonctions (comme l'atelier).
- Le site doit marcher en **`file://`** : scripts classiques (pas de modules ES au chargement), données en
  `definirXxx({...})`, aucune ressource en ligne, Blockly copié dans le dépôt. Seule exception (décision de Thomas,
  16/10/2026) : la lecture des **réglages du collège** (`site/college.js` : classes, chemin des dossiers de classe),
  toujours avec une copie de secours locale lue en premier ; rien n'est envoyé.
- Aucun compte, aucune donnée envoyée ailleurs. Sauvegarde = un `.json` par équipe, rubrique `programmation`
  versionnée, jamais d'écrasement, anciennes sauvegardes lisibles.
- Messages : décrire ce que le programme fait, jamais « tu as faux » ; un seul écart ; écart en **ambre**, jamais en
  rouge ; erreurs USB en français avec la prochaine action. Jamais la couleur seule ; texte ≥ 13 px.
- Les blocs de la palette ne donnent jamais la réponse (broche par défaut D2). Un bloc ne dépend jamais d'un projet.
- Ne rien supposer sur le matériel : demander à Thomas.
- Tests `node:test` du moteur à chaque jalon ; recette manuelle dans `RECETTE.md`.
- S'arrêter après chaque jalon pour une recette avec Thomas.

## Priorités de Thomas (9/12/2026)
- Labo Blocs est **au centre de tous les projets de programmation** : toute modification touche plusieurs projets (Labyrinthe, Simon, Distributeur, Théâtre, mBot, Escape Lab, Robot Rush).
- Chantier prioritaire : **optimiser le côté élève**. Le plus pénible : **le manque de place**. Trop d'éléments à l'écran, et les écrans des salles sont petits (surtout à René Bernier).
- Donc : écran d'exercice épuré (zone de blocs la plus grande possible, palette réduite au strict nécessaire, consigne courte en encadré repliable, panneaux secondaires masqués par défaut). Les écrans de René Bernier sont **presque carrés** (4:3 ou 5:4) : tester en 1024×768 et 1280×1024 en plus de 1366×768. Refonte de l'écran élève : plus tard, à la demande de Thomas.
- Contexte à lire si besoin : `../_claude/prof-techno.md` (élèves qui lisent peu, programmation très simple), `../_claude/regles-code.md`, `../_claude/verification.md`.
