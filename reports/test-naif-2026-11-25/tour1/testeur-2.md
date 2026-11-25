# Test persona : Jordan, 24 ans, Manchester (découvert, 2 cartes, BNPL en retard, lettre d'huissier pour council tax)

J'ai regardé les 57 captures dans l'ordre. Je n'ai pas ouvert `parcours.txt`, ni aucun autre fichier.

## 1. Concept

**Après 5 s (accueil 01-accueil-1)** : « OK, c'est un calculateur. » Le titre « Debt options checker: which solutions are open to you? » correspond exactement à ce que promettait le résultat Google (DRO, IVA, DMP, bankruptcy). Le carré bleu marine avec le « £ » est le même logo, donc je suis au bon endroit. La phrase « Independent and free: no name, email or phone number asked » me rassure tout de suite : je ne vais pas me faire harceler par une boîte d'IVA. Le gros « £90 » en haut, je ne comprends pas d'où il sort, il n'est pas à moi.

**Après 2 min** : je vois deux choses. D'abord un simulateur qui, à partir de 3 chiffres, me dit quelles procédures j'ai le droit de faire et combien de dette serait effacée. Ensuite un ensemble de petits calculateurs pour « quand les créanciers agissent » (huissiers, CCJ, retenues sur salaire). Le bénéfice concret est clair : savoir en 1 minute si je peux faire effacer mes dettes, sans laisser mon numéro, et vérifier si l'huissier me facture trop.

**Ce qui manque pour moi** : mon vrai problème du jour, c'est la lettre d'huissier pour la council tax. L'accueil ne me parle pas de ça. Il faut descendre jusqu'à « Step 2 » (01-accueil-suite8) pour lire que la council tax est une « priority debt » et que les huissiers en font partie. Le lien « Bailiff fees » existe, mais il est perdu dans une liste de 14 liens (01-accueil-suite4).

**Pour qui ?** Quelqu'un d'endetté au Royaume-Uni, plutôt posé, qui lit. Le concept est clair. L'urgence, elle, n'est pas prise en charge.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour le haut de l'accueil, non pour le reste.** Le formulaire de l'accueil est très bien fait : quatre champs, chacun avec un exemple sous le libellé (« Cards, loans, overdrafts, arrears, catalogues, buy now pay later. »). Je vois mon BNPL cité, ça me parle.

Ça décroche à ces endroits :
- **Le résultat** : « Possible, check · written off: £17,600 » pour l'IVA et « Open to you · written off: £14,760 » pour la bankruptcy. Pourquoi la faillite efface moins que l'IVA alors qu'elle est « strongest effects » ? Personne ne l'explique. Et « Possible, check » : check quoi, et avec qui ?
- **Les sigles et le jargon juridique** : DRO, IVA, DMP, DEA, CCJ, « statute barred », « insolvency practitioner », « official receiver », « SI 2024/626 », « Taking Control of Goods (Fees) Regulations 2014 », « form N30 », « N245 ».
- **Les murs de texte** sous le calculateur : à partir de 01-accueil-suite3, c'est du guide juridique.
- **Les chiffres faux ou bizarres** (voir section 6) : « payments up to 36 years », « Year 2,026 ».

## 3. Parcours écran par écran

| Fichier | Compris | Coince |
|---|---|---|
| 01-accueil-1 | Titre, promesse, « no name, email or phone ». | « Money left each month after essentials £90 » apparaît avant que j'aie saisi quoi que ce soit, donc je crois que c'est mon résultat. |
| 01-accueil-suite1 | Les champs sont clairs. Le bandeau jaune « Example for £18,000 of debts and £90 left each month — change any figure to see your own result » explique enfin le £90. | Ce bandeau arrive après les champs, trop tard. « What you own (optional, example values already filled in): savings £200 · car £1,200 · home none » : déjà rempli à ma place, et je ne sais pas si je dois l'ouvrir. |
| 01-accueil-suite2 | La liste des solutions avec des étiquettes vertes et orange se lit facilement. | « Not for you · written off: — » : le tiret ne veut rien dire. « Creditors rarely accept under £100 a month » : alors pourquoi « Possible » ? |
| 01-accueil-suite3 | DMP : « 200 months (16 years 8 months) ». Ça fait peur, mais c'est clair. | Il n'y a pas de bouton d'action : aucun « Talk to a free adviser » cliquable après le résultat. On passe directement à un paragraphe. |
| 01-accueil-suite4 | La liste de liens par thème. | 14 liens d'un coup. « Bailiff fees » et « Council tax arrears » sont noyés au milieu. |
| 01-accueil-suite5-6 | Le tableau des 5 solutions. | « 12 months, payments up to 36 years » : je panique. On me prendrait de l'argent pendant 36 ans ? Après « Protected trust deed », il y a deux lignes vides. |
| 01-accueil-suite7-8 | Step 1 et Step 2. Step 2 est la partie la plus utile pour moi : « Council tax: bailiffs, deductions from wages or benefits and, in England, rarely prison. » | Le mot « prison » me glace, et rien juste à côté ne me dit quoi faire maintenant. |
| 01-accueil-suite9-10 | Trois cas types avec des chiffres. | « Renting, £9,000 of debts, £30 a month spare … IVA writes off £9,000 » : un IVA qui efface tout ? Ce n'est pas expliqué. |
| 01-accueil-suite11-12 | Les définitions. | C'est long, je décroche. « Spare income can be taken for up to 36 years » : encore la même erreur. |
| 02-menu-1 | Menu propre en deux familles, « Solutions » et « Creditor action ». | « Checker » tout en bas, séparé, alors que c'est la fonction principale. Il n'y a pas d'entrée « I've got a bailiff letter ». |
| 03-DRO-1 à suite2 | Excellent : 4 limites, chacune marquée « OK », un verdict « You appear to qualify » et un vrai lien « Find a free approved adviser → ». | Les exemples (£12,000 / £40) sont différents de ceux de l'accueil (£18,000 / £90), sans lien entre les deux. Je me demande lequel est « moi ». |
| 03-DRO-suite3 à 6 | « Being £1 over one of them is enough to be refused » est très clair. | « Set by SI 2024/626 » ne me sert à rien. En bas de page, un deuxième calculateur, « How much each solution writes off », avec encore d'autres chiffres (£16,000 / £60) : je suis perdu. |
| 04-IVA-1 à suite2 | Clair : « You pay in £13,200 / Fees out of that – £5,000 / Creditors receive £8,200 (37p in the £) ». Le « 37p in the £ » parle. | « Written off at the end, if creditors accept » : le « if » mériterait une ligne de plus. |
| 04-IVA-suite3-6 | Le tableau « same payment, four levels of debt » est pédagogique. L'encadré « Many IVA firms advertise on search engines and pay for leads » est super. | Trop long. |
| 05-bailiffs-1 à suite1 | **C'est l'écran pour moi.** « check the figure on your letter » et un total de £371.00 détaillé (« Compliance (letter) £79 », « Enforcement (visit) £247 + £45.00 »). Je peux comparer avec ma lettre. | Le choix « Stage reached » est pré-réglé sur « They have visited ». Je ne sais pas à quelle étape j'en suis : j'ai reçu une lettre. « Compliance » : je ne connais pas ce mot. Le texte « Old letters may still show £75 and £235 » est utile mais caché dans une note. |
| 05-bailiffs-suite2-6 | Le tableau par stade, et « Who can be protected ». | « Contact an adviser as soon as you get a notice of enforcement » : c'est la phrase la plus importante pour moi et elle est en suite5. Le lien « breathing space » (60 jours de pause) est enfoui dans un paragraphe. |
| 06-CCJ-1 à suite2 | Clair : « Pay in full by this date to have it removed: 10 December 2026 ». | « Year 2,026 » avec une virgule, ça fait bug. « Loan, card or overdraft debt?: No » : par défaut, le site suppose que ce n'est pas une carte, alors que c'est le cas le plus courant. |
| 06-CCJ-suite3-6 | Le tableau des intérêts. « A court claim has a 14-day deadline to respond » est crucial. | Le calculateur d'huissier est recopié à l'identique au milieu de la page CCJ, je crois avoir changé de page. |
| 07-DEA-1 à suite2 | Calcul clair : « Taken a month £270.00 / You keep £1,529.00 ». | « DEA » et « DWP » : ce n'est pas mon cas (je n'ai pas de trop-perçu de prestations), mais je ne le comprends qu'au paragraphe d'après. |
| 07-DEA-suite3-6 | En bas, un calculateur « Council, for council tax (England) » : **c'est exactement mon risque** (« Taken this month £192.00 »). | Il est caché en bas d'une page DWP. « Council tax order: no protected earnings » fait peur et n'est pas expliqué. |
| 08-statute-1 à 6 | « Do not pay or sign anything that admits it before checking » est très clair. | « Year 2,020 » : même bug de virgule. Dans le tableau : « Mortgage shortfall … Most unsecured debts: 12 years for capital » est un libellé incohérent. Ma council tax : « council tax after a liability order … follow other rules », sans dire lesquelles. |

## 4. Fonctions

| Fonction | Trouvée | Comprise | Utile pour Jordan | Évidence /5 |
|---|---|---|---|---|
| Vérificateur des options (accueil) | Oui, tout de suite | Les champs oui, le résultat à moitié | Oui | 4 |
| Calculateur DRO | Via le menu | Oui, très bien | Oui (avec peu de reste à vivre, c'est peut-être lui) | 4 |
| Calculateur IVA | Via le menu | Oui | Moyen | 4 |
| Frais d'huissier | Menu ou petit lien | Oui, sauf « Stage reached » et « Compliance » | **Très** (sa lettre) | 3 |
| CCJ | Menu | Oui | Plus tard, si ses cartes l'assignent | 3 |
| DEA | Menu | Le calcul oui, à qui ça s'applique non | Faible | 2 |
| Retenue council tax sur salaire (bas de la page DEA) | Par hasard | Oui | **Très** | 1 |
| Statute barred | Menu | Oui | Faible (dettes récentes) | 3 |
| Liens vers les conseillers gratuits | Partout, en texte | Oui | Très | 3 (jamais un vrai bouton sur l'accueil) |
| Breathing space | Lien dans un paragraphe | Non vu en détail | **Très** (stoppe l'huissier 60 jours) | 1 |

## 5. Enchaînement et navigation

- **Points positifs** : le fil d'Ariane (« Home / Bailiff fees »), le même gabarit sur toutes les pages (titre, promesse, « Independent site, not a government service », calculateur, bandeau jaune « Example for… »), et les liens de sortie en bas des calculateurs (« Can they take my wages instead? → », « If you cannot pay: bailiff fees → », « If a court claim arrives: CCJ → »). Ces liens enchaînent bien les situations.
- **Points négatifs** :
  - Chaque page a ses propres chiffres d'exemple (£18,000, £12,000, £16,000, £22,000, £2,500, £6,200…). Rien n'est repris d'une page à l'autre, donc je ressaisis tout à chaque fois.
  - Des calculateurs sont dupliqués dans d'autres pages (huissier dans CCJ, « writes off » dans DRO, council tax dans DEA). Ça brouille « où suis-je ».
  - « Checker » est en bas du menu.
  - L'accueil n'a pas d'entrée par situation (« I got a bailiff letter », « I got a court claim »). Je dois savoir le nom juridique de mon problème pour le trouver.

## 6. Difficultés classées

1. **Pas d'entrée « urgence » sur l'accueil (01-accueil-1 / 02-menu-1).**
   - Vécu : j'ai une lettre d'huissier, je vois un simulateur d'IVA, je risque de fermer en pensant que ce n'est pas pour moi.
   - Recommandation : sous le chapeau, une ligne de 3 boutons. Texte : « Got a letter? **Bailiffs** · **Court claim** · **Money taken from wages** ».

2. **Le gros chiffre d'exemple affiché avant l'explication (01-accueil-1).**
   - Vécu : « Money left each month after essentials £90 » apparaît en tête de carte, je crois que c'est calculé sur moi.
   - Recommandation : mettre le bandeau jaune au-dessus du champ, pas sous les champs. Texte : « These are example figures. Replace them with yours. »

3. **Erreur « 36 years » (01-accueil-suite6 et suite12).**
   - Vécu : « 12 months, payments up to 36 years » et « Spare income can be taken for up to 36 years ». Ça terrifie, et la carte du haut dit « payments up to 36 » sans unité. Je ne fais plus confiance aux chiffres.
   - Texte de remplacement : « 12 months; income payments for up to 36 months » et « Spare income can be taken for up to 36 months (3 years). »

4. **Résultat de l'accueil sans action ni explication (01-accueil-suite2-3).**
   - Vécu : la bankruptcy efface £14,760 et l'IVA £17,600, je ne comprends pas pourquoi. « Possible, check » ne dit pas quoi vérifier. Et pas de bouton juste après.
   - Recommandation : une ligne sous chaque montant et un vrai bouton. Textes : « Written off: £14,760 (your £3,240 of income payments go to creditors) » ; « Possible: creditors must vote yes; an adviser can tell you » ; bouton « Talk to a free adviser → ».

5. **Années affichées « 2,026 » et « 2,020 » (06-CCJ-1/suite1, 08-statute-1).**
   - Vécu : ça fait site cassé.
   - Recommandation : afficher l'année sans séparateur de milliers (« 2026 »).

6. **Frais d'huissier : stade par défaut et vocabulaire (05-bailiffs-1/suite1).**
   - Vécu : « They have visited » est pré-choisi et je n'ai reçu qu'une lettre. « Compliance » ne me dit rien.
   - Recommandation : options en langage courant. Texte : « Stage reached: I've only had a letter / They've come to my home / They've taken or sold goods » et « Letter fee (compliance stage) £79 ». Mettre en tête du résultat : « Check this against your letter. Contact an adviser now: a plan agreed at the letter stage avoids the £247 visit fee. »

7. **Ce qui me protège est enterré (01-accueil-suite8, 05-bailiffs-suite4, 07-DEA-suite5).**
   - Vécu : « breathing space », qui stoppe les huissiers 60 jours, est un simple lien dans un paragraphe. La retenue council tax sur salaire est cachée en bas de la page DWP.
   - Recommandation : encadré visible juste sous le calculateur d'huissier. Texte : « Can I pause this? A Breathing Space stops bailiffs and interest for 60 days. Ask a free adviser → ». Déplacer le calculateur council tax vers la page « Council tax arrears ».

8. **Incohérences d'exemples et de tableaux (03-DRO-suite6, 06-CCJ-suite3, 08-statute-suite3, 01-accueil-suite6).**
   - Vécu : trois jeux de chiffres sur la seule page DRO ; un deuxième calculateur huissier dans la page CCJ ; « Mortgage shortfall … Most unsecured debts: 12 years » ; deux lignes vides après « Protected trust deed » ; « five main routes » alors que le calculateur n'en montre que 4.
   - Recommandation : une seule simulation par page (les autres deviennent des liens), reprendre les chiffres saisis sur l'accueil, corriger le libellé en « Capital: 12 years » et supprimer les lignes vides.

## 7. À garder

- « Independent and free: no name, email or phone number asked » et « Published by Radif Partners, an independent publisher that sells no debt solution ». C'est rassurant immédiatement.
- L'avertissement « Firms that advertise "write off up to 80%" are paid by the solution they sell you; these three are not. »
- Le contrôle DRO avec 4 limites, chacune marquée « OK », plus « You appear to qualify » et « Find a free approved adviser → ». C'est le meilleur écran du site.
- « 37p in the £ » sur l'IVA.
- « Being £1 over one of them is enough to be refused. »
- « Do not pay or sign anything that admits it before checking » (statute barred) et « A court claim has a 14-day deadline to respond » (CCJ).
- Les exemples placés sous chaque champ (« Cards, loans, overdrafts, arrears, catalogues, buy now pay later. »).
- Les liens de suite de parcours (« Can they take my wages instead? → »).
- Le gabarit identique sur toutes les pages et le logo cohérent avec Google.

## 8. Notes

Clarté : 6/10
Facilité : 6/10
Utilité : 7/10

---
Non vérifié : les captures s'arrêtent au plafond de chaque page, donc le bas des pages longues et le contenu des questions dépliables ne sont pas jugés. Je n'ai fait aucun contrôle juridique (barèmes, seuils), seulement la cohérence interne des chiffres visibles.