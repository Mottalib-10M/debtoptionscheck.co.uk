# Test utilisateur : Chloe, 21 ans, étudiante et serveuse à Leeds, environ 3 000 £ de dettes, vient de recevoir une lettre d'une agence de recouvrement

J'ai lu les 56 captures dans l'ordre. Je n'ai ouvert aucun code ni aucun autre fichier.

## 1. Concept

**Au bout de 5 s (01-accueil-1).** Le logo bleu marine avec le « £ » est le même que l'icône vue sur Google, donc elle sait qu'elle est au bon endroit. Le titre « Debt options checker: which solutions are open to you? » et la phrase « see which debt solutions you qualify for, what each costs and how much it writes off » lui font penser : « je mets mes chiffres, ça me dit comment m'en sortir ». Le lien « letter from a lender or collector » décrit exactement sa situation. La phrase « Got a reminder letter? It is not bailiffs yet. » la calme tout de suite.

**Au bout de 2 min.** Elle a compris trois choses :
- Le site compare des solutions (DRO, DMP, IVA, bankruptcy) à partir de ses propres chiffres.
- Il est gratuit et indépendant : « no name, email or phone number asked ».
- Il l'envoie vers des conseillers gratuits (StepChange, National Debtline, MoneyHelper).

Bénéfice concret pour elle : elle découvre qu'un « Debt relief order » efface les dettes en 12 mois sans frais (« Debts wiped after 12 months, no fee »), et qu'une lettre d'agence de recouvrement, ce n'est pas encore des huissiers.

Le concept est clair. Il vise une personne surendettée en Angleterre ou au Pays de Galles, plutôt adulte installée : les exemples parlent de 12 000 £, de propriétaires, de voiture. Rien ne parle à une étudiante : prêt étudiant, bourse, téléphone.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : oui pour l'essentiel (le haut de chaque page, le gros résultat, les boutons vers un conseiller). Non pour tout ce qui se trouve sous le calculateur.**

Où ça décroche :
- **Le jargon juridique.** « SI 2024/626 », « Standard Financial Statement », « Common Financial Tool », « High Court (writ) », « form N245 », « written acknowledgment », « Total unsecured debts », « DWP taking money from wages (DEA) ».
- **Les formules.** « £247 + 7.5% above £1,900 », « 85% of your home's value minus what is secured on it ».
- **Le cas étudiant n'est jamais traité.** Faut-il compter son prêt étudiant dans les dettes ? Son prêt d'entretien (maintenance loan) dans les revenus ? Le site ne le dit pas.
- **Elle lit en diagonale.** Elle voit les grands mots en gras (« Debt relief order », « £79.00 », « Bankruptcy ») et pas les phrases qui les expliquent.

## 3. Parcours écran par écran

- **01-accueil-1 : compris.** Titre, promesse, liens « Already happening ». L'encadré jaune « These are example figures, not yours » est très clair.
- **01-accueil-suite1 : compris, avec une hésitation.** « Yours plus a partner's (not your parents' or housemates') » est parfait pour une colocation. En revanche, « Total debts (not your mortgage) » cite « overdrafts, buy now pay later » mais ne dit rien du prêt étudiant. Elle risque de l'ajouter, et le résultat devient faux. Le téléphone apparaît dans « Essential spending », alors que sa facture de téléphone impayée est une dette : léger trouble.
- **01-accueil-suite2 : coince un peu.** Le mot énorme « Debt relief order » arrive sans définition à côté. « In this example: Every limit is met. » Quelles limites ? Elle a vu « £75-a-month limit » plus haut, pas les autres. L'exemple est annoncé trois fois de suite (encadré jaune, « Example: someone… (not you) », « In this example ») : c'est lourd, mais elle ne peut pas se tromper.
- **01-accueil-suite3 : compris, et c'est l'écran le plus utile pour elle.** « Reminder text, email or letter? It is not bailiffs. Reply, ask for a payment plan or talk to a free adviser. » La carte DRO, « Written off: £12,000 », se lit en 2 secondes. Le DMP, « About 17 years (200 months) », fait peur, mais c'est honnête.
- **01-accueil-suite4 : coince.**
  - Carte IVA : « Written off: Too little left each month for an IVA ». Un libellé « Written off » suivi d'une phrase et pas d'un montant, c'est bizarre.
  - Les étiquettes « Not possible in this example » et « Last resort: talk to an adviser first » dépassent du bord de la carte (bug visuel).
  - Bankruptcy : « a few jobs are restricted » inquiète une étudiante qui pense à son futur métier.
- **01-accueil-suite5 : compris.** Le bloc « Next step: talk to a free adviser » avec trois gros boutons rouges est l'action évidente. « No sales, no commission » rassure.
- **01-accueil-suite6 / suite7 : compris mais long.** Le menu de liens en double puis « The five main debt solutions at a glance ». Contradiction relevée : « bankruptcy is not always the last resort », alors que la carte du dessus dit « Last resort ».
- **01-accueil-suite8 / suite9 : coince.** Tableau IVA : « Fees, around £5,000 », alors que la carte du checker disait « about £3,600 ». Elle ne sait plus quel chiffre croire. Le « Protected trust deed » (Écosse) ne la concerne pas. « Step 1 » est bourré de jargon (« Standard Financial Statement »).
- **01-accueil-suite10 / suite11 : compris.** Dettes prioritaires et non prioritaires : elle comprend que BNPL et découvert sont non prioritaires. Sa facture de téléphone n'est classée nulle part. Les trois cas types sont lisibles.
- **01-accueil-suite12 : compris.** Pas de difficulté.
- **02-menu-1 : compris, avec un manque.** Structure nette : « Ways out of debt » et « When lenders or the council act ». Mais aucune entrée ne correspond à « j'ai une lettre d'un agent de recouvrement ». « Debt write-off » est flou à côté de DRO, IVA, etc. « Check my debt options », tout en bas, fait doublon avec « Home ».
- **03-en-debt-relief-order-1 / suite1 : compris.** « Four limits… each one shows OK or over the limit. A DRO has no fee: it costs £0. » Très clair. Elle note pourtant deux choses :
  - Ici, on lui demande « Money left each month after essential bills » tout fait, alors que l'accueil le calculait à sa place.
  - L'exemple change : 40 £ ici, 60 £ sur l'accueil.

  « Count everything except fines, student loans and child maintenance » répond enfin à sa question sur le prêt étudiant… mais seulement sur cette page.
- **03-…-suite2 : compris.** « This example qualifies », puis quatre lignes « OK ». C'est limpide.
- **03-…-suite3 / suite4 : coince.** « Set by SI 2024/626 / SI 2021/673 » ne veut rien dire pour elle. Elle ignore ces lignes.
- **03-…-suite5 / suite6 : compris.** « How to apply » est bien. L'avertissement sur les firmes « write off up to 80% » la protège. « Minimal Asset Process » ne la concerne pas.
- **04-en-iva-1 à suite2 : compris globalement.** « Total unsecured debts » est du jargon. Le résultat « £13,800 » avec son explication en clair est bon.
- **04-en-iva-suite3 / suite4 : compris.** Le tableau à 12 000 £, « you pay £3,000 more than you owe », lui montre qu'un IVA n'est pas pour elle. En revanche, « Your home in an IVA » (règle des 85 %, remortgage) est incompréhensible et hors sujet pour elle.
- **04-en-iva-suite5 / suite6 : compris.** Pas de difficulté.
- **05-en-bailiffs-1 : compris, et c'est la phrase clé pour elle.** « Only a reminder, or a letter from a debt collection agency? Collectors are not bailiffs: there are no bailiff fees yet. » Mais cette phrase est en petit, sous un menu déroulant.
- **05-en-bailiffs-suite1 : inquiète.** Le scénario par défaut est « Only a bailiff letter so far ». Elle voit en gros « £79.00 » puis, en gras orange, « Do not ignore it: call a free adviser today. You do not have to let them in. A visit would add £247 or more. » Si elle lit en diagonale, elle croit que c'est son cas et elle panique.
- **05-…-suite2 à suite4 : coince.** « High Court (writ) » et « £247 + 7.5% above £1,900 » sont du chinois pour elle. L'explication (« on £3,000, it is 7.5% of £1,100 ») arrive après tous les tableaux.
- **05-…-suite5 / suite6 : compris.** « breathing space also stops enforcement for 60 days » est une bonne piste.
- **06-en-council-tax-arrears-1 à suite2 : compris.** « Pay this within 7 days… £210.00 » versus « If not paid: due in one go £1,260.00 » : l'enjeu saute aux yeux. Mais elle se demande si, étudiante, elle paie seulement la council tax. Rien n'en parle : l'encadré orange ne cite que « On a pension or benefits? ».
- **06-…-suite3 à suite6 : compris.** La suite « Reminder → Liability order → Bailiffs → Attachment of earnings » est bien expliquée en « What it means ».
- **07-en-ccj-1 / suite1 : compris.** « On the court letter (it may say N30 at the top) » l'aide à trouver le bon document. Le grand « 10 December 2026 » est sans ambiguïté. « If yes, no 8% judgment interest is added » est clair.
- **07-…-suite2 à suite6 : compris, sauf** « form N245 » et « certificate of satisfaction ». Ce dernier est quand même expliqué : « Proof you paid ».
- **08-en-statute-barred-debt-1 à suite2 : compris.** Elle comprend que ce n'est pas pour elle (dettes de moins de 6 ans). Risque pour une lectrice en diagonale : « Do not pay or sign anything » peut être lu comme un conseil général face à sa lettre d'agence.
- **08-…-suite3 à suite6 : compris.** « A phone call or an unsigned email does not restart the time limit » est clair. « Written acknowledgment » est du jargon.

## 4. Chaque fonction

| Fonction | Trouvée | Comprise | Utile pour elle | Évidence |
|---|---|---|---|---|
| Vérificateur des options (accueil) | Oui, tout de suite | Oui, sauf « Every limit is met » et la question du prêt étudiant | Très | 4/5 |
| « Not sure of your spending? Add it up line by line » | Oui | Oui (titre clair, pas ouvert) | Oui, pour une étudiante qui ne connaît pas son budget | 3/5 |
| Cartes des solutions (étiquettes Open / Possible / Not possible) | Oui | Oui | Très | 4/5 |
| Boutons conseillers gratuits | Oui | Oui | Essentiel | 5/5 |
| Menu ☰ | Oui | Oui | Moyen : pas d'entrée « lettre d'agence de recouvrement » | 4/5 |
| Vérificateur DRO | Oui (menu) | Oui | Très (c'est probablement sa solution) | 4/5 |
| Calculateur IVA | Oui | En partie (« unsecured », section maison) | Faible pour elle | 3/5 |
| Calculateur des frais d'huissier | Oui | En partie | Utile surtout pour la phrase « Collectors are not bailiffs » | 3/5 |
| Arriérés de council tax | Oui | Oui | Incertain (statut étudiant non traité) | 3/5 |
| CCJ | Oui | Oui | Préventif | 4/5 |
| Dettes prescrites (statute barred) | Oui | Oui | Pas pour elle | 4/5 |
| FAQ dépliables, « Related calculators » | Oui | Oui | Moyen | 4/5 |

## 5. Enchaînement et navigation

- **Le gabarit est identique sur chaque page**, et c'est rassurant : fil d'Ariane, titre-question, mention « Independent site, not a government service », calculateur pré-rempli, encadré jaune d'exemple, gros résultat, lien d'action, texte, encadré « Free, confidential help », sources, FAQ, « Related calculators ».
- **Les liens de sortie sont bien pensés** : « If you cannot pay: breathing space and free advice → », « If a court claim arrives: CCJ → », « Compare every debt solution on your figures → ».
- **Défaut : pas d'entrée pour sa situation.** L'accueil a le lien « letter from a lender or collector », mais aucune page du menu ne s'appelle ainsi. Pour son cas exact, elle doit deviner que c'est sous « Bailiff fees » ou « Breathing space ».
- **Les exemples changent d'une page à l'autre** : 12 000 £ et 60 £ sur l'accueil, 12 000 £ et 40 £ sur la page DRO, 22 000 £ sur la page IVA. Elle ne sait pas si ses chiffres saisis la suivent d'une page à l'autre.
- **Les pages sont longues.** Sous le résultat, c'est un mur de texte et de tableaux qu'elle ne lira pas.

## 6. Difficultés classées

1. **Prêt étudiant et revenus étudiants absents de l'accueil (01-accueil-1 / suite1).**
   - Vécu : elle ajoute peut-être son prêt étudiant dans « Total debts » et obtient « DRO not possible ». Ou elle ne sait pas si son maintenance loan compte comme revenu.
   - Recommandation : reprendre sur l'accueil la consigne de la page DRO.
     - Sous « Total debts » : « Cards, loans, overdrafts, buy now pay later, phone bills and arrears. Do not include student loans, fines or child maintenance. »
     - Sous « Household income » : ajouter une ligne « Students: » qui dit clairement si la bourse ou le maintenance loan compte.

2. **Son cas (lettre d'agence de recouvrement) n'a pas de point d'entrée dans le menu (02-menu-1).**
   - Vécu : elle cherche « debt collector » et ne le trouve pas. La phrase rassurante est cachée en petit sur la page « Bailiff fees ».
   - Recommandation : une entrée en tête du menu, « Letter from a debt collector: what it means ». Elle redirigerait vers la bonne page ou la bonne section.

3. **Le scénario par défaut de la page huissiers fait peur (05-en-bailiffs-suite1).**
   - Vécu : « £79.00 » et « Do not ignore it… A visit would add £247 or more » en gras ; elle croit que c'est son cas.
   - Recommandation : mettre en premier choix du menu déroulant « Only a letter from a debt collector (not bailiffs) », avec un résultat « £0 bailiff fees: collectors cannot add these ». Remonter aussi la phrase « Collectors are not bailiffs » au-dessus du formulaire.

4. **Contradictions de chiffres et de messages (01-accueil-suite4 / suite7 / suite8).**
   - Vécu : la carte IVA annonce « about £3,600 » de frais, le tableau « around £5,000 ». La carte Bankruptcy dit « Last resort », le texte dit « bankruptcy is not always the last resort ». Elle doute de tout.
   - Recommandation : un seul chiffre de frais IVA, ou une explication de l'écart (« £3,600 for your payment; around £5,000 on average »). Remplacer l'étiquette par « Serious step: talk to an adviser first ».

5. **Le gros résultat ne dit pas ce que c'est (01-accueil-suite2).**
   - Vécu : « Debt relief order » en énorme, puis « Every limit is met ». Elle ne sait ni ce qu'est un DRO, ni de quelles limites on parle.
   - Recommandation, texte de remplacement sous le titre : « Your debts wiped after 12 months, free. You meet all 4 conditions (debts, money left, savings, car). »

6. **Le jargon sous les calculateurs (03-suite3, 04-en-iva-1, 01-accueil-suite9, 05-suite2, 07-suite4, 08-suite4, menu « DEA »).**
   - Recommandation, remplacements :
     - « Set by SI 2024/626 » → « Set by law (SI 2024/626) ».
     - « Total unsecured debts » → « Total debts (cards, loans, overdrafts; not your mortgage) ».
     - « High Court (writ) » → « High Court bailiffs (bigger debts) ».
     - « written acknowledgment » → « a signed letter or form saying you owe it ».
     - « DWP taking money from wages (DEA) » → « Benefits office taking money from your wages ».

7. **Les étiquettes qui débordent de la carte (01-accueil-suite4).**
   - Vécu : « Not possible in this example » et « Last resort: talk to an adviser first » sortent du cadre. Ça fait « site cassé » et ça fait perdre de la confiance.
   - Recommandation : faire passer l'étiquette sous le titre sur mobile.

8. **Sa facture de téléphone et la council tax étudiante ne sont traitées nulle part (01-accueil-suite10 / suite11, 06-…-suite1).**
   - Vécu : le téléphone n'est ni dans la liste prioritaire ni dans la liste non prioritaire. Sur la page council tax, seul « On a pension or benefits? » est évoqué.
   - Recommandation :
     - Ajouter « phone and broadband bills » à la liste « non-priority debts ».
     - Sur la page council tax, ajouter : « Full-time student? Ask your council whether you have to pay at all. »

## 7. À garder

- « Got a reminder letter? It is not bailiffs yet. » et « Reminder text, email or letter? It is not bailiffs. » : la meilleure phrase du site pour elle.
- « Collectors are not bailiffs: there are no bailiff fees yet. » (à remonter).
- « Free and independent… no name, email or phone number asked. » et « No sales, no commission ».
- L'encadré jaune « These are example figures, not yours — change any figure to see your own result ».
- Les cartes avec Cost / Length / Written off et les étiquettes colorées.
- « Yours plus a partner's (not your parents' or housemates') ».
- Les trois gros boutons rouges vers les conseillers gratuits.
- L'avertissement contre les firmes « write off up to 80% ».
- Le résultat DRO en quatre lignes « OK ».
- La phrase IVA « you pay £3,000 more than you owe ».
- La CCJ : « it may say N30 at the top ».
- Le gabarit identique d'une page à l'autre.

## 8. Notes

Clarté : 7/10
Facilité : 7/10
Utilité : 8/10

---
Non vérifié : les pages que le parcours n'a pas ouvertes (le lien « letter from a lender or collector », Breathing space, DMP), le contenu des FAQ et des blocs dépliables, et le comportement quand on saisit d'autres chiffres.