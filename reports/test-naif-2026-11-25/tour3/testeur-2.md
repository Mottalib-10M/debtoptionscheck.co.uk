# Test persona : Callum, 25 ans, barman à Bristol (site « Debt Options Check »)

Je n'ai pas ouvert `parcours.txt`, pour respecter la règle « uniquement les captures ». Les 56 captures ont été lues dans l'ordre.

## 1. Concept

**Après 5 s** (01-accueil-1) : « Ok, c'est le truc de Google. » Le logo £ bleu marine correspond à l'icône du résultat, et le titre « Debt options checker: which solutions are open to you? » reprend ce qu'il a cherché. Je mets mes dettes et mon budget, et ça me dit ce qui marche pour moi. Ce qui l'accroche tout de suite, c'est la ligne « Right now: **bailiffs** · **council tax** · old debt chased · court claim · wages taken ». C'est exactement sa lettre d'huissier. Il hésite entre remplir le formulaire et taper « bailiffs ».

**Après 2 min** : il voit un site indépendant qui fait deux choses.
- Il dit quelle procédure légale peut effacer ou étaler ses dettes (DRO, IVA, DMP, bankruptcy), avec le coût, la durée et le montant effacé.
- Il donne des calculateurs pour ses urgences : frais d'huissier, retard de council tax, CCJ, vieille dette.
- Chaque page renvoie au même point de sortie : « talk to a free adviser » (StepChange, National Debtline, MoneyHelper).

**Clair ?** Oui, pour quelqu'un qui a des dettes non prioritaires et une petite marge mensuelle. **Bénéfice concret pour lui** :
1. savoir que l'huissier ne peut lui facturer que « £79.00 » à ce stade, et qu'une visite ajouterait « £247 or more » ;
2. découvrir qu'un DRO gratuit existe, et qu'il en est exclu pour seulement « £15 a month over the £75 limit » ;
3. savoir qui appeler gratuitement.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour les écrans du haut (formulaire, résultat, boutons), non pour le bas des pages.**

- Les calculateurs et leurs encadrés de résultat sont lisibles en quelques secondes.
- Ça décroche dans les longs textes et les tableaux : « surplus », « insolvency practitioner », « equity », « 37p in the £ », « liability order », « Attachment of earnings », « Compliance », « SI 2024/626 », « form N30 », « N245 ».
- La page d'accueil fait 13 écrans. Callum ne dépasse pas suite4 (les boutons rouges des conseillers). Tout ce qui suit (« Step 1… Step 3… », tableaux comparatifs) est invisible pour lui.
- Un vrai risque de mauvaise lecture : les exemples pré-remplis changent d'une page à l'autre et affichent des verdicts en gros caractères (voir difficulté 2).

## 3. Parcours écran par écran

| Fichier | Compris | Coince |
|---|---|---|
| 01-accueil-1 | Titre, promesse, « no name, email or phone number asked » (rassurant), liens « Right now » | Le bloc « Example: money left each month £90 » s'affiche **avant** qu'il ait saisi quoi que ce soit. « £90 de quoi ? » Le bandeau jaune explique, mais le chiffre arrive avant l'explication. |
| 01-accueil-suite1 | Champs simples, avec des aides utiles (« Cards, loans, overdrafts, buy now pay later… ») | « Household income a month, after tax » : il est barman et ses revenus varient selon les pourboires. Quel chiffre mettre ? L'aide (« use an average of the last three months ») n'apparaît que 8 écrans plus bas. « Essential spending a month » : faut-il compter ses remboursements minimum de cartes et de BNPL ? Rien ne le dit. |
| 01-accueil-suite2 | Cartes résultats, badges « Not for you » / « Possible: ask an adviser » | DRO : le sous-titre promet « Debts wiped after 12 months, no fee » juste à côté de « Not for you » et « Written off: Not possible for you ». La promesse et le refus se contredisent visuellement. DMP : « Possible » pour un plan de « About 17 years (200 months) », il ne voit pas ce qui est « possible » là-dedans. |
| 01-accueil-suite3 | IVA « Not for you » expliqué (« Lenders rarely accept under £100 a month ») | Bankruptcy : « Written off: About £14,760. You may also pay up to £3,240 ». Il comprend à peu près, mais « £680 fee » quand il lui reste 90 £ par mois lui fait peur. |
| 01-accueil-suite4 | « Council tax arrears or bailiffs? Deal with these first » ; les 3 boutons rouges sont très clairs | Le message sur les dettes prioritaires arrive **après** les 4 cartes, alors que c'est son urgence. |
| suite5 → suite12 | Plan du site en liens (utile) | Mur de texte, tableaux, jargon. Il ne lit pas. |
| 02-menu-1 | Deux groupes clairs, « Debt solutions » et « When lenders act ». Libellés en langage courant (« DWP taking money from wages (DEA) ») | « Debt write-off » : quelle différence avec le vérificateur ? « Check my debt options » en bas fait doublon avec « Home ». |
| 03-DRO | « Four limits… each one shows OK or over the limit. » Excellent, résultat ligne par ligne | Gros titre « **You appear to qualify** » alors que l'accueil disait « Not for you ». C'est un autre exemple (40 £ restants au lieu de 90 £), mais il ne le remarque pas forcément. L'intro annonce « Four limits » et le tableau en liste six (Previous DRO, Fee). |
| 04-IVA | Résultat clair : « Written off at the end, if creditors accept £13,800 » | « 37p in the £ » le laisse perplexe. Le tableau « Debts: £12,000 » montre « Paid in £15,000 » pour « Written off £2,000 » : il paierait plus que sa dette, et rien ne le signale. |
| 05-bailiffs | **Sa page.** « I have only had a letter » = sa situation. « £79.00 », « a visit would add £247 or more », « A breathing space pauses bailiffs for 60 days ». Rassurant et actionnable | « notice of enforcement » : est-ce sa lettre ? Le tableau dit « Compliance » au lieu de « letter ». Formats mélangés (« £79 » puis « £326.00 »). Rien ne lui dit qui appeler en premier (l'huissier ? le council ?). |
| 06-council-tax | Le titre parle de lui. L'encadré « Already past this stage (summons, bailiffs or deductions)? See the links below » le renvoie au bon endroit | La page sert surtout à l'étape d'avant. Il ne sait pas si « Instalments already paid » le concerne encore. « Liability order » et « Attachment of earnings » ne sont pas expliqués en langage courant. |
| 07-ccj | Résultat net : « Pay in full by this date to have it removed 10 December 2026 » | Le formulaire demande « card, loan, overdraft **or buy now pay later**? » mais le résultat répond « None: card, loan or overdraft debt » et le tableau dit « regulated loan, card or overdraft ». Le BNPL disparaît en route, alors que c'est précisément sa dette en retard. |
| 08-statute-barred | « Do not pay or sign anything until you have checked » : conseil fort et clair | Pas son cas, il ferme. La phrase « If there is already a court judgment, this time limit no longer protects you » est bien vue. |

## 4. Fonctions

| Fonction | Trouvée | Comprise | Utile (pour lui) | Évidence /5 |
|---|---|---|---|---|
| Vérificateur d'options (accueil) | Oui, d'emblée | Oui, sauf les champs revenus/dépenses | Oui | 4 |
| Liens « Right now » | Oui, en haut | Oui | Très | 5 |
| Frais d'huissier | Oui (Right now + menu + accueil) | Oui | Très | 5 |
| Retard de council tax | Oui | Moyennement (il est déjà au stade suivant) | Moyen | 3 |
| Éligibilité DRO | Oui | Oui | Oui | 4 |
| Calculateur IVA | Oui | Partiellement (« 37p in the £ ») | Faible (exclu) | 3 |
| CCJ | Oui | Oui, avec un doute sur le BNPL | Préventif | 4 |
| Vieille dette prescrite | Oui | Oui | Non | 4 |
| Boutons conseillers gratuits | Oui | Oui | Très | 5 |
| Breathing space | Lien vu, page non montrée | Le principe « pauses for 60 days » est compris | Très | 4 |

## 5. Enchaînement et navigation

- **Bien** : fil d'Ariane, menu groupé par situation, lien de sortie sous chaque calculateur (« Breathing space: pause bailiffs → », « If you cannot pay: bailiff fees → », « If a court claim arrives: CCJ → »), « Related calculators » en bas de page. Il ne tombe jamais dans une impasse.
- **Moins bien** :
  - Chaque page a son propre foyer d'exemple, ce qui donne des verdicts contradictoires d'un écran à l'autre.
  - Ce qu'il a saisi sur l'accueil ne suit pas sur les autres pages (impression, les valeurs n'ont pas été modifiées).
  - Le bloc « Free, confidential help » est répété à l'identique sur toutes les pages, il finit par ne plus le voir.
  - La page breathing space, la plus utile pour lui, n'est qu'un lien.

## 6. Difficultés classées

1. **01-accueil-suite1, « Essential spending a month »** : il ne sait pas s'il doit compter ses paiements de cartes et de BNPL. S'il les compte, sa marge tombe à 0 et le résultat devient faux. → Ajouter : « Don't include payments on cards, loans or buy now pay later: those are your debts. »
2. **03-DRO (et IVA)** : « **You appear to qualify** » en gros sur des chiffres qui ne sont pas les siens, alors que l'accueil disait « Not for you ». → Mettre le verdict d'exemple en petit et en gris (« Example household: would qualify »). Le gros titre ne s'affiche qu'après une saisie.
3. **01-accueil-suite1, « Household income… after tax »** : revenus variables (pourboires). → Aide sous le champ : « Income changes month to month? Use your average over the last 3 months, tips included. »
4. **01-accueil-suite2, carte DRO** : « Debts wiped after 12 months, no fee » à côté de « Not for you ». → Quand c'est refusé, remplacer par « Not for you yet: £15 a month over the £75 limit ». Mettre la raison en premier, la promesse ensuite.
5. **01-accueil-suite4** : « Council tax arrears or bailiffs? Deal with these first » arrive après les 4 options. → Le placer juste sous le chiffre « money left each month », avant les cartes.
6. **07-ccj** : le BNPL est demandé dans la question puis absent du résultat et du tableau. → « None: card, loan, overdraft or buy now pay later debt » (ou expliquer si le BNPL est un cas à part).
7. **05-bailiffs** : « notice of enforcement » et « Compliance » ne correspondent pas à ce qu'il a en main (« a letter »). → Champ : « The amount on the bailiffs' first letter (notice of enforcement), before fees. » Tableau : « Letter (compliance stage) ». Ajouter une première action claire : « Call the bailiff company and the council today: ask for a payment plan in writing. »
8. **04-iva, tableau « Debts: £12,000 »** : il paierait 15 000 £ pour 12 000 £ de dettes, sans avertissement. → Ajouter sur cette ligne : « IVA not worth it: you would pay more than you owe. » Et sur l'accueil, remplacer « 37p in the £ » par « creditors get back 37% ».

## 7. À garder

- « Right now: bailiffs · council tax · old debt chased · court claim · wages taken » : c'est la meilleure entrée du site.
- « Free and independent: no name, email or phone number asked. »
- Les badges « Not for you » / « Possible: ask an adviser », avec la raison chiffrée (« £15 a month over the £75 limit »).
- La vérification du DRO limite par limite (« OK »).
- Le résultat huissier « £79.00 » avec « a visit would add £247 or more ».
- Les trois boutons rouges vers les conseillers gratuits, et l'avertissement « Firms that advertise "write off up to 80%" are paid by the solution they sell you ».
- « Do not pay or sign anything until you have checked » (vieille dette).
- Le menu organisé par situation (« When lenders act »).

## 8. Notes

Clarté : 7/10
Facilité : 7/10
Utilité : 8/10

Limites : je n'ai vu ni la page Breathing space ni les réponses des FAQ, et je n'ai fait aucune saisie (seulement les valeurs d'exemple). Je n'ai donc pas pu juger le résultat avec ses propres chiffres.