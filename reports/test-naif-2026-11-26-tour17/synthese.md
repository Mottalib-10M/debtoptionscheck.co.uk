# Tour 17 — synthèse (2026-11-26), version 6f20b1d (factory du 2026-11-26 portée)

Protocole neuf : un cas tapé par persona (`--neuf`) : T1 Darren accueil, Angleterre, 15 000 / 1 900 / 1 850 (06) ; T2 Chloe page DRO, 3 500 / 40 (07) ; T3 Margaret council tax, Pays de Galles, 1 900 £, 3 versements payés (08).

Notes : Darren 7/7/8 · Chloe 7/7/7 · Margaret 7/7/8 → Clarté 7,0 ; Facilité 7,0 ; Utilité 7,7. Seuil atteint (aucune note sous 6, chaque moyenne ≥ 7).

Version testée = version validée : aucune correction après le tour, pour que le site publié soit celui qui a été testé. Les pistes « non retenu » ci-dessous sont à reprendre lors d'un prochain passage, avec un nouveau tour.

| Difficulté | Décision |
|---|---|
| Council tax, Pays de Galles : « Pay this within 7 days of the reminder » contre « the council may skip the reminder » (T3, vu par T2) | **non retenu** pour ce tour (site validé, version figée) ; à corriger ensuite : phrase propre au Pays de Galles, vérifiée sur la réglementation galloise avant tout changement |
| Council tax : texte et tableau sur l'Angleterre et un exemple chiffré à 2 100 £ / 4 versements, alors que l'utilisateur a choisi Wales et tapé 1 900 / 3 (T3, T2) | **non retenu** pour ce tour ; à corriger ensuite : texte de la page selon le pays, exemple aligné sur le personnage unique |
| Council tax : pas d'action « appelez votre council » sous le résultat, seul lien « Bailiff fees calculator » (T3) | **non retenu** pour ce tour ; piste : lien d'action vers le council et les conseillers gratuits |
| Cadre orange à 4 messages sur la page council tax (T3) | **non retenu** pour ce tour ; piste : une phrase par encadré, la Council Tax Reduction en premier |
| « Number of instalments : 10 » réglé d'avance (T3 ; avertissement de check-simulateurs) | **non retenu** : avertissement seulement ; piste : aide « Look at your bill » |
| Pays demandé après les chiffres sur la page council tax (T3) | **non retenu** : ordre des champs de la spec ; le résultat attend le choix, sans erreur |
| Sigles et jargon (DRO, IVA, CCJ, liability order…) (3/3) | **non retenu** : noms officiels nécessaires, sous-titres en clair déjà dans le résultat ; le reste est dans le guide replié |
| Chiffres d'exemple 12 000 / 1 450 / 1 390 pas assez signalés à l'accueil (T1, T3) | **non retenu** : la mention d'exemple de la trame est posée par Shell en tête du résultat une fois le pays choisi ; pas de texte maison en plus (règle de la trame) |
| Pays demandé deux fois à l'accueil (liste en haut, boutons dans le résultat) (T1, T3) | **non retenu** : boutons rapides de la trame, même champ |
| La liste de conseils coupe le verdict et les cartes de solutions (T1) | **non retenu** pour ce tour ; piste : cartes juste sous le verdict |
| « Closest option for you » sonne comme un « presque » (T1) | **non retenu** pour ce tour ; piste : « Best fit for you » quand toutes les limites passent |
| Marge fragile (50 £ pour une limite de 75 £) non signalée (T1) | **non retenu** pour ce tour ; piste : ligne d'avertissement quand l'écart est faible |
| Premier écran « -1 » des cas 06 et 08 sur la FAQ ou le bas de page (T1, T3) | **non retenu** : artefact de capture (défilement après `taper`, déjà noté par le pilote, factory) ; non compté par T2 |
| Pavé de liens et de texte en gras en haut de l'accueil (T1) | **non retenu** : liens « Already happening » salués par T2 et T3 |
| Inconvénients d'un DRO (fichier de crédit 6 ans, demande par un conseiller) absents du résultat (T1, T2) | **non retenu** pour ce tour ; piste : une ligne dans le résultat DRO |
| Page DRO : sortie en petit lien « Find a free approved adviser » (T2) | **non retenu** pour ce tour ; les conseillers sont aussi dans le bandeau de la page |
| DRO non défini avant le formulaire (T2) | **non retenu** pour ce tour ; piste : accroche « a free, official 12-month write-off » |
| Pas de comparaison sur la page DRO pour une petite dette (T2) | **non retenu** : le comparatif est l'outil de l'accueil, lien depuis le résultat (« Compare IVA, bankruptcy and DMP ») quand le DRO ne passe pas |
| Résultat hors écran après le choix du pays sur la page DRO (T2) | **non retenu** : ligne de rappel de la trame (téléphone) ; disposition de trame |
| Accueil : revenus et dépenses demandés au lieu du reste mensuel (T2) | **non retenu** : le calcul du reste est la valeur ajoutée de l'outil (salué par T1) |
| « example values filled in » sur les réglages repliés (T2) | **non retenu** : libellé de la trame |
| « This device remembers your choice » inquiétant (T2) | **non retenu** : libellé de la trame (mémoire de pays) ; défaut de trame noté |
| Exemple de la page huissiers (« £79.00 », alerte) alarmant avant saisie (T1) | **non retenu** pour ce tour ; piste : alerte tue pendant l'exemple |
| Menu : « Check my options » en dernier (T1, T2, T3) | **non retenu** : disposition du menu de la trame (lien direct après les rubriques) |
| Choix du pays sous trois formes selon la page (T1, T3) | **non retenu** : liste à l'accueil (outil maison), boutons de la trame ailleurs ; Angleterre et Pays de Galles séparés à bon droit sur la council tax |
