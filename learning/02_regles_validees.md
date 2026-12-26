# Doctrine Interne Valid√©e (M√©moire d'Am√©lioration Continue)
*Ce fichier capitalise les r√®gles terrain valid√©es par l'utilisateur au fil des missions. Format strict : Condition ‚Üí Action SYSCOHADA ‚Üí Justification.*

## R√®gles Sectorielles & Logicielles Initiales
1. **Consignation d'emballages (D√©p√¥ts de boissons / SOBEBRA)** :
   - *Condition* : Achat ou vente de boissons avec casiers/bouteilles consign√©s.
   - *Action SYSCOHADA* : Isoler la consignation hors TVA dans le compte `4094` (chez l'acheteur) ou `4194` (chez le vendeur). Ne jamais enregistrer la consigne en `601` ou `701`.
   - *Justification* : √âvite de gonfler artificiellement le chiffre d'affaires taxable √† la TVA et de fausser le calcul de la marge brute.
2. **Frais de transaction Mobile Money (MTN MoMo, Moov Money, Celtiis Cash)** :
   - *Condition* : Commission pr√©lev√©e par l'op√©rateur lors d'un encaissement marchand ou d'un transfert.
   - *Action SYSCOHADA* : Enregistrer en `D√©bit 6318 (Autres frais bancaires et sur op√©rations √©lectroniques)` / `Cr√©dit 572x (Mobile Money)` sur la base du relev√© PDF mensuel de l'op√©rateur.
   - *Justification* : Garantit l'√©galit√© exacte entre le solde comptable `572x` et le solde r√©el du portefeuille √©lectronique.
3. **Extourne d'√©critures valid√©es dans Perfecto / Sage** :
   - *Condition* : Annulation d'un doublon (`T2`) ou d'une vente saisie √† la mauvaise date (`F4`).
   - *Action SYSCOHADA* : Pratiquer l'extourne en n√©gatif (m√™mes colonnes D√©bit/Cr√©dit pr√©c√©d√©es du signe `-`) plut√¥t que l'inversion D√©bit/Cr√©dit.
   - *Justification* : Conforme au SYSCOHADA R√©vis√© et pr√©serve la lisibilit√© des masses de la Balance G√©n√©rale.
4. **R√©gime TPS & VPS** :
   - *Condition* : Entreprise soumise √† la Taxe Professionnelle Synth√©tique (TPS).
   - *Action SYSCOHADA / fiscale* : La TPS lib√®re du Versement Patronal sur Salaires (VPS 4 %) et l'entreprise n'est pas assujettie √† la TVA ; facturer en Groupe E e-MECeF et ne comptabiliser ni VPS (`6413`) ni TVA collect√©e/d√©ductible (`443x`/`445x`).
   - *Justification* : La TPS est un imp√¥t synth√©tique lib√©ratoire ; r√©clamer le VPS ou de la TVA √† une entreprise TPS fausse les d√©clarations et les charges.
5. **V√©rification des sommes d'entr√©e** :
   - *Condition* : Un tableau source annonce un total qui semble diff√©rer de la somme de ses lignes (masse salariale, chiffre d'affaires, d√©penses, etc.).
   - *Action SYSCOHADA* : Recalculer l'addition exacte ligne par ligne avant de signaler un √©cart de total ou de calculer des retenues ; retenir le total d√©taill√© justifi√© et porter l'√©cart en question client.
   - *Justification* : √âvite de comptabiliser ou de calculer des retenues sur un total erron√© (cas terrain : 655 000 F annonc√©s contre 590 000 F d√©taill√©s).

## R√®gle 9 (Plafond esp√®ces 100 000 FCFA ‚Äî R√®gle F5) :
Le plafond l√©gal de paiement en esp√®ces de 100 000 FCFA s'applique **uniquement aux d√©caissements fournisseurs/prestataires** (Cr√©dit `571`), jamais aux encaissements de ventes clients (D√©bit `571`).

## R√®gle 10 (Coh√©rence Marge Brute & EBITDA) :
Ne jamais afficher une Marge Brute √©gale au Chiffre d'Affaires. Calculer obligatoirement : `Marge Brute = Ventes HT (70x) - Achats consomm√©s (601 + 602 ¬± Variation de stocks 6031)`.
11. **ComptabilitÈ des Agences Mobile Money / Transfert d'argent (Statut de Mandataire)** :
   - *Condition* : OpÈrations de dÈpÙts (Cash-In) et retraits (Cash-Out) MTN MoMo, Moov Money, Celtiis Cash ou transfert d'argent.
   - *Action SYSCOHADA* : Ne jamais enregistrer les montants dÈposÈs ou retirÈs par les clients en Chiffre d'Affaires (706) ni en Produits ConstatÈs d'Avance (477). Enregistrer les dÈpÙts en DÈbit 5711 (Caisse) / CrÈdit 572x (Float UV) et les retraits en DÈbit 572x (Float UV) / CrÈdit 5711 (Caisse). Seules les **commissions nettes/brutes versÈes par l'opÈrateur** constituent le Chiffre d'Affaires (706).
   - *Justification* : …vite de gonfler artificiellement le chiffre d'affaires annuel au-del‡ du seuil TPS de 50 000 000 FCFA.

12. **Ventes de crÈdits d'appel / forfaits internet & Commissions opÈrateurs (AIB subi 4492)** :
   - *Condition* : Encaissement de commissions opÈrateurs avec retenue ‡ la source et revente de crÈdits/forfaits.
   - *Action SYSCOHADA / DGI* : Comptabiliser la commission brute en CrÈdit 706, le montant net crÈditÈ sur le float en DÈbit 572x, et la retenue AIB opÈrÈe par l'opÈrateur en DÈbit 4492 (AIB subi). Pour la revente de crÈdits/forfaits, enregistrer l'achat d'UV revendeur en 601/604 et la vente en 701/706.
   - *Justification* : Garantit la concordance exacte avec les relevÈs partenaires MTN/Moov/Celtiis.

13. **Loyers commerciaux & ImpÙt sur le Revenu Foncier (IRF ó BÈnin)** :
   - *Condition* : Paiement d'un loyer commercial (622 ou 6222) ‡ un propriÈtaire bailleur (personne physique ou morale).
   - *Action SYSCOHADA / DGI* : VÈrifier l'obligation de retenue ‡ la source d'IRF selon le rÈgime du locataire et le statut du bailleur (compte 4478 ‡ reverser avant le 10 du mois suivant). Si locataire TPS : pas d'IRF. Si locataire RÈel : retenue IRF applicable selon barËme progressif.
   - *Justification* : …vite les rappels d'IRF et majorations lors d'un contrÙle DGI.
