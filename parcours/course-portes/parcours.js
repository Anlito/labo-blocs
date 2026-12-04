// Parcours « La course aux portes (mBot + caméra) », version 1.2.0 (Labo Blocs).
// Ce fichier est écrit par « Mettre à jour les exercices » (outil du professeur) : ne pas le modifier à la main.
definirParcours({
  "format": "labo-blocs/parcours",
  "version": 1,
  "id": "course-portes",
  "titre": "La course aux portes (mBot + caméra)",
  "versionParcours": "1.2.0",
  "date": "2026-12-04",
  "niveaux": [
    "3"
  ],
  "moteurMinimum": "0.5.0",
  "carte": "mbot",
  "modes": [
    "simulateur",
    "direct"
  ],
  "boutonsVersMasse": true,
  "exercicesOuverts": true,
  "parametres": {},
  "fiches": {},
  "lexique": [],
  "exercices": [
    {
      "id": "cp-01",
      "numero": "1",
      "titre": "Avancer, puis s’arrêter",
      "defi": false,
      "consigne": "Choisissez ce que vous allez montrer à la caméra pour chaque commande : un geste de la main, une feuille de couleur, un personnage, un objet… C’est votre choix !\nPanneau « Caméra et IA » : prenez au moins 10 photos pour chaque commande, et 10 photos de « Rien » (la caméra sans rien devant).\nQuand la caméra reconnaît « Avancer », le mBot avance à la vitesse 40 %. Quand elle ne le reconnaît plus, il s’arrête.\nQuand votre mBot avance et s’arrête comme vous voulez, cliquez sur « J’ai terminé ».",
      "composants": [],
      "camera": {
        "etiquettes": [
          "Avancer",
          "Reculer",
          "Gauche",
          "Droite"
        ]
      },
      "blocsAutorises": [
        "quand_camera",
        "mbot_deplacer",
        "mbot_arreter"
      ],
      "blocsDepart": null,
      "scenarios": [],
      "indices": [
        "Deux événements : quand la caméra reconnaît « Avancer », et quand elle ne le reconnaît plus.",
        "Blocs : deux « quand la caméra … », l’un avec « avancer à la vitesse … », l’autre avec « arrêter les moteurs »."
      ],
      "solutionReference": {
        "format": "labo-blocs/programme",
        "version": 1,
        "fils": [
          {
            "quand": "demarrage",
            "corps": []
          },
          {
            "quand": "boucle",
            "corps": []
          },
          {
            "quand": "camera",
            "etiquette": 1,
            "front": "voit",
            "corps": [
              {
                "bloc": "mbot_deplacer",
                "direction": "avancer",
                "vitesse": 40
              }
            ]
          },
          {
            "quand": "camera",
            "etiquette": 1,
            "front": "plus",
            "corps": [
              {
                "bloc": "mbot_arreter"
              }
            ]
          }
        ]
      },
      "competence": "C9",
      "libre": true
    },
    {
      "id": "cp-02",
      "numero": "2",
      "titre": "Les quatre commandes",
      "defi": false,
      "consigne": "Le mBot obéit aux quatre commandes, toujours à la vitesse 40 % : Avancer, Reculer, tourner à Gauche, tourner à Droite.\nQuand la caméra ne reconnaît rien, le mBot s’arrête : c’est la sécurité si l’objet sort de l’image.\nQuand votre mBot obéit à vos commandes, cliquez sur « J’ai terminé ».",
      "composants": [],
      "camera": {
        "etiquettes": [
          "Avancer",
          "Reculer",
          "Gauche",
          "Droite"
        ]
      },
      "blocsAutorises": [
        "quand_camera",
        "camera_reconnait",
        "si_alors",
        "si_sinon",
        "mbot_deplacer",
        "mbot_arreter"
      ],
      "blocsDepart": null,
      "scenarios": [],
      "indices": [
        "Le mBot regarde sans arrêt ce que reconnaît la caméra. Une commande reconnue = un mouvement ; rien = il s’arrête.",
        "Des « si … sinon » emboîtés : Avancer, sinon Reculer, sinon Gauche, sinon Droite, sinon arrêter les moteurs."
      ],
      "solutionReference": {
        "demarrage": [],
        "boucle": [
          {
            "bloc": "si_sinon",
            "condition": {
              "bloc": "camera_reconnait",
              "etiquette": "1"
            },
            "alors": [
              {
                "bloc": "mbot_deplacer",
                "direction": "avancer",
                "vitesse": 40
              }
            ],
            "sinon": [
              {
                "bloc": "si_sinon",
                "condition": {
                  "bloc": "camera_reconnait",
                  "etiquette": "2"
                },
                "alors": [
                  {
                    "bloc": "mbot_deplacer",
                    "direction": "reculer",
                    "vitesse": 40
                  }
                ],
                "sinon": [
                  {
                    "bloc": "si_sinon",
                    "condition": {
                      "bloc": "camera_reconnait",
                      "etiquette": "3"
                    },
                    "alors": [
                      {
                        "bloc": "mbot_deplacer",
                        "direction": "gauche",
                        "vitesse": 40
                      }
                    ],
                    "sinon": [
                      {
                        "bloc": "si_sinon",
                        "condition": {
                          "bloc": "camera_reconnait",
                          "etiquette": "4"
                        },
                        "alors": [
                          {
                            "bloc": "mbot_deplacer",
                            "direction": "droite",
                            "vitesse": 40
                          }
                        ],
                        "sinon": [
                          {
                            "bloc": "mbot_arreter"
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      },
      "competence": "C9",
      "libre": true
    },
    {
      "id": "cp-03",
      "numero": "3",
      "titre": "Entraînement sur la piste",
      "defi": false,
      "libre": true,
      "modes": [
        "simulateur",
        "direct"
      ],
      "consigne": "Branchez la clé 2.4G, allumez le mBot et passez en mode « En direct ».\nLe pilote est devant la caméra, dos à la piste : il ne voit pas le robot. Le copilote regarde le mBot et annonce les commandes. Le mécanicien replace le robot à la dernière porte passée s’il sort.\nRéglez les vitesses (avancer, tourner) pour passer les portes sans les toucher. Changez de rôle à chaque essai.\nQuand votre équipe passe toutes les portes, cliquez sur « J’ai terminé ».",
      "composants": [],
      "camera": {
        "etiquettes": [
          "Avancer",
          "Reculer",
          "Gauche",
          "Droite"
        ]
      },
      "blocsAutorises": [
        "quand_camera",
        "camera_reconnait",
        "si_alors",
        "si_sinon",
        "mbot_deplacer",
        "mbot_moteur",
        "mbot_arreter",
        "mbot_led",
        "mbot_note"
      ],
      "blocsDepart": null,
      "scenarios": [],
      "indices": [
        "Si le robot va trop vite pour le copilote, baissez la vitesse ; s’il tourne trop, baissez la vitesse des virages.",
        "L’IA se trompe ? Ajoutez des photos de la commande mal reconnue, avec la lumière et le fond de la salle de course."
      ],
      "solutionReference": {
        "demarrage": [],
        "boucle": []
      },
      "competence": "C9"
    },
    {
      "id": "cp-04",
      "numero": "4",
      "titre": "Bonus · Personnalisez votre course",
      "defi": false,
      "libre": true,
      "modes": [
        "simulateur",
        "direct"
      ],
      "consigne": "Pour les équipes rapides, quand vous voulez : inventez vos propres commandes ! Dans le panneau « Caméra et IA », cliquez sur « Nouvelle étiquette » et créez jusqu’à 4 étiquettes à vous : Turbo (accélération), Danse de la victoire, Klaxon, Feu d’artifice de LED… Montrez à la caméra ce que vous voulez pour chacune et prenez au moins 10 photos.\nProgrammez ce que fait le mBot pour chaque nouvelle étiquette : aller plus vite, tourner sur lui-même, jouer une mélodie, changer de couleur…\nGardez les 4 commandes Avancer, Reculer, Gauche, Droite (sans les renommer) pour la course. Pour aller plus loin : le mBot n’obéit que si l’IA est sûre d’elle (bloc « certitude »).\nQuand votre course personnalisée marche, cliquez sur « J’ai terminé ».",
      "composants": [],
      "camera": {
        "etiquettes": [
          "Avancer",
          "Reculer",
          "Gauche",
          "Droite"
        ],
        "etiquettesLibres": true
      },
      "blocsAutorises": [
        "quand_camera",
        "camera_reconnait",
        "camera_certitude",
        "comparaison",
        "logique",
        "si_alors",
        "si_sinon",
        "repeter_n",
        "attendre",
        "mbot_deplacer",
        "mbot_deplacer_pendant",
        "mbot_moteur",
        "mbot_arreter",
        "mbot_led",
        "mbot_note"
      ],
      "blocsDepart": null,
      "scenarios": [],
      "indices": [
        "Une nouvelle étiquette = un nouveau numéro dans le menu des blocs « caméra » : 5, 6… Un « si » de plus dans votre programme pour chacune.",
        "Une danse : « répéter 4 fois » avec « tourner à gauche pendant … s », puis « tourner à droite pendant … s », et des notes ou des couleurs entre les deux."
      ],
      "solutionReference": {
        "demarrage": [],
        "boucle": []
      },
      "competence": "C9"
    }
  ]
});
