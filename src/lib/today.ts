/** Date de Londres au moment du build. Les pages statiques calculent leurs exemples à cette date ;
 *  les composants la reçoivent en propriété et la corrigent après hydratation (RECETTE §17.5). */
const now = new Date();
export const BUILD_TODAY = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
/** Date du jour à Londres, lue dans le navigateur après le premier rendu seulement. */
export const londonToday = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/London', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
