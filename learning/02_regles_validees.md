# Doctrine Interne Validée (Mémoire d'Amélioration Continue)
*Ce fichier capitalise les règles terrain validées par l'utilisateur au fil des missions. Format strict : Condition → Action SYSCOHADA → Justification.*

## Règles Sectorielles & Logicielles Initiales
1. **Consignation d'emballages (Dépôts de boissons / SOBEBRA)** :
   - *Condition* : Achat ou vente de boissons avec casiers/bouteilles consignés.
   - *Action SYSCOHADA* : Isoler la consignation hors TVA dans le compte `4094` (chez l'acheteur) ou `4194` (chez le vendeur). Ne jamais enregistrer la consigne en `601` ou `701`.
   - *Justification* : Évite de gonfler artificiellement le chiffre d'affaires taxable à la TVA et de fausser le calcul de la marge brute.
2. **Frais de transaction Mobile Money (MTN MoMo, Moov Money, Celtiis Cash)** :
   - *Condition* : Commission prélevée par l'opérateur lors d'un encaissement marchand ou d'un transfert.
   - *Action SYSCOHADA* : Enregistrer en `Débit 6318 (Autres frais bancaires et sur opérations électroniques)` / `Crédit 572x (Mobile Money)` sur la base du relevé PDF mensuel de l'opérateur.
   - *Justification* : Garantit l'égalité exacte entre le solde comptable `572x` et le solde réel du portefeuille électronique.
3. **Extourne d'écritures validées dans Perfecto / Sage** :
   - *Condition* : Annulation d'un doublon (`T2`) ou d'une vente saisie à la mauvaise date (`F4`).
   - *Action SYSCOHADA* : Pratiquer l'extourne en négatif (mêmes colonnes Débit/Crédit précédées du signe `-`) plutôt que l'inversion Débit/Crédit.
   - *Justification* : Conforme au SYSCOHADA Révisé et préserve la lisibilité des masses de la Balance Générale.
4. **Régime TPS & VPS** :
   - *Condition* : Entreprise soumise à la Taxe Professionnelle Synthétique (TPS).
   - *Action SYSCOHADA / fiscale* : La TPS libère du Versement Patronal sur Salaires (VPS 4 %) et l'entreprise n'est pas assujettie à la TVA ; facturer en Groupe E e-MECeF et ne comptabiliser ni VPS (`6413`) ni TVA collectée/déductible (`443x`/`445x`).
   - *Justification* : La TPS est un impôt synthétique libérateur ; réclamer le VPS ou de la TVA à une entreprise TPS fausse les déclarations et les charges.
5. **Vérification des sommes d'entrée** :
   - *Condition* : Un tableau source annonce un total qui semble différer de la somme de ses lignes (masse salariale, chiffre d'affaires, dépenses, etc.).
   - *Action SYSCOHADA* : Recalculer l'addition exacte ligne par ligne avant de signaler un écart de total ou de calculer des retenues ; retenir le total détaillé justifié et porter l'écart en question client.
   - *Justification* : Évite de comptabiliser ou de calculer des retenues sur un total erroné (cas terrain : 655 000 F annoncés contre 590 000 F détaillés).

## Règle 9 (Plafond espèces 100 000 FCFA — Règle F5) :
Le plafond légal de paiement en espèces de 100 000 FCFA s'applique **uniquement aux décaissements fournisseurs/prestataires** (Crédit `571`), jamais aux encaissements de ventes clients (Débit `571`).

## Règle 10 (Cohérence Marge Brute & EBITDA) :
Ne jamais afficher une Marge Brute égale au Chiffre d'Affaires. Calculer obligatoirement : `Marge Brute = Ventes HT (70x) - Achats consommés (601 + 602 ± Variation de stocks 6031)`.

11. **Comptabilité des Agences Mobile Money / Transfert d'argent (Statut de Mandataire)** :
   - *Condition* : Opérations de dépôts (Cash-In) et retraits (Cash-Out) MTN MoMo, Moov Money, Celtiis Cash ou transfert d'argent.
   - *Action SYSCOHADA* : Ne jamais enregistrer les montants déposés ou retirés par les clients en Chiffre d'Affaires (`706`) ni en Produits Constatés d'Avance (`477`). Enregistrer les dépôts en `Débit 5711 (Caisse) / Crédit 572x (Float UV)` et les retraits en `Débit 572x (Float UV) / Crédit 5711 (Caisse)`. Seules les **commissions nettes/brutes versées par l'opérateur** constituent le Chiffre d'Affaires (`706`).
   - *Justification* : Évite de gonfler artificiellement le chiffre d'affaires annuel au-delà du seuil TPS de 50 000 000 FCFA.

12. **Ventes de crédits d'appel / forfaits internet & Commissions opérateurs (AIB subi `4492`)** :
   - *Condition* : Encaissement de commissions opérateurs avec retenue à la source et revente de crédits/forfaits.
   - *Action SYSCOHADA / DGI* : Comptabiliser la commission brute en `Crédit 706`, le montant net crédité sur le float en `Débit 572x`, et la retenue AIB opérée par l'opérateur en `Débit 4492 (AIB subi)`. Pour la revente de crédits/forfaits, enregistrer l'achat d'UV revendeur en `601/604` et la vente en `701/706`.
   - *Justification* : Garantit la concordance exacte avec les relevés partenaires MTN/Moov/Celtiis.

13. **Loyers commerciaux & Impôt sur le Revenu Foncier (IRF — Bénin)** :
   - *Condition* : Paiement d'un loyer commercial (`622` ou `6222`) à un propriétaire bailleur (personne physique ou morale).
   - *Action SYSCOHADA / DGI* : Vérifier l'obligation de retenue à la source d'IRF selon le régime du locataire et le statut du bailleur (compte `4478` à reverser avant le 10 du mois suivant). Si locataire TPS : pas d'IRF. Si locataire Réel : retenue IRF applicable selon barème progressif.
   - *Justification* : Évite les rappels d'IRF et majorations lors d'un contrôle DGI.

14. **Sens comptable immuable des Produits (Classe 7) et Trésorerie (Classe 5)** :
   - *Condition* : Constatation ou réintégration d'une vente ou prestation oubliée (`701` / `706`).
   - *Action SYSCOHADA* : Toujours **créditer** le compte de produit (`701`/`706`) et le compte de TVA collectée (`4431`/`4432**), et **débiter** le compte de trésorerie (`521`/`571`/`572**), client (`411`) ou compte courant associé (`4621**). Ne jamais débiter un compte `70x` pour constater une recette.
   - *Justification* : Règle fondamentale de la partie double SYSCOHADA.

15. **Calcul de l'ITS sur une base annuelle (Interdiction d'appliquer le barème mensuel au cumul annuel)** :
   - *Condition* : Calcul de l'ITS annuel sur un salaire mensuel fixe multiplié par 12 mois.
   - *Action DGI Bénin* : Toujours appliquer le barème progressif de l'ITS sur le **salaire brut mensuel individuel** de chaque employé, puis multiplier l'impôt mensuel obtenu par 12 (plus redevance ORTB en mars +1 000 F et juin +3 000 F si brut > 60 000 F). Ne jamais appliquer l'abattement de 60 000 F une seule fois sur un cumul annuel.
   - *Justification* : Évite de sous-estimer l'ITS annuel sur les hauts salaires et de surestimer l'ITS sur les bas salaires.

16. **Distinction stricte AIB Subi (`4492`) vs AIB Retenu (`4478`)** :
   - *Condition* : Comptabilisation d'un AIB sur facture client ou fournisseur.
   - *Action SYSCOHADA* : Utiliser **`4492` (Débit)** uniquement lorsque l'AIB est retenu **par un client** sur nos propres ventes (créance imputable sur l'IS/IBA). Lorsque l'entreprise **retient** (ou régularise) de l'AIB sur un fournisseur/prestataire, créditer **`4478`** par le débit du compte fournisseur (`4011`) ou du compte de charge (`60x`/`61x`/`62x**) si l'entreprise supporte la régularisation.
   - *Justification* : Empêche de créer des créances fiscales fictives en `4492` sur des achats.

17. **Sens de la Variation de Stock (`6031` — Stockage vs Déstockage)** :
   - *Condition* : Comparaison entre Stock Initial (SI) et Stock Final (SF) en fin de période.
   - *Action SYSCOHADA* : Si `SF > SI`, il s'agit d'un **stockage** (`Débit 311 / Crédit 6031` pour `SF - SI`), qui vient en **déduction** des achats de la période pour calculer le coût d'achat des marchandises vendues (`Achats - Stockage`). Si `SF < SI`, il s'agit d'un **déstockage** (`Débit 6031 / Crédit 311` pour `SI - SF`), qui s'ajoute aux achats.
   - *Justification* : Garantit le calcul exact de la marge brute commerciale.

## Mises à jour skill (intégrées dans le commit précédent) :
- `scripts/audit-gl.mjs` : Nouvelles règles F5 filtrant les contreparties ; T1 par sous-compte de caisse ; Règles 11 (mandataire Mobile Money), 12 (AIB 4492/credits d'appel), 13 (loyers IRF), 14 (sens produits 70x), 15 (ITS annuel x12), 16 (AIB 4492 vs 4478), 17 (variation stock 6031).
- `learning/02_regles_validees.md` : Règles 14 (sens produits/ trésorerie), 15 (ITS annuel x12), 16 (AIB 4492 vs 4478), 17 (variation stock 6031).
- `PACK_CHATBOT_UNIVERSEL.md` : Régénéré (intégrant désormais 17 règles de jurisprudence comptable validées).

Non push de `missions/` : conformément au `.gitignore` existant, les dossiers de mission sont conservés locaux sans validation Git.