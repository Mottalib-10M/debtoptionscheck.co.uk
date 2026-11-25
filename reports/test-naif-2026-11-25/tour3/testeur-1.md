# Test persona : Tracy, 44 ans, caissière à Derby, environ 18 000 £ de cartes et de prêts

Base : les 57 captures, ouvertes dans l'ordre. Je n'ai lu ni `parcours.txt`, ni le code, ni le web.

## 1. Concept

**Après 5 secondes.** Le titre « Debt options checker: which solutions are open to you? » correspond exactement au résultat Google (« Debt options UK 2026 ») et le logo carré bleu marine avec un « £ » est le même. Tracy sait qu'elle est au bon endroit. Elle comprend : « je mets mes dettes et mon budget, le site me dit ce que je peux faire ». La phrase « Free and independent: no name, email or phone number asked » la rassure tout de suite. Elle a peur de se faire appeler par une société de rachat de crédit, et cette peur tombe.

**Après 2 minutes.** Elle a compris que le site compare 4 solutions : DRO, DMP, IVA et Bankruptcy. Pour chacune, il montre si elle y a droit, le coût, la durée et la part de dette effacée. Il l'envoie ensuite vers un conseiller gratuit. Elle voit aussi des pages pour les urgences : huissiers, council tax, jugement, vieille dette.

Le bénéfice concret est double. Elle sait quelles solutions sont ouvertes ou fermées avec ses chiffres. Et elle a un vrai numéro de conseiller gratuit, au lieu d'une pub « write off 80% ».

**Ce qu'elle n'obtient pas : une conclusion.** Elle finit avec deux « Not for you » et deux « Possible: ask an adviser ». Les deux options possibles lui font peur : rembourser pendant « About 17 years (200 months) », ou la faillite. Il manque une phrase du type « Pour vous, la piste la plus probable est… ».

**Pour qui ?** Pour un ménage endetté en Angleterre ou au pays de Galles, sans aucune connaissance du sujet. C'est clair pour elle, à condition de ne pas descendre dans les longs textes.

## 2. Tout le monde peut-il comprendre ?

**Verdict : oui pour le haut de chaque page (formulaire et résultat), non pour le reste.**

Où ça décroche :
- **Le vocabulaire :** « surplus », « assets », « equity », « insolvency practitioner », « 37p in the £ », « liability order », « Attachment of earnings », « Compliance », « High Court (writ) », « form N30 », « N245 », « Certificate of cancellation or satisfaction », « date of default », « SI 2024/626 ».
- **Les murs de texte** sous l'outil de l'accueil : « Step 1: work out your surplus » fait 10 lignes, et il y a un paragraphe sur l'IVA avec « 85% of its value minus the mortgage ». Tracy ne les lit pas.
- **Les résultats qui se contredisent en apparence**, détaillés en section 6.

## 3. Parcours écran par écran

- **`01-accueil-1` : compris.** Titre clair, la promesse « what each costs and how much it writes off » parle. Les raccourcis « Right now: bailiffs · council tax · old debt chased · court claim · wages taken » sont très bons. Ce qui coince : la barre « Example: money left each month £90 » arrive avant toute explication. Tracy se demande « 90 £ de quoi ? Ce sont mes chiffres ? ». Le bandeau jaune « These are example figures, not yours » corrige juste en dessous, mais elle doit lire deux encadrés avant le premier champ.
- **`suite1` : compris.** Les champs sont simples, avec de bonnes aides (« Wages, benefits, pensions, maintenance received. », « Rent or mortgage, council tax, energy, food, travel, phone. »). Ce qui coince : le mot « Example » apparaît trois fois de plus (« Example for £18,000… », « Example: money left each month », « The example household is shown below »). C'est lourd, mais elle a bien compris qu'il faut changer les chiffres.
- **`suite2` : coince.** La fiche DRO affiche « Not for you » à côté de « Debts wiped after 12 months, no fee ». Elle lit d'abord « effacé, gratuit », puis « Not possible for you ». Déception. La phrase utile est cachée au milieu : « £15 a month over the £75 limit… small changes can open this free route ». Pour elle, c'est la meilleure nouvelle de la page, et elle est en petit dans une fiche marquée « Not for you ». La fiche DMP affiche « Possible: ask an adviser » avec « About 17 years (200 months) ». Elle se dit : « 17 ans ?! C'est ça, possible ? »
- **`suite3` : compris mais inquiet.** La fiche IVA (« Not for you ») est claire : « fees of about £5,000 would take most of your payments ». La fiche Bankruptcy (« Possible ») lui fait peur : « what you own of value can be sold ». Le « (a modest car needed for work is usually kept) » la rassure à moitié. « Written off: About £14,760. You may also pay up to £3,240 » : elle comprend, mais se demande si c'est vraiment conseillé.
- **`suite4` : compris, c'est le point fort.** « Next step: talk to a free adviser… No sales, no commission. » Les trois gros boutons rouges StepChange, National Debtline et MoneyHelper sont évidents. Le lien « breathing space (pauses action for 60 days) » est clair et rassurant.
- **`suite5` à `suite12` : décroche.** Elle tombe sur un long article. Le tableau « The five main debt solutions at a glance » contient une 5e ligne, « Protected trust deed », qui ne la concerne pas (Scotland). Les sections « Step 1/2/3 » sont des blocs de texte. Seule la liste des « priority debts » (« Rent and mortgage arrears: you could lose your home ») est lisible et utile. Elle risque de rater cette notion importante, parce qu'elle arrive bien après les résultats.
- **`02-menu-1` : compris.** Deux groupes nets : « Debt solutions » et « When lenders act ». Ce qui coince : « Check my debt options », l'outil principal, est tout en bas. « DWP taking money from wages (DEA) », « Charging order » et « Debt write-off » sont flous. « Debt write-off » est-il une 5e solution ?
- **`03-debt-relief-order` : compris.** C'est l'écran le plus clair du site. « Four limits decide… each one shows OK or over the limit. A DRO has no fee: it costs £0. » Le résultat « You appear to qualify » est suivi de quatre lignes « OK ». Très lisible. Ce qui coince : les exemples ne sont plus les mêmes (12 000 £ et 40 £ ici, contre 18 000 £ et 90 £ à l'accueil), donc elle doit tout retaper. Le libellé change aussi : « Money left each month after essential bills » ici, contre revenu moins dépenses à l'accueil. Le tableau « Set by SI 2024/626 » ne lui parle pas.
- **`04-iva` : coince.** Le gros chiffre « Written off at the end, if creditors accept £13,800 » donne envie. Mais l'accueil lui avait dit « IVA: Not for you ». Elle ne voit pas que c'est parce que les exemples diffèrent (220 £ par mois ici). « Creditors receive £8,200 (37p in the £) » : le « 37p in the £ » ne lui parle pas. Le tableau « Debts: £12,000 → Paid in £15,000 … Written off £2,000 » la sidère : payer 15 000 £ pour une dette de 12 000 £ ? La phrase qui l'explique (« Below a certain level… an IVA only adds fees ») est au-dessus, dans un paragraphe. L'encart « Many IVA firms advertise on search engines and pay for leads » est très utile.
- **`05-bailiffs` : compris.** « £79.00 » en gros, « Check this against your letter », « a visit would add £247 or more. A breathing space pauses bailiffs for 60 days. » C'est concret et ça pousse à agir. Ce qui coince : le tableau « Compliance / Enforcement (1st visit) / High Court (writ) » est du jargon, et « 7.5% above £1,900 » se lit mal. « Who can be protected » est précieux mais placé tard.
- **`06-council-tax-arrears` : compris en partie.** Le chiffre affiché en gros est le plus effrayant : « £1,260.00 » dû en une fois. L'action qui la sauve, « To pay within the reminder to keep instalments £210.00 », est en petit en dessous. Le texte orange contient « liability order ». Le « What happens, step by step » est bien découpé, mais « Attachment of earnings » n'est pas traduit dans le titre.
- **`07-ccj` : compris.** « Pay in full by this date to have it removed: 10 December 2026 » est clair. Ce qui coince : saisir le jour, puis le mois, puis l'année dans trois champs ; « (form N30) » ; « Certificate of cancellation or satisfaction: £19 ». Le lien sous le résultat, « If you cannot pay: bailiff fees → », est anxiogène : elle ne peut pas payer, et on lui montre les huissiers au lieu de l'aide. Le style change aussi : tableaux à en-têtes « WHAT / DATE », alors que les autres pages utilisent des fiches.
- **`08-statute-barred-debt` : compris.** « Do not pay or sign anything until you have checked the date below » est clair, protecteur et prioritaire. Le sous-titre « when is an old debt too old? » traduit bien le terme « statute barred ». Le résultat « Statute barred since about 1 March 2026 » plus l'avertissement orange sont parfaits. Ce qui coince un peu : « date of default », et le tableau des lois.

## 4. Chaque fonction

| Fonction | Trouvée | Comprise | Utile | Évidence /5 |
|---|---|---|---|---|
| Vérificateur des options (accueil) | Oui, tout de suite | En partie (pas de conclusion) | Très | 4 |
| Liens d'urgence « Right now: … » | Oui | Oui | Très | 5 |
| Boutons conseiller gratuit | Oui | Oui | Très | 5 |
| Menu ☰ | Oui | Oui, sauf quelques intitulés | Oui | 4 |
| Test DRO (4 limites OK / pas OK) | Par le menu | Oui | Très | 5 |
| Calculateur IVA | Par le menu | En partie (« 37p in the £ ») | Moyen pour elle | 3 |
| Frais d'huissier | Par l'accueil et le menu | Oui | Oui si courrier reçu | 4 |
| Arriérés de council tax | Par l'accueil et le menu | Oui, chiffre clé mal hiérarchisé | Oui | 3 |
| CCJ | Par le menu | Oui | Si jugement reçu | 4 |
| Vieille dette (statute barred) | Par l'accueil (« old debt chased ») | Oui | Très protecteur | 4 |
| FAQ « Questions people ask » | Oui, en bas | Oui (« Tap a question ») | Correct | 4 |
| « Related calculators » | Oui, en bas | Oui | Bon pour la navigation | 4 |

## 5. Enchaînement et navigation

- **Points positifs :** fil d'Ariane « Home / … » partout. Même structure sur chaque page : titre, une phrase, formulaire, résultat, lien suivant, texte. Liens croisés utiles, comme « Compare every debt solution on your figures → » ou « Bailiff fees calculator → ». Mêmes trois conseillers sur chaque page.
- **Points faibles :**
  - Les chiffres d'exemple changent à chaque page (18 000, 12 000, 22 000 £). Elle doit retaper ses données, et les résultats semblent se contredire (IVA « Not for you » d'un côté, « £13,800 written off » de l'autre).
  - Le même concept porte cinq noms : « money left each month », « surplus », « Left over », « spare », « Monthly payment you can afford ».
  - Les liens placés sous les résultats ne vont pas toujours vers l'aide (« If you cannot pay: bailiff fees »).
  - « Check my debt options » est caché en bas du menu.

## 6. Difficultés classées

1. **Accueil `suite2`/`suite3` : aucune conclusion.** Elle voit deux « Possible » qui font peur (17 ans, faillite) et ne sait pas quoi en retenir. Recommandation : ajouter une ligne de synthèse en tête des résultats, par exemple « Closest option for you: a debt relief order. You are £15 a month over the limit: a free adviser can check if your budget brings you under it. »
2. **Fiche DRO « Not for you » qui commence par « Debts wiped after 12 months, no fee ».** Effet douche froide, et la bonne nouvelle se perd. Recommandation : un badge intermédiaire « Just over the limit » et la phrase utile en premier : « £15 a month over the limit: an adviser may get you under it. »
3. **Exemples différents d'une page à l'autre.** Les résultats semblent incohérents et il faut tout retaper. Recommandation : reprendre les chiffres saisis sur l'accueil, ou au moins les mêmes exemples (18 000 £ et 90 £) partout.
4. **DMP « Possible » à 17 ans.** Le mot « Possible » rassure, la durée affole. Recommandation : badge « Possible but very long », avec le texte « Would take about 17 years: ask an adviser about faster routes. »
5. **Jargon dans les résultats :** « 37p in the £ », « liability order », « Compliance », « surplus », « form N30 », « Certificate of cancellation or satisfaction ». Remplacements :
   - « Creditors get back £8,200 (about a third of what you owe) »
   - « a court order letting the council collect »
   - « First letter »
   - « money left over »
   - « the court letter (it may say N30 at the top) »
   - « Proof you paid: £19 from the court »
6. **Council tax : le chiffre effrayant est en gros, l'action en petit.** Recommandation : mettre en gros « Pay £210 within 7 days to keep your instalments », et en dessous « If not, £1,260 falls due at once ».
7. **Un seul concept, cinq mots.** Elle croit que ce sont des choses différentes. Recommandation : un seul libellé partout, « Money left each month », et « surplus » uniquement entre parenthèses la première fois.
8. **Murs de texte sous l'outil de l'accueil (`suite5` à `suite12`).** La notion de « priority debts » (risque de perdre son logement) passe à la trappe. Recommandation : remonter juste sous les résultats un encadré court, par exemple « Pay these first: rent or mortgage, council tax, energy, court fines. »

## 7. À garder

- « Free and independent: no name, email or phone number asked. »
- Les raccourcis « Right now: bailiffs · council tax · old debt chased · court claim · wages taken ».
- Les bandeaux jaunes « change any figure to see your own result ».
- Sur chaque fiche, une ligne fixe « Cost · Length · Written off ».
- Les quatre « OK » ligne par ligne de la page DRO.
- Les trois boutons rouges vers les conseillers gratuits, et « No sales, no commission ».
- L'avertissement « Firms that advertise "write off up to 80%" are paid by the solution they sell you ».
- « Do not pay or sign anything until you have checked the date below ».
- « Check this against your letter » et « A breathing space pauses bailiffs for 60 days ».
- Les sous-titres qui traduisent le jargon : « IVA (5-year deal with lenders) », « when is an old debt too old? ».

## 8. Notes

Clarté : 6/10
Facilité : 7/10
Utilité : 8/10

Limite du test : il porte uniquement sur des captures statiques. Je n'ai pas pu vérifier si les chiffres saisis sur l'accueil passent aux autres pages, ni ce que contiennent les questions de la FAQ et les « Show the whole paragraph » repliés.