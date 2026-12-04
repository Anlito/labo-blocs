✔ (24/11) |✔ (24/11) |✔ (24/11) |# Recette — jalons 1 à 5 (noyau, parcours du distributeur, éditeur, cartes, mode direct, professeur)

À faire par Thomas sur un poste du collège, avec **Chrome ou Edge**, en ouvrant `site/index.html` depuis le dossier
réseau (double-clic). Compter 30 à 40 minutes. Noter ✔ ou ✘ et une remarque pour chaque ligne.

La recette automatique (`npm run recette`, compte rendu dans `RECETTE-AUTO.md`) vérifie déjà dans un vrai navigateur :
ouverture en file:// sans internet, polices, parcours, écart et réussite, les 14 solutions, simulateur, code du niveau 3,
indices, mode Firefox, reprise après fermeture de l'onglet. Ici, on vérifie ce qu'elle ne peut pas faire : les vrais
dossiers du réseau, l'écran du collège, et l'avis du professeur.

## 1. Accueil et dossier de l'équipe

| # | Action | Attendu | ✔/✘ |
|---|---|---|---|
| 1.1 | Ouvrir `site/index.html` depuis le dossier réseau | Accueil « Atelier de programmation », bandeau marron du distributeur, lisible sur l'écran du collège | |
| 1.2 | « Nouvelle équipe » : deux prénoms, une classe, « Choisir mon dossier » | Le chemin `5A › COMMUN › TECHNOLOGIE › DISTRIBUTEUR DE CEREALES › Prénom_Prénom` s'affiche | |
| 1.3 | Choisir le dossier **DISTRIBUTEUR DE CEREALES** | Le sous-dossier de l'équipe est créé, « Dossier validé », puis « Commencer » | |
| 1.4 | Refaire 1.2–1.3 avec la même équipe | « Ce dossier contient déjà la sauvegarde de … » : rien n'est écrasé, « Ouvrir cette sauvegarde » | |
| 1.5 | « Ouvrir notre sauvegarde » avec un fichier d'une équipe de **l'atelier actuel** (ex. `Léa_Hugo.json`) | Le parcours montre les exercices déjà réussis dans l'atelier ; l'équipe reprend où elle en était | |

## 2. Parcours

| # | Action | Attendu | ✔/✘ |
|---|---|---|---|
| 2.1 | Regarder le parcours d'une nouvelle équipe | 14 cartes ; le 1 « En cours », les autres « Réussis le précédent pour l'ouvrir », 13B « Défi facultatif » | |
| 2.2 | Cliquer sur un exercice verrouillé | Message « Cet exercice s'ouvrira quand tu auras réussi le précédent. » | |
| 2.3 | « Continuer : exercice 1 » | L'exercice 1 s'ouvre | |

## 3. Exercice (faire l'exercice 1, puis le 5 et le 13A en mode enseignant : `index.html?enseignant=1`)

| # | Action | Attendu | ✔/✘ |
|---|---|---|---|
| 3.1 | Lire la consigne (bandeau en haut), ouvrir « À savoir », cliquer sur un mot souligné, ouvrir « Lexique » | Fiche, définition (sous le mot) et lexique comme dans l'atelier ; « Besoin d'aide ? » et les composants restent visibles à gauche, même au 8 et au 13A | |
| 3.2 | Construire le programme, « Lancer », maintenir le clic sur un bouton du simulateur, puis lâcher | Le bouton est un poussoir : appuyé tant qu'on le tient. Les LED, le servo et le bloc en cours (contour jaune) suivent | |
| 3.3 | « Pas » plusieurs fois | Un bloc à la fois, surligné | |
| 3.4 | « Vérifier mon programme » avec un programme incomplet | Une phrase en **ambre**, qui décrit ce que fait le programme, sans la réponse ; « Voir le test » rejoue le test | |
| 3.5 | Vérifier le bon programme | Message vert « Ton programme fait ce qu'on attend. L'exercice 2 est ouvert. » | |
| 3.6 | « Besoin d'aide ? » : ouvrir les 3 indices | Ils s'ouvrent un par un, le compteur passe à « 3 sur 3 utilisés », la silhouette a des cases « ? » | |
| 3.7 | Niveau « 3 · Code » puis cliquer sur un bloc | Le code Arduino s'affiche en bas, les lignes du bloc sont surlignées | |
| 3.8 | Exercice 13A (7 composants + distributeur) sur l'écran du collège | Tout est visible et lisible sans faire défiler le simulateur | |
| 3.9 | Cliquer sur les languettes bleues à mi-hauteur, entre les colonnes (‹ et ›), puis sur les bandes verticales ; « Masquer le texte » puis « Afficher le texte » dans la consigne | La zone de programmation s'agrandit, les colonnes se rouvrent ; le choix est gardé après rechargement | |
| 3.10 | Lire la consigne des exercices 5 et 7 | Les mots **si**, **alors**, **sinon** sont surlignés comme les blocs ; chaque « si » commence une ligne, « alors » et « sinon » sont en retrait dessous | |
| 3.11 | « Plein écran » en haut à droite, puis « Quitter le plein écran » (ou la touche Échap) | La page occupe tout l'écran (plus de barre d'onglets ni d'adresse), puis revient à la fenêtre normale | |

## 4. Enregistrement

| # | Action | Attendu | ✔/✘ |
|---|---|---|---|
| 4.1 | Après une vérification | « Enregistré à hh:mm » dans le bandeau ; le fichier `Prénom_Prénom.json` est à jour dans le dossier | |
| 4.2 | Fermer l'onglet, rouvrir `index.html` | « Reprendre le travail de … » ; « Reprendre » retrouve tout | |
| 4.3 | Deux équipes sur deux postes | Chacune n'ouvre que son propre fichier | |
| 4.4 | Firefox | Message « Tu utilises Firefox… » ; « Enregistrer » télécharge le fichier | |

## 5. Avis du professeur

- Textes (consignes, messages, indices) : à reprendre ?
- Écran d'exercice en trois colonnes (consigne · programme · tester) : lisible à 1366 × 768 ?
- Vidéoprojecteur : `index.html?enseignant=1&projecteur=1` (tout plus grand) : suffisant pour montrer un exemple ?

## 6. Jalon 1 bis — l'atelier du distributeur avec le moteur de Labo Blocs

Dépôt `atelier-cereales`, branche `claude/nice-volta-xpl2bp` (pas encore publiée : le site en ligne ne change pas tant
qu'elle n'est pas fusionnée dans `main`). Copier le dossier `site/` de cette branche dans un dossier de test du réseau.

> **Travailler sur des copies des fichiers d'équipes.** Un fichier réenregistré par cette version (format 2) ne s'ouvre
> plus dans l'atelier actuel, qui répond « Cette sauvegarde vient d'une version plus récente ». Rien n'est perdu, mais
> les élèves ne doivent passer à la nouvelle version qu'une fois la recette faite.
La recette automatique de l'atelier (`npm run recette`, 21 vérifications) fait déjà le parcours complet avec une équipe
test : ici, les vrais fichiers des élèves, l'écran du collège, la carte Arduino et l'avis du professeur.

| # | Action | Attendu | ✔/✘ |
|---|---|---|---|
| 6.1 | Ouvrir `index.html` de la copie, « Ouvrir notre sauvegarde » avec le fichier d'une équipe de cette année | Carnet retrouvé ; onglet Programmation : mêmes exercices réussis qu'avant, mêmes tentatives | |
| 6.2 | « Continuer » | L'écran d'exercice est celui de Labo Blocs (consigne en bandeau, languettes, Plein écran) ; les blocs de l'équipe sont là ; « Carnet » ramène au carnet | |
| 6.3 | Vérifier un exercice, puis « Carnet » | Le fichier de l'équipe est réenregistré (« Enregistré à hh:mm ») ; il se rouvre normalement | |
| 6.4 | Réussir le 13A (mode enseignant : « Solution »), puis « Envoyer dans la carte Arduino » dans le message de réussite, carte Uno branchée | Le programme arrive dans la carte, la maquette fonctionne comme avant | |
| 6.5 | `prof.html` : ouvrir le dossier d'une classe (fichiers anciens et réenregistrés mélangés) | Même tableau et mêmes notes qu'avec l'atelier actuel ; Historique › « Voir les blocs » et « Lancer ce programme » marchent | |
| 6.6 | `prof.html` › « Exercices » › « Choisir un fichier… » : `labo-blocs/tests/fixtures/distributeur-1.0.1-essai.labo-parcours.json` | Version 1.0.1 : exercice 1 modifié (consigne avant / après), exercice 3 « texte retouché » ; message sur le travail des élèves | |
| 6.7 | « Valider la mise à jour », choisir le dossier de la copie du site (celui qui contient `index.html`) | « Mise à jour installée : version 1.0.1 » ; `parcours/distributeur-precedent.js` apparaît dans le dossier | |
| 6.8 | Côté élève (équipe qui avait réussi l'exercice 1) : recharger l'atelier (F5), reprendre | Message « Ton professeur a modifié l'exercice 1… » ; dans le carnet, exercice 1 « ↻ modifié, à revérifier » ; ses blocs sont gardés, l'exercice 2 reste ouvert ; nouvelle consigne affichée | |
| 6.9 | `prof.html` › « Exercices » › « Revenir à la version précédente » | Retour à la version 1.0.0 ; l'élève retrouve l'ancienne consigne après F5 | |
| 6.10 | « Chercher en ligne » | Sans le site de Labo Blocs publié (à activer : Settings › Pages du dépôt labo-blocs) : message « La version en ligne est introuvable… » ; ensuite : la dernière version publiée | |
| 6.11 | Firefox : « Valider la mise à jour » | Le fichier `distributeur.js` est téléchargé, avec l'explication pour le copier dans `parcours/` | |

## 7. Jalon 2 — l'éditeur de parcours (créer un exercice sans toucher au code)

Ouvrir `site/editeur.html` (double-clic, Chrome ou Edge) dans le dossier de Labo Blocs. La recette automatique
(`npm run recette`, 15 critères) crée déjà un exercice complet, le publie et le fait réussir par un élève : ici, la main
du professeur, la souris et l'avis sur les mots.

| # | Action | Attendu | ✔/✘ |
|---|---|---|---|
| 7.1 | Ouvrir `site/editeur.html` | « Distributeur de céréales · version 1.0.0 · 14 exercices », « Ouvrir un fichier… », « Nouveau parcours » | |
| 7.2 | Ouvrir le distributeur, cliquer sur plusieurs exercices | Formulaire (titre, consigne, niveau, fiche), composants, blocs cochés, indices ; solution en blocs ; scénarios en phrases (« Vérifier que la LED D9 est allumée ») ; aperçu du simulateur | |
| 7.3 | Exercice 7 : « Tester mes scénarios sur ma solution », puis maintenir un bouton de l'aperçu | Chaque scénario en vert ; l'aperçu fait tourner la solution du moment (sans rien lancer) : la LED s'allume tant qu'on tient le bouton | |
| 7.4 | Exercice 7 : changer la broche du bouton PetiteDose (D3 → D7) | « 1 bloc de la solution et 4 étapes des scénarios mis à jour » ; « Remplacer aussi dans la consigne » corrige la consigne ; le test reste vert | |
| 7.5 | Cliquer sur 13B puis « Ajouter » : créer un exercice complet à la souris (titre, consigne, une LED, blocs cochés, solution construite avec les blocs, scénario « Vérifier / Attendre / Vérifier », deux indices) | « Tester mes scénarios » : vert. Sans vérification : message « Ce scénario ne vérifie rien » | |
| 7.6 | Glisser un exercice plus haut, « Dupliquer », « Supprimer » | Les numéros suivent l'ordre (13A / 13B restent ensemble) ; l'identifiant (ex. `dist-14`) ne change pas | |
| 7.7 | Sur un exercice : « Niveau de blocs : 3 · Code Arduino » + « Niveau imposé » | Côté élève (après publication) : le niveau 3 s'ouvre, les autres sont barrés, « Niveau imposé » | |
| 7.8 | Fermer l'onglet, rouvrir `editeur.html` | « Reprendre le brouillon : Distributeur de céréales » : tout est là | |
| 7.9 | « Publier la version 1.1.0 », choisir le dossier de Labo Blocs (celui qui contient `site` et `parcours`) | « Version 1.1.0 publiée » ; `parcours/distributeur/parcours.js` réécrit ; `distributeur-1.1.0.labo-parcours.json` téléchargé. Un exercice dont la solution ne passe pas ses scénarios bloque la publication, avec la phrase de l'écart | |
| 7.10 | Ouvrir `site/index.html?enseignant=1` | Le nouvel exercice est dans le parcours, sa consigne et sa palette sont celles de l'éditeur ; « Solution » puis « Vérifier » : réussi | |
| 7.11 | Atelier du distributeur (copie de test) : `prof.html` › « Exercices » › « Choisir un fichier… » avec le `.labo-parcours.json` | L'exercice ajouté apparaît dans les différences ; après validation et F5, les élèves l'ont | |
| 7.12 | Avis | Les mots des étapes, des blocs et des messages vous conviennent ? Manque-t-il une sorte d'étape ou de composant ? | |


## 8. Jalon 3 — les cartes : Arduino Uno, mBot, micro:bit V2

Matériel : une Arduino Uno (de préférence une qui a servi avec l'IDE Arduino ou l'ancien atelier), un mBot, une micro:bit
V2, leurs câbles USB ; **Chrome ou Edge**. La recette automatique (`npm run recette`, 20 critères) fait déjà tout le chemin
avec une carte virtuelle : ici, les vraies cartes. Succès du jalon : **les trois cartes reçoivent un programme et se vident**.

Pages : `site/index.html?enseignant=1` (distributeur, Uno), `site/index.html?parcours=decouverte-mbot&enseignant=1`,
`site/index.html?parcours=decouverte-microbit&enseignant=1`. Dans l'exercice : « Solution » pour avoir un programme
juste, puis à droite **« Tester » › « Dans la carte »**.

| # | Action | Attendu | ✔/✘ |
|---|---|---|---|
| 8.1 | Simulateur micro:bit (découverte micro:bit, ex. 1 à 3) : « Lancer », maintenir A, régler la température | Écran 5 × 5 (cœur, texte qui défile), LED P0, capteurs réglables à la main ; « Vérifier » : réussi avec la solution | |
| 8.2 | Simulateur mBot (découverte mBot, ex. 1 à 3) | Tableau : roues (▲ ▼), « Moteur gauche : 50 % en avant », LED avec leur couleur écrite ; curseur « Distance » : le robot s'arrête sous 20 cm | |
| 8.3 | **Uno** : « Connecter la carte », choisir la carte dans la fenêtre | Carte jamais utilisée avec Labo Blocs : « Installer le programme de la carte » ; sinon « Carte connectée · Arduino Uno · prête » | |
| 8.4 | « Installer le programme de la carte » | Barre « Installation : … % » (≈ 10 s), puis « Carte connectée » | |
| 8.5 | Exercice 2 (LED D9, câblée) : « Envoyer mon programme » | « Envoi : … % » puis « Programme envoyé » ; la LED clignote. Débrancher puis rebrancher le câble : le programme repart seul | |
| 8.6 | « Vider la carte » | « Carte vidée » ; la LED ne clignote plus, même après avoir rebranché | |
| 8.7 | Ouvrir l'IDE Arduino (moniteur série ouvert sur la carte), puis « Connecter la carte » dans Labo Blocs | « Carte déjà utilisée » (encadré rouge, pictogramme), « Ferme-le, puis réessaie » ; après fermeture de l'IDE : « Réessayer » marche | |
| 8.8 | **mBot** (découverte mBot, robot sur le dos ou sur cales) : connecter | « Installer le programme de la carte » (la carte a le programme de mBlock), puis « Carte connectée · mBot (carte mCore) » | |
| 8.9 | Ex. 1 : envoyer, poser le robot par terre, l'allumer | Il avance 2 s puis s'arrête. **Les deux roues vont-elles vers l'avant ?** | |
| 8.10 | Ex. 2 : envoyer ; appuyer sur le bouton de la carte | Le robot avance et ses deux LED sont vertes tant qu'on appuie. **Quelle LED est à gauche ?** (essayer aussi le bloc « LED gauche en rouge ») | |
| 8.11 | Ex. 3 : envoyer ; avancer la main devant les ultrasons (port 3) | Le robot s'arrête sous 20 cm. Faire aussi un essai « tourner à gauche » : **tourne-t-il bien à gauche ?** | |
| 8.12 | mBot : « Vider la carte » | « Carte vidée » : le robot ne bouge plus, même après extinction et rallumage | |
| 8.13 | **micro:bit V2** : connecter | « Installer le programme de la carte » ; « Enregistrer le fichier » télécharge `labo-blocs-microbit-0.2.hex` | |
| 8.14 | Glisser le fichier sur le lecteur MICROBIT, attendre la fin, « Connecter la carte » | « Carte connectée · micro:bit V2 · prête » | |
| 8.15 | Ex. 2 (LED sur P0) : envoyer | « Bonjour » défile, puis la LED P0 clignote ; ex. 3 : le bouton B affiche la température | |
| 8.16 | micro:bit : « Vider la carte » | « Carte vidée » : plus rien ne s'affiche | |
| 8.17 | Brancher la micro:bit mais ouvrir un exercice du distributeur (Uno) et connecter | « Ce n'est pas la bonne carte · Carte branchée : micro:bit V2 », « Branche la bonne carte » | |
| 8.18 | Atelier du distributeur (ZIP) : exercice 13A réussi → « Envoyer dans la carte Arduino » ; carnet › Programmation › « Envoyer mon programme dans la carte Arduino », puis « Vider la carte » | Le mode « Dans la carte » s'ouvre sur l'exercice 13 ; la maquette fonctionne avec le programme de l'équipe ; « Vider la carte » efface ; `prof.html` › équipe › Bilan : « Programme envoyé dans la carte : n fois » | |
| 8.19 | Éditeur (`site/editeur.html`) : « Nouveau parcours » › Réglages › Carte « micro:bit V2 » + « Dans la carte » | Composants P0–P2, catégories lilas Écran / Boutons / Capteurs / Musique ; étape « Régler un capteur de la carte » dans les scénarios | |
| 8.20 | Avis | Les mots des blocs mBot et micro:bit, les messages de la carte, le tableau du mBot vous conviennent ? | |

## 9. Jalon 4 — « En direct » : le programme tourne dans l'ordinateur, la carte obéit

Matériel : la maquette du distributeur (Uno câblée), le mBot, la micro:bit V2 ; Chrome ou Edge. Les points « (V2) » (clé 2.4G du mBot) sont reportés à la V2.
Les cartes ont déjà leur programme de base (jalon 3). La recette automatique (`npm run recette`, 23 critères) fait le
chemin avec une carte et une clé virtuelles ; ici, le vrai matériel. Réussite du jalon : **un même exercice tourne en
simulateur, en direct, puis dans la carte**.

Dans un exercice : « Solution », puis à droite **« Tester » › « En direct »**, « Connecter la carte », « Lancer ».

| # | Action | Attendu | ✔/✘ |
|---|---|---|---|
| 9.1 | Distributeur, exercice 7 (`site/index.html?enseignant=1&exercice=dist-07`) : « Vérifier » dans le simulateur | Réussi | |
| 9.2 | « En direct » › « Connecter la carte » › « Lancer » | Bandeau « Garde le câble branché… s'arrête si tu fermes l'onglet » ; « Lancer » est actif | |
| 9.3 | Appuyer sur le **vrai** bouton PetiteDose (D3), puis GrandeDose (D4) | Les vraies LED D9 / D10 changent tout de suite, et l'écran montre la même chose. Le bouton à l'écran ne fait rien (« appuie sur le vrai bouton ») | |
| 9.4 | Exercice 13A en direct | La trappe (servo) et les LED obéissent aux vrais boutons, avec les bonnes durées | |
| 9.5 | « Arrêter » (ou modifier un bloc) | Tout s'éteint sur la maquette | |
| 9.6 | En direct, fermer l'onglet | La maquette s'éteint (au plus tard 3 s après) | |
| 9.7 | Même exercice : « Dans la carte » › « Envoyer mon programme », débrancher | Le programme tourne seul sur la maquette | |
| 9.8 | Atelier (ZIP) : carnet › Programmation › « Essayer en direct sur la maquette » | L'exercice 13 s'ouvre en mode « En direct » | |
| 9.9a | **Clé 2.4G, d'abord la page d'essai** : Réglages › « Essayer la clé 2.4G » (robot allumé, programme de base installé au câble, lumières de la clé et du module fixes) › « Essayer la clé » | Message vert « La clé et le robot se parlent : PONG v2 0.3 mcore… ». **Sinon : « Copier le compte rendu » et l'envoyer** | |
| 9.9 (V2) | **mBot, clé 2.4G** : brancher la clé, allumer le robot (programme de base déjà installé au câble), découverte mBot ex. 3 › « En direct » › **« Connecter par la clé 2.4G »** | Une fenêtre liste la clé (« Makeblock », « HID »…) ; après « Connexion » : « Carte connectée · mBot (carte mCore) (clé 2.4G) ». **Sinon : noter ce qui s'affiche et le nom de la clé dans la fenêtre** | |
| 9.10 | « Lancer », robot par terre ; mettre la main devant les ultrasons | Le robot avance, s'arrête sous 20 cm ; le curseur « Distance » montre la vraie mesure (verrouillé) | |
| 9.11 (V2) | mBot par la clé : « Dans la carte » › « Envoyer mon programme », puis « Vider la carte » | Envoyé sans fil : le robot garde le programme ; vidé : il ne bouge plus | |
| 9.12 (V2) | mBot neuf (programme de mBlock) par la clé | « Il s'installe avec le câble USB (une seule fois) » | |
| 9.13 | micro:bit en direct (découverte micro:bit ex. 1 et 3) | Bouton A de la vraie carte → cœur et LED P0 ; ex. 3 : le curseur température montre la vraie température | |
| 9.14 | Éditeur : Réglages › « En direct » ; un exercice › « Modes pour tester » : « Simulateur seulement » | Chez l'élève, cet exercice n'a plus le choix du mode ; les autres gardent ceux du parcours | |
| 9.15 | Avis | Les messages du direct, le bandeau, le choix câble / clé vous conviennent ? | |

Limite connue : en direct, une note de la micro:bit dure au moins 1 s (la suivante la remplace à son heure). Dans la
carte et dans le simulateur, la durée est exacte.

## 10. Jalon 5 — le professeur : suivi de classe, niveaux par compétence, Carnet de classe

Pas de matériel. Une **classe test de 8 équipes fictives** est dans le paquet (`classe-test/5A`, refaite par
`npm run classe-test`). La recette automatique (`npm run recette`, 24 critères) la suit et l'exporte déjà. Réussite du
jalon : **une classe test de 8 équipes est suivie et exportée**.

| # | Action | Attendu | ✔/✘ |
|---|---|---|---|
| 10.1 | Ouvrir `site/prof.html` (Chrome ou Edge) › « Ouvrir le dossier de la classe » › le dossier `classe-test/5A` | « Classe 5A », 8 équipes, 2 bloquées depuis plus de 10 min, 2 envois dans la carte ; une ligne par équipe : exercices (✓ ▶), indices, dernier envoi, activité, niveaux C6 / C9, note /20, état | |
| 10.2 | Cliquer sur « Lucas · Ethan » | Fiche : compétences avec niveau calculé, note, commentaire ; exercices (état, vérifications, indices, temps, envois) | |
| 10.3 | « Voir » sur un exercice | L'écran d'exercice de Labo Blocs s'ouvre avec le programme de l'équipe ; « Lancer » le rejoue dans le simulateur ; « Fermer » | |
| 10.4 | Forcer C9 à « 3 · Atteint », écrire un commentaire, revenir à la classe, recharger la page, « Reprendre » | La note a changé ; le niveau forcé (3*) et le commentaire sont toujours là (fichier `labo-blocs-professeur.json` dans le dossier de la classe). Les fichiers des élèves ne sont pas modifiés | |
| 10.5 | « Exercices attendus : jusqu'à l'exercice 5 » | Les niveaux et les notes ne comptent plus que les 5 premiers exercices | |
| 10.6 | « Exporter (.csv) » | Ouvert dans Excel : une ligne par équipe, colonnes C6 / C9 (« 3 - Atteint »…), note, commentaire | |
| 10.7 | « Exporter pour le Carnet de classe » | Fichier `…labo-resultats.json` dans les Téléchargements | |
| 10.8 | **Carnet de classe** (version de la branche, voir ci-dessous) : une classe avec un projet et des élèves aux mêmes prénoms › Notes › « Importer des résultats Labo Blocs » › ce fichier | Panneau : compétences → critères (retrouvés si même libellé du programme), équipes → élèves (« ⚠ à choisir » pour deux élèves du même prénom ou un prénom introuvable) et groupe (existant ou nouveau) | |
| 10.9 | Corriger un élève à la main, « Importer » | Niveaux posés sur les groupes, commentaire ajouté ; « Annuler » dans le message remet tout comme avant ; ajustements et export Pronote comme d'habitude | |
| 10.10 | Atelier (ZIP) : `prof.html` › classe › bouton « Carnet de classe » ; une équipe › Bilan | Même fichier de résultats ; « Compétences (Labo Blocs) » dans le bilan | |
| 10.11 | Éditeur de parcours : un exercice › « Compétence évaluée » | C5, C6, C8, C9 (libellés du programme) ; le choix change les colonnes du suivi de classe | |
| 10.12 | Avis | Seuils (moins de 25 % : Non atteint ; moins de 60 % : Partiellement ; sinon Atteint ; Dépassé avec un défi réussi), compétences de chaque exercice du distributeur, colonnes du tableau | |

## 11. Kit nouveau projet — un futur projet relié à Labo Blocs

Préparation (Claude Code ou depuis le dépôt) : `npm run nouveau-projet -- ../essai-projet --titre "Barrière de parking"
--parcours decouverte-mbot --classes 4A,4B` (ou dossier `projet-exemple` du ZIP).

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 11.1 | Ouvrir `site/programmation.html` en double-cliquant (Chrome) | Titre « Barrière de parking », couleur du projet, classes 4A et 4B, dossier « 4A › COMMUN › TECHNOLOGIE › BARRIERE DE PARKING › … » | |
| 11.2 | Créer une équipe, choisir son dossier, faire l'exercice 1 | Le fichier de l'équipe est enregistré dans son dossier, l'exercice est réussi | |
| 11.3 | Ouvrir `site/programmation-prof.html`, puis le dossier de la classe | L'équipe apparaît avec sa progression ; l'exemple de dossier est celui du projet | |
| 11.4 | Lire `LISEZ-MOI-LABO-BLOCS.md` et `docs/BRIEF-LABO-BLOCS.md` | Clairs : ce qui est fourni, comment mettre à jour, quoi donner à Claude Code | |

## 12. Accueil du professeur et code professeur

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 12.1 | Ouvrir https://anlito.github.io/labo-blocs/ | Page « Espace professeur » qui demande le code | |
| 12.2 | Taper un mauvais code | Message en ambre « Ce n’est pas le code professeur… », la page reste cachée | |
| 12.3 | Taper le bon code | Accueil : « Créer ou modifier un parcours », « Suivre une classe », les parcours à essayer | |
| 12.4 | Ouvrir l'éditeur, revenir par « Accueil », essayer un parcours | Pas de nouveau code demandé ; le parcours s'ouvre en mode enseignant | |
| 12.5 | « Verrouiller » | Le code est redemandé | |
| 12.6 | Dans les projets (atelier céréales), la page des élèves | Aucun code demandé | |

## 13. Un nouveau parcours pour les élèves, avec ses classes

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 13.1 | Éditeur › un parcours › « Réglages » : classes « 4A, 4B », dossier « {classe} › COMMUN › TECHNOLOGIE › ROBOT » | Valider : « {equipe} a été ajouté à la fin du dossier » | |
| 13.2 | « Publier » | Un fichier `<id>-<version>.labo-parcours.json` téléchargé, et la marche à suivre pour GitHub | |
| 13.3 | GitHub › dépôt labo-blocs › dossier `parcours` › « Add file › Upload files » › déposer le fichier › « Commit changes » | 2 ou 3 minutes plus tard, le parcours est dans l'accueil | |
| 13.4 | Accueil › « Copier le lien élèves », ouvrir ce lien | Classes 4A et 4B proposées ; dossier « 4A › COMMUN › TECHNOLOGIE › ROBOT › Prénom_Prénom » | |
| 13.5 | Ouvrir la page des élèves sans parcours (distributeur) | Les classes de `site/projet.js` (5A à 5F) | |

## 14. Exercice libre

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 14.1 | Éditeur › un exercice › cocher « Exercice libre » | Composants, scénarios et compétence disparaissent ; « Exemple (facultatif) » à la place de la solution | |
| 14.2 | Publier, ouvrir l'exercice comme un élève (sur une carte Arduino Uno) | « J'ai terminé » à la place de « Vérifier » ; « Pose un bloc… » dans les composants | |
| 14.3 | Poser « contrôler la LED … D5 » puis « état sur la broche D2 » | LED D5 et bouton D2 apparaissent dans la liste et dans le simulateur ; « Lancer » allume la LED | |
| 14.4 | Mettre une LED et un bouton sur la même broche | Message en ambre : la broche sert à deux composants | |
| 14.5 | « J'ai terminé » | Message « Ton programme est enregistré… », l'exercice suivant s'ouvre ; dans le suivi de classe, pas de niveau pour cet exercice | |

## 15. Mise en ligne directe d'un parcours

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 15.1 | Créer la clé sur GitHub (accueil › « Créer la clé sur GitHub », 5 étapes) | Une clé qui commence par `github_pat_` | |
| 15.2 | Accueil › coller la clé › « Enregistrer la clé » | « Clé enregistrée : GitHub reconnaît le dépôt labo-blocs » | |
| 15.3 | Éditeur › un parcours › « Publier » | La fenêtre annonce « mise en ligne » ; après « Publier » : « Version … mise en ligne » | |
| 15.4 | 2 à 3 minutes plus tard, accueil (Ctrl + F5 si besoin) | Le parcours et sa nouvelle version sont proposés | |
| 15.5 | Sur un autre ordinateur (sans clé), « Publier » | Le fichier est téléchargé, comme avant | |

## 16. Dossier de l'équipe créé par Labo Blocs

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 16.1 | Page des élèves › un parcours › nouvelle équipe › « Choisir mon dossier » | Chemin jusqu'au dossier du projet, celui-ci surligné ; « Labo Blocs crée lui-même dedans le dossier de ton équipe » | |
| 16.2 | Choisir directement un dossier `Prénom_Prénom` | Message : choisis le dossier qui le contient | |
| 16.3 | Choisir le dossier du projet | Le dossier de l'équipe et son fichier sont créés ; « Dossier validé » | |

## 17. Exercice libre : deux composants sur la même broche

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 17.1 | Exercice libre : un buzzer et un servomoteur sur D5 | Les deux apparaissent dans le simulateur, marqués « broche partagée » ; message en ambre | |
| 17.2 | Même chose dans l'aperçu de l'éditeur (exemple) | Message sous l'aperçu | |

## 18. Variables

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 18.1 | Éditeur › exercice › « Variables données aux élèves » : `score` | Les blocs de variables proposent `score` | |
| 18.2 | Cocher « Les élèves créent leurs propres variables », vider les variables données | Palette : seulement « Créer une variable » (et le nombre) | |
| 18.3 | Élève : « Créer une variable », taper `delay` puis `ma vitesse` | `delay` refusé (mot du langage), `ma_vitesse` créée et proposée dans les menus | |

## 19. Réglages du collège (liste de classes commune)

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 19.1 | Accueil de Labo Blocs › « Réglages » (bandeau ou pied de page) › « Réglages du collège » | Les classes actuelles (5A à 5F) et le chemin `Bureau › Classe › {classe} › COMMUN › TECHNOLOGIE` | |
| 19.2 | Ajouter les classes des autres niveaux (ex. 4A… 3F), « Publier les réglages » | « Réglages publiés (n classes) » | |
| 19.3 | 2 à 3 minutes plus tard, page des élèves › Distributeur | Seulement les classes de 5e ; chemin `Bureau › Classe › 5A › COMMUN › TECHNOLOGIE › DISTRIBUTEUR DE CEREALES` | |
| 19.4 | Page des élèves › un autre parcours | Toutes les classes du collège | |
| 19.5 | Classe d'un groupe (ex. 3D1) dans un projet de 3e | Chemin `Bureau › Classe › 3D › COMMUN › TECHNOLOGIE › 3D1 › …` | |

## 20. Accueil du professeur et page Réglages (refonte graphique)

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 20.1 | Ouvrir l'accueil (code professeur) | Bandeau clair « Labo Blocs · Mode professeur », lien « Réglages », « Verrouiller » ; deux cartes (éditeur bleu, suivi vert) avec « Ouvrir l'éditeur → » / « Ouvrir le suivi → » ; liste des parcours (« Essayer », « Copier le lien élèves ») et « Page des élèves » | |
| 20.2 | « Réglages » | Page Réglages : « Réglages du collège » et « Mise en ligne des parcours », « ← Accueil » | |
| 20.3 | Téléphone (ou fenêtre étroite) | Une colonne, aucun défilement horizontal, boutons en pleine largeur | |
| 20.4 | Ouvrir `reglages.html` sans code | Le code professeur est demandé | |

## 21. Jalon 6 — Caméra et IA

À faire sur un poste du collège avec une webcam (Chrome ou Edge), page des élèves › « Découverte de la caméra (IA) ».

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 21.1 | Exercice 1 | Panneau « Caméra et IA » sous le simulateur : Rien, Pouce levé, Main ouverte ; pas de mode « Dans la carte » | |
| 21.2 | « Allumer la caméra » | Le navigateur demande la caméra (accepter) ; l'image s'affiche en quelques secondes (la première fois, l'IA se charge) | |
| 21.3 | « Prendre 10 photos » pour chaque étiquette (pouce levé, main ouverte, rien devant) | 10 photos chacune ; « L'IA reconnaît : … » suit le geste montré | |
| 21.4 | Programme : « quand la caméra reconnaît Pouce levé → allumer D3 », « … ne reconnaît plus … → éteindre D3 », Lancer | La LED du simulateur suit le pouce levé | |
| 21.5 | Même chose « En direct » avec une Uno (LED sur D3) | La vraie LED suit le pouce levé | |
| 21.6 | « Vérifier mon programme » | Réussite ; un programme qui n'éteint pas : « Quand la caméra ne reconnaît rien, la LED D3 devrait être éteinte… » (ambre) | |
| 21.7 | Fermer, rouvrir la sauvegarde de l'équipe | Les photos sont toujours là (nombre et vignettes) | |
| 21.8 | Sans webcam : boutons « Sans caméra, faire comme si elle voyait » | Le programme réagit comme avec la caméra | |
| 21.9 | Éditeur de parcours : un exercice › « Caméra et IA » › étiquettes « Loup, Roi » | Catégorie « Caméra » dans les blocs ; scénario « Régler : la caméra reconnaît « Loup » » | |
| 21.10 | Cliquer deux fois « + 10 photos » sur une étiquette | 20 photos : les photos s'ajoutent, rien n'est effacé ; « Effacer les photos » repart de zéro | |
| 21.11 | Caméra allumée, bouger devant | « Ce que pense l'IA, en direct » : une barre par étiquette avec le trait du seuil (80 %), « … : n images sur 5 de suite », et la photo apprise qui ressemble le plus (avec le %) | |
| 21.12 | Exercice 3 « À toi d'inventer » : créer « Loup », puis « loup » | « Loup » ajoutée (et dans le menu des blocs) ; « loup » : « L’étiquette « loup » existe déjà. » (ambre) | |
| 21.13 | Renommer « Loup » en « Renard », fermer et rouvrir la sauvegarde | Le bloc affiche « Renard » ; étiquettes et photos retrouvées | |
| 21.14 | Éditeur de parcours : cocher « Les élèves créent leurs propres étiquettes » | L'exercice propose « Nouvelle étiquette » aux élèves | |
| 21.15 | Caméra allumée, descendre jusqu'à la dernière étiquette et prendre des photos | L'image de la caméra reste en haut de la colonne : on voit ce qu'on photographie | |

## 22. Afficheur LED Matrix 8×16 du mBot (port 4)

Avec un mBot et l'afficheur LED Matrix 8×16 de Makeblock, branché sur le **port 4** (ultrasons sur le port 3, suiveur
de ligne sur le port 2). Page des élèves › « Découverte du mBot » › exercice 4 « L'afficheur ».

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 22.1 | Palette | Catégorie « Afficheur » : afficher le dessin, le texte, le nombre, l'heure | |
| 22.2 | Cliquer sur le petit dessin du bloc « afficher le dessin » | Une grille de 16 × 8 points s'ouvre ; un clic allume ou éteint un point, on peut aussi glisser ; « Tout effacer » | |
| 22.3 | Lancer dans le simulateur | L'afficheur, sous le robot, montre le dessin, puis le nombre, l'heure ou le texte | |
| 22.4 | Connecter le robot (câble) | « Carte pas à jour » : installer le programme de la carte (il passe en 0.3) | |
| 22.5 | **Sens de l'afficheur** : un dessin avec seulement le point en haut à gauche, « En direct » | Sur le vrai afficheur, le point est **en haut à gauche** quand on regarde le robot de face. Sinon, noter ce qu'on voit (en bas ? à droite ?) : c'est un réglage à changer dans le programme de la carte | |
| 22.6 | « afficher le nombre 3.14 », « afficher l'heure 9 : 5 » | « 3.14 » ; « 09:05 » | |
| 22.7 | « afficher le texte Bonjour à tous » | Le texte entre par la droite, défile une fois, puis l'afficheur s'éteint ; « Hi » (2 lettres) reste immobile | |
| 22.8 | Le même programme « Dans la carte », robot débranché | Même chose qu'en direct | |
| 22.9 | « Vider la carte » | L'afficheur s'éteint | |

## 23. Clavier de l'ordinateur (toutes les cartes)

Blocs « quand la touche … est appuyée / relâchée » et « la touche … est appuyée » (catégorie « Clavier ») : flèches,
espace, lettres, chiffres. Comme la caméra, le clavier est dans l'ordinateur : simulateur et « En direct » seulement.

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 23.1 | « Découverte du mBot » › exercice 5 « Télécommande au clavier » | Catégorie « Clavier » ; modes Simulateur et En direct (pas « Dans la carte ») | |
| 23.2 | Simulateur : « Lancer », tenir la flèche haut, puis la flèche bas, puis rien | Le robot avance, recule, s'arrête ; sous le simulateur : « touche appuyée : flèche haut » ; la page ne défile pas | |
| 23.3 | « Vérifier mon programme » avec un programme juste, puis avec la flèche bas qui avance | Réussite ; sinon : une phrase qui commence par « Quand la touche flèche bas est appuyée, … » (ambre) | |
| 23.4 | **En direct par la clé 2.4G**, robot par terre : flèches haut et bas | Le vrai robot avance et recule tant que la touche est tenue, s'arrête quand on la lâche | |
| 23.5 | Même chose avec une Uno (LED D9 : « quand la touche espace est appuyée → allumer ») et une micro:bit | La vraie LED s'allume à l'appui sur espace | |
| 23.6 | Un exercice libre avec les blocs du clavier, mode « Dans la carte » › « Envoyer mon programme » | Message : « Ton programme utilise le clavier de l'ordinateur… Essaie-le en mode « En direct ». » | |
| 23.7 | Pendant que le programme tourne, taper dans un champ de texte (ex. renommer une étiquette) | Les touches vont dans le champ, pas au programme | |
| 23.8 | Les 4 flèches : 8 blocs « quand la touche … » (appuyée → rouler, relâchée → arrêter), En direct | Le robot obéit aux 4 flèches | |
| 23.9 | Petit écran (ou fenêtre réduite) : ouvrir la liste des touches d'un bloc en bas, puis en haut de la zone de programmation | La liste entière s'affiche, vers le haut ou vers le bas, même si elle dépasse de la zone ; les outils du bas (zoom, « Commentaire ») ne la cachent pas | |

## 24. Dessin sur l'écran de la micro:bit (programme de la carte 0.3)

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 24.1 | « Découverte de la micro:bit » › exercice 4 « Mon dessin » : cliquer sur le petit dessin du bloc « afficher le dessin » | Une grille de 5 × 5 points s'ouvre ; un clic allume ou éteint un point (on peut glisser) ; « Tout effacer » | |
| 24.2 | « Lancer » dans le simulateur | L'écran de la micro:bit simulée montre le dessin | |
| 24.3 | Connecter une micro:bit encore en 0.2 | « Carte pas à jour » : « Enregistrer le fichier », le glisser sur le lecteur MICROBIT (une fois par micro:bit) | |
| 24.4 | En direct, puis « Dans la carte » (débranchée de l'ordinateur) | La vraie micro:bit montre le dessin, d'un coup ; le point en haut à gauche est bien en haut à gauche | |

## 25. Commentaires dans la zone de programmation

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 25.1 | Élève : bouton « Commentaire » (en bas de la zone des blocs) sans bloc choisi | Une note jaune apparaît à droite des blocs ; on écrit tout de suite dedans ; on peut la déplacer, la réduire, la supprimer (clic droit) | |
| 25.2 | Cliquer sur un bloc, puis « Commentaire » (ou clic droit sur le bloc › « Ajouter un commentaire ») | Une bulle s'ouvre sur ce bloc ; un petit « ? » reste sur le bloc quand elle est fermée | |
| 25.3 | Fermer l'onglet, rouvrir la sauvegarde de l'équipe | Notes et commentaires retrouvés | |
| 25.4 | Niveau 3 (code Arduino) | Les commentaires des blocs sont des lignes « // … » au-dessus de leur code | |
| 25.5 | Éditeur de parcours : un exercice › onglet « Programme de départ » : poser une note (« Commentaire ») et un bloc commenté ; publier | Chez l'élève, l'exercice s'ouvre avec ce programme de départ, les commentaires ouverts | |
| 25.6 | Revenir sur l'onglet « Solution de référence » | La solution n'a pas les notes du programme de départ ; « Vérifier » marche comme avant | |


## 26. Joystick 2 axes + bouton (Arduino Uno, micro:bit)

Module à 2 axes + bouton (type KY-023 : VRx, VRy, SW). Broches réglées par l'exercice, au départ **A0, A1, D2** sur
l'Uno et **P0, P1, P2** sur la micro:bit. Le bouton (SW) va à la masse, avec la résistance interne de la carte.

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 26.1 | Éditeur de parcours : un exercice › « Ajouter un composant » › Sorte « Joystick » | Broches X A0, Y A1, Bouton D2 (P0, P1, P2 sur un parcours micro:bit) ; cases « Inverser haut / bas » et « Inverser gauche / droite » ; une broche déjà prise est refusée | |
| 26.2 | Cocher les blocs de la catégorie « Joystick » ; solution : « si le joystick est poussé vers le haut alors allumer la LED D9 » | Les 4 blocs : « quand le joystick est … », « le joystick est … », « position du joystick sur X / Y », « le bouton du joystick est appuyé » | |
| 26.3 | Scénario : « Régler un capteur (ou la caméra, le joystick) » › joystick › « vers le haut », puis vérifier D9 allumée | La solution passe ; un programme qui allume D10 donne une phrase en ambre « Quand le joystick est poussé vers le haut, la LED D9 devrait être allumée… » | |
| 26.4 | Élève, simulateur : « Lancer », tirer le manche à la souris (ou au doigt), le lâcher | Le manche suit, « X : … · Y : … » de -100 à 100 ; lâché, il revient au centre (X : 0 · Y : 0) ; flèches du clavier sur le manche (après un clic dessus) | |
| 26.5 | Tenir le bouton à côté du manche | « bouton appuyé » ; le bloc « le bouton du joystick est appuyé » est vrai | |
| 26.6 | **Vrai joystick sur l'Uno** (VRx → A0, VRy → A1, SW → D2, +5V, GND), « En direct » : pousser vers le haut, puis vers la gauche | Le simulateur montre la position lue par la carte ; la LED réagit. **Vérifier le sens des axes** : si « haut » donne Y négatif (ou gauche / droite inversés), cocher la case « Inverser » de l'exercice | |
| 26.7 | « Dans la carte » (Uno), puis niveau 3 (code Arduino) | Le programme marche débranché de l'ordinateur ; le code montre `positionJoystick(A0)` et `pinMode(2, INPUT_PULLUP)` | |
| 26.8 | **micro:bit** (VRx → P0, VRy → P1, SW → P2, 3V, GND), En direct puis Dans la carte | Même chose. Attention : un programme qui joue une note sur la micro:bit envoie aussi le son sur P0 (axe X) | |
| 26.9 | Exercice libre (Uno ou micro:bit) avec les blocs du joystick | « Composants » : Joystick X A0 Y A1 bouton D2 (ou P0, P1, P2), ajouté tout seul dès qu'un bloc du joystick est posé | |

## 27. Listes, fonctions et console Simon (moteur 0.5.0)

Projet Simon Rétro Game : 4 boutons D2 / D4 / D6 / D8 (vers la masse), 4 LED D3 / D5 / D7 / D9, buzzer passif D10.

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 27.1 | Éditeur de parcours : un exercice Uno avec ces 9 composants ; cocher les catégories « Listes » et « Fonctions » ; « Listes données aux élèves » : `sequence` ; cocher « Console Simon » | La palette de l'aperçu a « Listes » (bouton « Créer une liste ») et « Fonctions » ; l'aperçu montre la console ronde à 4 touches | |
| 27.2 | Solution : « remplir la liste sequence avec 1, 3, 2, 4 », une fonction « allumer avec couleur » (si couleur = 1 → LED D3 + note…), et une boucle qui l'appelle avec « élément n° i de la liste » | Les blocs se posent ; le menu de « appeler … avec … » propose « allumer » ; le bloc « couleur » est dans la palette | |
| 27.3 | Renommer la fonction (taper « montrer couleur ») | Le nom devient `montrer_couleur` ; tous les appels suivent | |
| 27.4 | Scénarios : « Vérifier le contenu d'une liste » (sequence, 4 nombres au moins, entre 1 ; 4), « Jouer la séquence … » (D2 ; D4 ; D6 ; D8), « Vérifier que le buzzer joue » ; puis un 2e scénario avec « le dernier appui est faux » et « Vérifier qu'une LED s'allume » › « 1re couleur de la liste » | « Tester » : la solution passe. Une liste de 2 nombres donne, en ambre : « … la liste « sequence » devrait contenir au moins 4 nombres … Dans ton programme, elle en contient 2 : … » | |
| 27.5 | Élève, simulateur : « Lancer », puis appuyer sur les touches de la console (souris, doigt, ou Tab + Espace) | La touche montrée s'allume (vive, entourée, « ● »), la note s'entend ; « Son : coupé » arrête le son | |
| 27.6 | Niveau 3 (code Arduino) | `struct Liste`, `element(sequence, i)` avec `l.elements[i - 1]`, `void allumer(float couleur)` après `loop()` | |
| 27.7 | **Vraie Uno câblée D2–D10** : « Dans la carte », puis jouer | Même jeu que dans le simulateur, débranché de l'ordinateur ; même note par couleur | |
| 27.8 | Une ancienne sauvegarde (Distributeur, Labyrinthe) | S'ouvre comme avant, rien ne change | |
| 27.9 | Un module 0.4.0 (projet pas encore mis à jour) reçoit un parcours qui utilise ces blocs | Refusé avec « Ce parcours demande Labo Blocs 0.5.0 ou plus récent » | |

## 28. Parcours « Simon Rétro Game » (12 exercices)

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 28.1 | Accueil de Labo Blocs : « Simon Rétro Game » en mode enseignant | 12 exercices ; le 12 est marqué « Défi » ; la console Simon apparaît dès l'exercice 3 | |
| 28.2 | Exercices 1 à 4 avec la solution, puis un essai faux (LED sur D2) | Réussi ; l'essai faux donne une phrase en ambre qui nomme la LED bleue (D3) | |
| 28.3 | Exercice 6 : changer la séquence (ex. 2, 4, 4, 1, 3) | Toujours réussi ; avec 3 couleurs seulement, la phrase cite le contenu de la liste | |
| 28.4 | Exercice 8 : son d'erreur sur 262 Hz (la note du bleu) | « … un son d'erreur, différent des notes des couleurs … » | |
| 28.5 | Exercice 11 : ma séquence de 6 couleurs, mes notes, mes sons, puis « Dans la carte » sur une Uno câblée D2–D10 | Réussi dans le simulateur ; même jeu sur la carte, débranchée de l'ordinateur | |
| 28.6 | Exercice 12 (défi) : « Vérifier » plusieurs fois | Réussi à chaque fois (la séquence change à chaque essai) | |
| 28.7 | Éditeur de parcours : enregistrer un nouveau parcours dans le dossier | `parcours/index.js` garde les autres parcours et ajoute le nouveau | |

## 29. Modules de l'Uno pour Escape Lab (programme de la carte 0.4)

Matériel : Uno, ultrason HY-SRF05, afficheur 4 chiffres (CLK, DIO), écran LCD 16×2 I2C, clavier tactile 12 touches
(ATtiny1616). Parcours « Escape Lab (Arduino Uno) », exercice 1.

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 29.1 | Brancher l'Uno, « En direct » | La page propose d'installer le programme de la carte 0.4 ; après l'installation, la carte répond | |
| 29.2 | Ultrason : TRIG D2, ECHO D3, OUT libre ; bloc « distance mesurée par l'ultrason » dans « afficher le nombre » | La distance de la main (en cm) s'affiche et suit la main | |
| 29.3 | Afficheur : CLK D4, DIO D5 ; « afficher le nombre 1234 », puis -7, puis 12345 | « 1234 », «   -7 », « ---- » | |
| 29.4 | Écran : SDA A4, SCL A5 ; « écrire Bonjour sur la ligne 1 », « écrire le nombre 3,5 sur la ligne 2 » | Les deux lignes s'affichent (sinon : vis du contraste au dos) | |
| 29.5 | Clavier : RX D6, TX D7 ; « si la dernière touche du clavier tactile est 7 alors écrire Bravo » | Toucher 7 : « Bravo » ; les autres touches : rien | |
| 29.6 | Même programme « Dans la carte », Uno débranchée puis alimentée | Les quatre modules marchent sans l'ordinateur | |
| 29.7 | Arrêter « En direct » | L'afficheur et l'écran s'effacent | |
| 29.8 | Relais (module à SRD-05VDC-SL-C) : IN sur D8 ; « activer le relais D8 », attendre 1 s, « désactiver » | « Activer » : le relais claque et son voyant s'allume ; « désactiver » : il retombe (si c'est l'inverse, le module s'enclenche sur BAS : le signaler) | |
| 29.9 | Capteur de mouvement HC-SR501 : OUT sur D3 ; « si le capteur de mouvement D3 détecte un mouvement alors allumer la LED » | Après une minute de chauffe, la LED s'allume quand on passe la main devant | |

## 30. Reprendre le programme de l'exercice précédent

Bouton « Reprendre l'exercice … » à côté de « Mon programme » : l'élève repart de son programme de l'exercice juste
avant pour le compléter ou le modifier. Il apparaît quand cet exercice a un programme (pas seulement « Au démarrage »
et « Répéter indéfiniment » vides) et utilise la même carte.

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 30.1 | Élève : faire l'exercice 1, ouvrir l'exercice 2 | « Reprendre l'exercice 1 » à côté de « Mon programme » ; rien dans l'exercice 1 du parcours | |
| 30.2 | Cliquer sur « Reprendre l'exercice 1 » (exercice 2 encore vide) | Le programme de l'exercice 1 apparaît tout de suite ; sous le simulateur : « Programme de l'exercice 1 repris… » | |
| 30.3 | Modifier un bloc, cliquer encore sur « Reprendre l'exercice 1 » | Une question « Remplacer ton programme par celui de l'exercice 1 ? » ; « Annuler » ne change rien | |
| 30.4 | Après une reprise, bouton « Annuler » (flèche en bas de la zone) | Le programme d'avant la reprise revient | |
| 30.5 | Fermer l'onglet, rouvrir la sauvegarde de l'équipe | Le programme repris et complété de l'exercice 2 est retrouvé ; l'exercice 1 n'a pas changé | |
| 30.6 | Éditeur de parcours : cocher « Ne pas proposer à l'élève le bouton… » sur un exercice, publier | Chez l'élève, plus de bouton sur cet exercice | |
| 30.7 | « Repartir de zéro » (à côté de « Mon programme ») sur un programme commencé | Question « Effacer ton programme et repartir de zéro ? » ; oui : il reste les blocs du début de l'exercice (« Au démarrage », « Répéter indéfiniment », ou le programme de départ du professeur) ; « Annuler » ramène le programme | |

## 31. Simon : parcours 5e et parcours 4e

`parcours/simon-5e` (très guidé) et `parcours/simon` (4e). Exercices 1 à 4 identiques ; vérification identique ensuite.

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 31.1 | Accueil professeur : « Essayer » Simon Rétro Game · 5e, exercice 5 | La fonction « allumer » est déjà là ; une bulle « Ici : 4 blocs… » sur « Au démarrage » ; palette Fonctions seulement | |
| 31.2 | 5e, exercices 6 à 10 : ajouter le bloc indiqué par la bulle, vérifier | Réussi avec ce seul ajout ; avant l'ajout, la phrase dit ce que fait le programme | |
| 31.3 | 5e, exercice 11 : 6 couleurs dans la liste, vérifier | Réussi : c'est le programme du tournoi | |
| 31.4 | 4e, exercice 5 | Le bleu est fait dans « allumer » ; compléter vert, jaune, rouge ; les 4 appels sont déjà posés | |
| 31.5 | 4e, exercices 6 à 9 | Pas de bouton « Reprendre » ; boucle ou « si » posé vide, avec une bulle | |
| 31.6 | 4e, exercice 10 | Bouton « Reprendre l'exercice 9 » proposé | |
| 31.7 | Une équipe qui avait réussi les exercices 1 à 4 | Toujours réussis ; les exercices 5 et plus sont « modifiés, à revérifier » | |
| 31.8 | Labo Blocs seul : ouvrir « Simon Rétro Game · 4e », puis « · 5e » (page des parcours) | Le premier ne propose que les classes de 4e, le second que celles de 5e ; les autres parcours, toutes les classes | |

## 32. Buzzer déclenché à l'état bas (programme de la carte 0.5)

Module MH-FMD des kits Simon (« 低电平触发 ») : il sonne quand sa broche est à 0 V. Réglage du parcours « Module buzzer
déclenché à l'état bas » (éditeur › Réglages ; coché pour les deux parcours Simon).

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 32.1 | Brancher une Uno avec l'ancien programme (0.4), ouvrir un exercice, « Dans la carte » | « Carte pas à jour » : installer le programme de la carte (0.5) | |
| 32.2 | Simon, exercice 4, « Dans la carte », appuyer sur un bouton | La note dure 0,3 s puis silence (plus de son continu) | |
| 32.3 | Simon, exercice 11, « Dans la carte » | Tour 1 : une couleur et sa note, puis silence en attendant le joueur | |
| 32.4 | Même exercice en « En direct » | Notes courtes, silence entre elles | |
| 32.5 | Panneau C++ d'un exercice Simon avec une note | « jouerNote(10, …) » et « digitalWrite(10, HIGH) » dans setup | |
| 32.6 | Un parcours sans le réglage (ex. Labyrinthe) sur une carte 0.5 | Rien ne change | |

## 33. Robot Kitronik MOVE Motor — essai sur le robot (jalon 0 du MOVE Motor)

Programme d'essai `essais/move-motor/essai.py` → `essais/firmware/essai_move_motor.hex` (`npm run essais:move-motor`),
à glisser sur le lecteur MICROBIT. Il vérifie sur le vrai robot ce que dit l'extension MakeCode de Kitronik.
**Robot posé sur une boîte, roues en l'air.** Le numéro de l'étape s'affiche, puis la flèche → : **A** = étape
suivante, **B** = refaire l'étape. Noter dans « OK ? » ce qu'on voit (valeurs, côté, couleur).

| # | Action | Attendu (d'après Kitronik) | OK ? |
|---|---|---|---|
| 33.1 | Glisser le fichier ; étape 1 au démarrage | « V1.0 », « V1.3 » ou « V3.1 » défile (version de la carte du robot) ; aucune roue ne tourne | ✔ V3.1, feux stop allumés à l'arrêt (20/11) |
| 33.2 | A → étape 2 | La roue **gauche** (vue de derrière, écran de la micro:bit vers l'avant) tourne en marche avant 2 s, puis en arrière 2 s | ✔ (20/11) |
| 33.3 | A → étape 3 | Même chose avec la roue **droite** | ✔ (20/11) |
| 33.4 | A → étape 4 | Les deux roues en avant 3 s, à peu près à la même vitesse | ✔ (20/11) |
| 33.5 | A → étape 5 | Les 4 LED s'allument une par une en rouge (1, 2, 3, 4 sur l'écran) : noter où est chacune ; puis toutes rouge (R), vert (V), bleu (B) | ✔ 1 avant gauche, 2 avant droite, 3 arrière droite, 4 arrière gauche (20/11) |
| 33.6 | A → étape 6 | « 1 » : 2 bips ; « 2 » : haut-parleur de la micro:bit coupé — entend-on encore 2 bips (buzzer du robot) ? | ✔ oui : buzzer du robot sur P0 (20/11) |
| 33.7 | A → étape 7 ; ouvrir `essais/move-motor/capteurs.html` dans Chrome, « Se connecter » | Écran du robot : barres gauche / droite = capteurs de ligne, colonne du milieu = distance ; la page montre les nombres en gros | ✔ (20/11) |
| 33.8 | Main à 10 cm puis 30 cm devant les ultrasons | Distance ≈ 10 puis ≈ 30 | ✔ 10 et 30 (20/11) |
| 33.9 | Robot sur une feuille blanche puis sur une ligne noire (ruban ou feutre) | Noter les valeurs G et D sur blanc et sur noir (« plus petit / plus grand » de la page) | ✔ blanc G 558 D 552 ; noir G 54 D 49 (20/11) |

## 34. Robot MOVE Motor dans Labo Blocs (jalon 1 du MOVE Motor)

Parcours d'essai « MOVE Motor libre » : ouvrir dans Chrome
`file:///C:/Users/pc/Documents/labo-blocs/site/index.html?parcours=move-motor-libre`. Programme de la micro:bit **0.4**
(le même pour une micro:bit seule et pour le robot). **Piles dans le robot, interrupteur allumé**, robot posé par terre.

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 34.1 | Ouvrir l'exercice | Palette : Écran, Boutons, Capteurs, Musique (micro:bit) + Moteurs du robot, Capteurs du robot, LED et son | ✔ (24/11) |
| 34.2 | Simulateur : « avancer à 50 % » + « LED toutes en vert », Lancer | Moteurs « 50 % en avant », les 4 LED du dessin en vert | ✔ (24/11) |
| 34.3 | « Dans la carte », micro:bit du robot en 0.3 ou avec un autre programme | « Pas à jour » : « Enregistrer le fichier », le glisser sur MICROBIT, « Connecter la carte » | ✔ (24/11) |
| 34.4 | Envoyer : avancer 50 % pendant 1 s, LED avant gauche en rouge, klaxonner | Le robot avance 1 s tout droit puis s'arrête ; LED avant gauche rouge ; un bip (buzzer et haut-parleur de la micro:bit) | ✔ (24/11) |
| 34.5 | Envoyer : tourner à gauche à 40 % pendant 1 s, puis tourner à droite | Pivote sur place à gauche, puis à droite | ✔ (24/11) |
| 34.6 | Envoyer : avancer à 20 % pendant 2 s | Les roues partent quand même (petit coup de démarrage) | ✔ (24/11) |
| 34.7 | Répéter : si distance < 15 cm → arrêter, sinon avancer 40 % | S'arrête devant une main ou un mur | ✔ (24/11) |
| 34.8 | (seuil du noir : 600, provisoire) Répéter : si le capteur gauche voit du noir → tourner à gauche, sinon si le droit voit du noir → tourner à droite, sinon avancer 30 % | Suit une ligne noire (ruban) | ✔ (24/11) |
| 34.9 | Éteindre puis rallumer le robot (câble débranché) | Le programme repart tout seul | ✔ (24/11) |
| 34.10 | « Vider la carte » pendant que le robot roule | Les roues s'arrêtent, les LED s'éteignent | ✔ (24/11) |
| 34.11 | Une micro:bit seule (sans robot) avec un exercice micro:bit (ex. Découverte) | Marche comme avant, après réinstallation du programme 0.4 (une fois) | ✔ (24/11) |
| 34.12 | En direct : si le capteur gauche voit du noir → LED rouges, sinon bleues ; robot sur une feuille blanche puis noire | « Lu sur le robot » : blanc ≈ 690, noir ≈ 500 ; le robot s’arrête sur le noir | ✔ (20/11) |

## 35. La course aux portes (mBot + caméra, 3e) et le mini-championnat

Parcours `course-portes` (niveau 3e, 4 exercices) et page de la course `site/course.html` (moteur `noyau/course.js`).

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 35.1 | Ouvrir le parcours « La course aux portes », exercice 1 | Panneau « Caméra et IA » avec Rien, Avancer, Reculer, Gauche, Droite ; palette : caméra et moteurs du mBot | |
| 35.2 | Apprendre 4 objets au choix (main, feuille, figurine…) + Rien, 10 photos chacun | Les photos restent pour les exercices 2 à 4 (apprises une seule fois) | |
| 35.3 | (1.1.0) Liste des exercices dès la première ouverture ; ouvrir l'exercice 3 sans faire 1 et 2 | Les 4 exercices sont ouverts (aucun cadenas) ; chacun a « J'ai terminé », pas de « Vérifier » | |
| 35.3b | Exercice 2 au simulateur, curseur de la caméra sur chaque commande | Le dessin du mBot s'affiche (roues, LED) et suit les commandes ; aucune erreur | |
| 35.3c | (1.2.0) Exercice 4 : « Nouvelle étiquette » Turbo, 10 photos ; bloc caméra → « Turbo » : avancer à 100 % | Turbo apparaît après les 4 commandes (n° 5) et dans le menu des blocs ; l'exercice 2 garde ses 4 commandes et leurs photos | |
| 35.4 | Exercice 3 en direct par la clé 2.4G, pilote dos à la piste | Le mBot obéit à la caméra sans fil ; il s'arrête quand l'objet sort de l'image | |
| 35.5 | Ouvrir `site/course.html`, « Démonstration », 2 pistes, « Proposer un format » pour 40 min | Le format et la durée estimée s'affichent ; « Lancer la course » | |
| 35.6 | Un départ : Espace = top départ, + portes, + malus, touche 1 = arrivée piste 1, « Abandon » piste 2 | Chronos au dixième ; « Arrivé » en vert avec ✓, « Pas arrivé · n portes » en ambre | |
| 35.7 | Fin de la manche, puis fin des manches | Classement (meilleur essai) ; « Lancer les finales » : principale, secondaire… (personne éliminé) | |
| 35.8 | Recharger la page en pleine course | « Reprendre la course » repart où elle en était | |
| 35.9 | Podium, « Enregistrer » et « Tableur (.csv) » | course-portes.json (rouvrable depuis l'accueil) et CSV lisible dans le tableur | |

## 36. Parcours « Découverte du MOVE Motor » (jalon 3 du MOVE Motor)

Ouvrir dans Chrome `file:///C:/Users/pc/Documents/labo-blocs/site/index.html?parcours=decouverte-move-motor`.
Robot : programme de la micro:bit 0.4, piles, posé par terre. Vérifier dans le simulateur, puis sur le robot.

| # | Exercice | Attendu | OK ? |
|---|---|---|---|
| 36.1 | Page des exercices | 7 exercices, le 1 ouvert, les autres s'ouvrent l'un après l'autre ; le 7 est libre | |
| 36.2 | 1 · Avancer puis s'arrêter | Solution : « Ton programme fait ce qu'on attend » ; « Dans la carte » : le robot avance 2 s et s'arrête | |
| 36.3 | 2 · Aller-retour | Le robot avance 1 s, klaxonne, recule 1 s ; un programme sans klaxon donne un seul écart, en ambre | |
| 36.4 | 3 · Le bouton A | Bouton A tenu : avance à 40 %, 4 LED vertes ; lâché : arrêt, LED éteintes | |
| 36.5 | 4 · Obstacle | S'arrête devant la main (moins de 20 cm), LED rouges ; repart quand la main s'en va | |
| 36.6 | 5 · Suivre une ligne | Sur une ligne noire : le robot la suit (seuil provisoire 600, à revoir sur la piste) | |
| 36.7 | 6 · Télécommande au clavier | « En direct », câble branché : les 4 flèches pilotent le robot ; rien d'appuyé : arrêt | |
| 36.8 | 7 · Mon robot en fête | Palette : écran de la micro:bit, LED, notes, mouvements ; « J'ai terminé » valide | |
| 36.9 | Consignes et indices | Lisibles par des élèves, deux indices par exercice, jamais la solution | |

## 37. Robot MOVE Motor sans câble : la micro:bit relais (programme 0.5)

Deux micro:bit V2 par robot : celle du robot (programme `cartes/labo_blocs_microbit_v2.hex`, 0.5) et la **relais**
(`cartes/labo_blocs_relais_v2.hex`, à copier une fois sur la micro:bit qui restera branchée au PC). Canal 1 à 9, le
même sur les deux, une paire par écurie (étiqueter « Robot 3 / Relais 3 »).

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 37.1 | Copier le fichier du relais sur la 2e micro:bit | Son écran affiche « 1 » (canal). Depuis le 25/11 : pour changer le canal, la brancher en tenant A jusqu'à ce que le chiffre clignote, A change, B garde | ✔ (24/11) |
| 37.2 | Robot : l'allumer en tenant A **jusqu'à ce qu'un chiffre s'affiche** (≈ 2 s) | Le canal s'affiche ; A le change, B le garde (coche ✓) ; choisir le même que le relais | |
| 37.3 | Éteindre et rallumer le robot | Il garde son canal (rien à refaire) | |
| 37.4 | Labo Blocs, relais branché, robot allumé, « Connecter la carte » | « robot MOVE Motor (par la micro:bit relais, canal N) · prête » | ✔ (24/11) |
| 37.5 | Robot éteint, « Connecter la carte » | « Le robot ne répond pas » : canal du relais, comment régler celui du robot | |
| 37.6 | « En direct » : télécommande au clavier (Découverte, exercice 6), robot débranché | Le robot obéit aux flèches, sans câble ; il s'arrête quand on lâche | ✔ (24/11, parcours libre) |
| 37.7 | « En direct » : suivi de ligne, « Lu sur le robot » | Les nombres des capteurs arrivent par radio | |
| 37.8 | « Dans la carte » par le relais | Le programme part par radio ; le robot le garde après extinction | |
| 37.9 | Deux paires sur deux canaux, deux PC | Chaque PC ne commande que son robot | |
| 37.10 | Robot relié par le câble (sans relais) | Tout marche comme avant | |

## 38. Télécommande : la micro:bit relais tenue en main (programme du relais 0.5, 25/11/2026)

Parcours « MOVE Motor libre » 1.1.0, catégorie **Télécommande**. Relais branché au PC (nouveau programme), robot sans
câble sur le même canal. La micro:bit relais se tient à plat, écran vers le haut, **logo vers l'avant** (loin de soi).

| # | Action | Attendu | OK ? |
|---|---|---|---|
| 38.1 | Palette | Catégorie « Télécommande » : penchée vers…, inclinaison (-100 à 100), bouton A / B de la télécommande | ✔ (25/11) |
| 38.2 | Simulateur | Boutons A et B de la télécommande sous le robot ; curseurs « Télécommande » dans les capteurs | |
| 38.3 | En direct : si penchée vers l'avant → avancer, vers l'arrière → reculer, vers la gauche / droite → tourner, sinon arrêter | Pencher la micro:bit relais pilote le robot ; à plat, il s'arrête ; le robot ne bouge plus tout seul | ✔ (25/11, avec des LED : chaque sens change la couleur, après la correction du signe de vie) |
| 38.4 | Vérifier les sens | Avant = logo qui descend ; droite = côté du bouton B qui descend (sinon, me le dire) | |
| 38.5 | Bouton B de la télécommande → klaxonner | Le robot klaxonne quand on appuie sur B du relais (A et B ne changent plus le canal) | |
| 38.6 | « Dans la carte » avec un bloc Télécommande | Message : la télécommande ne marche qu'en « En direct » par la micro:bit relais | |
