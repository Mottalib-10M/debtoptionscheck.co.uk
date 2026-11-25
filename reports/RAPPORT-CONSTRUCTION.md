# Rapport de construction : debtoptionscheck.co.uk (dettes au Royaume-Uni, en anglais), 2026-11-25

## Domaines
- **Préféré : debtoptionscheck.co.uk**
- Autres : drocheck.co.uk, debtwriteoffcheck.co.uk (détail et vérifications : reports/DOMAINES.md)

## Pages
17 pages indexables : l'accueil (vérificateur des options), 14 pages-outils (DRO, IVA, DMP, faillite, trust deed, breathing space, debt write-off, CCJ, huissiers, DEA, attachment of earnings, charging order, council tax, prescription), la méthode et « à propos ». S'y ajoutent les pages noindex (contact, ligne éditoriale, confidentialité, mentions, cookies, widget) et l'embed.

## `npm run check` : sortie 0 (commit local b1520aa)
- 87 tests vitest ;
- 17 pages indexables, 0 à corriger (SEO) ;
- 0 paire trop proche, 0 FAQ recyclée ;
- 0 lien mort ;
- 30 sources, dont 1 bloquée aux robots (moneyhelper, 403 : à vérifier à la main) ;
- contraste 0, nombres 0, saisie 0 (14 pages à calculateur), hreflang 0, premier écran 0 (15 pages à simulateur) ;
- layout 0 (17 pages × 4 largeurs), cookies 0, motcle 0 ;
- portefeuille : aucun lien vers un site du portefeuille ; site le plus proche : probatepoa.com (36 % de blocs).

## Testeurs naïfs
Voir « État du test naïf » plus bas. Tours 1 à 15 dans reports/test-naif-2026-11-25/tourN/. Aucun tour n'a encore atteint le seuil : rien n'est copié à la racine, donc `check-test-naif.py` ne passe pas encore.

## Volume page par page
Pas remesuré dans Chrome. Repris de la liste fermée de l'étude KP du 2026-11-24 (reports/volumes-pages.tsv) : `check-volumes-pages` donne 203 334 recherches/mois sur 13 requêtes.

## Reste à faire avant la mise en ligne (l'éditeur)
- Refaire le SERP dans Chrome géolocalisé au Royaume-Uni.
- Acheter le domaine, puis déployer, configurer le DNS, créer le dépôt GitHub, ouvrir la Search Console.
- Copier l'icône dans `_trame/icones-propres/` et `icones-drapeau.txt` (public/favicon.svg) : pas fait, réservé à l'éditeur.
- Vérifier à la main le lien moneyhelper.org.uk, qui renvoie 403 aux scripts.

## Défauts de trame constatés
1. `check-test-naif.py` lit le `git diff` du dépôt parent ~/Documents/GitHub quand le site n'a pas son propre dépôt. J'ai fait un `git init` local, comme l'indique l'ajout au brief.
2. Le verrou Playwright est devenu un fichier (`lockf`) alors que `avec-verrou-playwright.sh` utilise `mkdir` : le script attend sans fin. J'ai contourné avec `lockf -k` sur le même fichier.
3. Le libellé de trame « Show the whole paragraph » (libelles-trame.ts) est lu comme « il y a peu de texte » ; « Read more » serait plus clair.
4. La ligne de rappel du chiffre clé (Shell, kit.tsx) affichait le chiffre d'exemple avant toute saisie. Corrigé dans ce site seulement : la ligne est masquée quand `rappel` est vide.
5. `check-test-naif.py` lit seulement les `testeur-*.md` à la racine du dossier `test-naif-*` le plus récent, pas les sous-dossiers `tourN/`. Il faut donc copier le tour validé à la racine.
6. Le site a été copié depuis notdienstpreise.de ; tout ce qui était spécifique au DE a été réécrit.

## État du test naïf (mis à jour en cours de tour)
- Tours 1 à 7 : reports/test-naif-2026-11-25/tourN/ (rapports et synthèses).
  - Tour 4 : 7/7/8, 7/6/7, 6/6/8.
  - Tour 5 : 7/6/8, 7/7/8, 7/6/7.
  - Tour 6 : 7/7/8, 7/7/8, 6/6/8.
  - Tour 7 : 7/6/8, 7/6/6, 6/5/8.
  - Tour 8 : 7/7/8, 7/7/8, 6/6/8.
  - Tour 9 : 7/7/8, 7/6/6, 6/6/8 (corrections : commits 2f98c60 puis 6ca9e4d, qui répare une erreur de saisie à l'accueil).
  - Tour 10 : 7/7/8, 7/7/8, 6/6/7 (corrections : commit 9491914).
  - Tour 11 : 7/7/8, 7/7/8, 7/6/8 (corrections : commit 8b114b2).
  - Tour 12 : 8/7/8, 7/7/8, 6/5/8 (corrections : commit c23fc93).
  - Tour 13 : 7/7/8, 7/6/8, 7/6/8 (corrections : commits 8009950 et db7a3f1).
  - Tour 14 : 8/7/8, 7/7/8, 7/6/7 (corrections : commit 3137a13).
  - Tour 15 : 7/8/8, 7/6/7, 7/6/8 (corrections : commit b1520aa).
- **État exact à l'arrêt (limite de contexte)** : seuil non atteint. Facilité plafonne à 6 pour un testeur sur trois (souvent le profil âgé ou pressé). Dernières moyennes : Clarté 7,0, Facilité 6,7, Utilité 7,7. Toutes les autres notes sont ≥ 7.
- Version prête pour le tour 16 : b1520aa (`npm run check` à 0). Captures dans le scratchpad, dossier captures-debt-t17, mais ce dossier est temporaire.
- Pour reprendre :
  1. Lancer trois nouveaux testeurs sur b1520aa (profils adulte, jeune, senior, prompt identique à `tour15`).
  2. Si chaque note et chaque moyenne sont ≥ 7, copier le tour à la racine de reports/test-naif-2026-11-25/ (testeur-1..3.md, synthese.md, version.txt = b1520aa), puis lancer `python3 ~/Documents/GitHub/_trame/check-test-naif.py . --moyenne-min=7`.
- Retours récurrents non retenus (recette) : pages longues, sigles et sources SI visibles, exemples propres à chaque page, pas de bouton de calcul. Si l'éditeur veut franchir le seuil, le levier le plus fort serait de replier le texte de fond (Steps, tableaux, sources) sous l'outil : c'est une décision de trame.
