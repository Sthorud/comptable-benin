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
   - *Justification* : La TPS est un impôt synthétique libératoire ; réclamer le VPS ou de la TVA à une entreprise TPS fausse les déclarations et les charges.
5. **Vérification des sommes d'entrée** :
   - *Condition* : Un tableau source annonce un total qui semble différer de la somme de ses lignes (masse salariale, chiffre d'affaires, dépenses, etc.).
   - *Action SYSCOHADA* : Recalculer l'addition exacte ligne par ligne avant de signaler un écart de total ou de calculer des retenues ; retenir le total détaillé justifié et porter l'écart en question client.
   - *Justification* : Évite de comptabiliser ou de calculer des retenues sur un total erroné (cas terrain : 655 000 F annoncés contre 590 000 F détaillés).

## Règle 9 (Plafond espèces 100 000 FCFA — Règle F5) :
Le plafond légal de paiement en espèces de 100 000 FCFA s'applique **uniquement aux décaissements fournisseurs/prestataires** (Crédit `571`), jamais aux encaissements de ventes clients (Débit `571`).

## Règle 10 (Cohérence Marge Brute & EBITDA) :
Ne jamais afficher une Marge Brute égale au Chiffre d'Affaires. Calculer obligatoirement : `Marge Brute = Ventes HT (70x) - Achats consommés (601 + 602 ± Variation de stocks 6031)`.
