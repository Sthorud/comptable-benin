# Référentiel Fiscal & Social — République du Bénin (CGI 2026 — Mise à jour Décembre 2026)
*Base légale : Code Général des Impôts 2026 (Loi n° 2025-22 du 08 déc. 2025, LFR du 19 juin 2026, Communiqués DGI sept. et déc. 2026).*
*Portails officiels : [e-Services DGI](https://impots.bj) | [e-MECeF](https://impots.bj) | [e-Bilan](https://impots.bj) | Centre d'appels DGI : **133**.*

---

## 1. Taxe sur la Valeur Ajoutée (TVA) & Facturation Normalisée (e-MECeF)
- **Taux normal** : **18 %** sur le montant Hors Taxes (HT).
- **Groupes de taxation e-MECeF** :
  - **Groupe A** : Exonéré (0 %).
  - **Groupe B** : Taxable à **18 %** (cas général).
  - **Groupe C** : Exportation de produits taxables (0 %).
  - **Groupe D** : TVA régime d'exception / retenue.
  - **Groupe E** : Régime TPS (Taxe Professionnelle Synthétique — non assujetti à la TVA).
- **Retenues de TVA à la source (Rappel DGI Décembre 2026)** :
  - **40 % ou 100 %** de retenue de TVA sur les rémunérations versées par les entités habilitées (État, établissements publics, grandes entreprises désignées) aux prestataires de services et fournisseurs de biens/travaux.
  - **100 %** de retenue de TVA sur les rémunérations versées aux membres des professions libérales et assimilées.
- **Conditions strictes de déductibilité de la TVA sur achats (Règle F1)** :
  1. Dépense engagée dans l'intérêt direct de l'exploitation.
  2. Présence obligatoire d'une **facture normalisée e-MECeF** comportant : IFU fournisseur, IFU client (si assujetti), NIM de la machine, compteur MECeF, code MECeF/DGI à 24 caractères et QR Code valide.
  3. **Interdiction absolue** : Rejeter toute déduction de TVA (`4451`/`4452`) sur facture proforma, devis, ticket de caisse ordinaire ou reçu sans NIM.
  4. **Factures d'avoir** : Obligatoirement rattachées au numéro de la facture normalisée initiale et justifiées (retour réel ou erreur de facturation).
- **Synchronisation Chiffre d'Affaires (Règle F4)** : La comptabilisation en `70x` doit correspondre exactement à la date de certification sur le serveur `e-MECeF`.
- **Déclaration & Paiement** : Mensuelle, au plus tard le **10 du mois suivant** sur e-Services.

---

## 2. Acompte sur Impôt assis sur les Bénéfices (AIB — Réforme Septembre 2026)
- **Base légale** : Articles 132 D et 135 du CGI ; généralisation entrée en vigueur le **7 septembre 2026**.
- **Grille des taux applicables** :
  - **1 %** : Entreprises régulièrement immatriculées à l'IFU (achats en gros/demi-gros, importations, prestations de services entre entités ayant un IFU actif).
  - **3 %** : Prestataires non immatriculés / opérations spécifiques visées par le CGI.
  - **5 % (Prélèvement d'office — Alerte Règle F3)** : Appliqué automatiquement dès l'émission d'une facture normalisée à toute personne/entreprise **non connue du fichier des contribuables** ou dont **l'IFU est désactivé** pour non-conformité (déclarations manquantes ou impôts impayés).
- **Exception & Régularisation (AIB 5 %)** :
  - Les micros et petites entreprises de **moins de 12 mois d'existence** conservent leurs mesures de faveur.
  - Les entreprises connues de la DGI ayant subi l'AIB de 5 % suite à une non-conformité passagère bénéficient d'un **droit à compensation** après régularisation et réactivation de l'IFU auprès de leur centre des impôts.
- **Comptabilisation SYSCOHADA** :
  - AIB retenu sur fournisseurs/prestataires : compte `4478` (à reverser à la DGI avant le 10 du mois M+1).
  - AIB subi sur ventes/importations : compte `4492` (créance imputable sur l'IS ou l'IBA).

---

## 3. Impôt sur les Traitements et Salaires (ITS) & Redevance ORTB
- **Base imposable** : Salaire brut mensuel (salaires + primes imposables + avantages en nature), arrondi au millier de francs inférieur, sans abattement pour charges de famille.
- **Barème progressif mensuel (FCFA)** :
  - **0 à 60 000 FCFA** : **0 %**
  - **60 001 à 150 000 FCFA** : **10 %** → `(Base - 60 000) × 0,10`
  - **150 001 à 250 000 FCFA** : **15 %** → `(Base - 150 000) × 0,15 + 9 000`
  - **250 001 à 500 000 FCFA** : **19 %** → `(Base - 250 000) × 0,19 + 24 000`
  - **Plus de 500 000 FCFA** : **30 %** → `(Base - 500 000) × 0,30 + 71 500`
- **Arrondi** : Impôt arrondi à la dizaine de francs inférieure.
- **Redevance ORTB** : **+ 1 000 FCFA** en mars et **+ 3 000 FCFA** en juin (exonéré si salaire imposable ≤ 60 000 FCFA).
- **Échéance** : Déclaration mensuelle IRPP-TS + annexe nominative au plus tard le **10 du mois suivant**.

---

## 4. Versement Patronal sur Salaires (VPS) & Cotisations CNSS
- **VPS (Charge employeur)** : **4 %** de la masse salariale brute totale (hors entreprises au régime TPS). Déclaré et payé au plus tard le **10 du mois suivant**.
- **Cotisations CNSS (République du Bénin)** :
  - **Part salariale** : **3,6 %** (assurance vieillesse).
  - **Part patronale** : **15,4 % à 18,4 %** (9 % prestations familiales + 6,4 % vieillesse + 1 % à 4 % risques professionnels selon le secteur).
  - **Échéance CNSS** : Au plus tard le **15 du mois suivant**.
- **Règle de cohérence Paie (`P1`)** : Croiser obligatoirement `Compte 661` (Livre de paie) = `Assiette CNSS` = `Assiette ITS/VPS`.

---

## 5. Régimes d'Imposition des Entreprises & Réintégrations Fiscales
1. **Taxe Professionnelle Synthétique (TPS)** :
   - Chiffre d'affaires annuel **≤ 50 000 000 FCFA**.
   - Impôt synthétique libératoire (remplace IS/IBA, Patente, VPS) ; non assujetti à la TVA (Groupe E e-MECeF).
   - Paiement : **10 février** (50 %) et **10 juin** (50 %).
2. **Régime du Réel (Normal ou Simplifié — CA > 50 000 000 FCFA)** :
   - **IS (Sociétés — SARL, SA, SAS)** : **30 %** du bénéfice fiscal (25 % pour les industries ; minimum de perception applicable même en cas de déficit).
   - **IBA (Entreprises individuelles)** : **30 %** du bénéfice net.
   - **Acomptes provisionnels IS/IBA** : **10 mars, 10 juin, 10 septembre, 10 décembre**.
3. **Charges non déductibles à réintégrer extra-comptablement (Règles F5 & C4)** :
   - Règlements fournisseurs en espèces **> 100 000 FCFA**.
   - Amendes, pénalités fiscales (`647`) et majorations de retard DGI/CNSS.
   - Dépenses personnelles du dirigeant, cadeaux/dons dépassant les plafonds légaux.
   - TVA déduite sur facture non normalisée (`4455` FNP non encore régularisée par facture e-MECeF).

---

## 6. Calendrier Récapitulatif & Sanctions (Rappel DGI Décembre 2026)

| Échéance | Obligations déclaratives et de paiement |
| :--- | :--- |
| **Le 10 du mois M+1** | TVA (Régime Réel), Retenues TVA (40 % / 100 %), AIB retenu, ITS, VPS, IRF, retenues non-résidents. |
| **Le 15 du mois M+1** | Cotisations sociales CNSS (parts salariale + patronale). |
| **10 fév. / 10 juin** | Acomptes TPS (50 % / 50 %). |
| **10 mars / 10 juin / 10 sept. / 10 déc.** | Acomptes provisionnels IS / IBA. |
| **Au plus tard le 30 avril N+1** | Dépôt des États Financiers SYSCOHADA sur [e-Bilan](https://impots.bj) (visés par un membre OECCA-Bénin), solde IS/IBA et État annuel des salaires. |

> **Alerte sanctions (Communiqué DGI du 11 déc. 2026)** : Le défaut de retenue à la source (TVA, AIB, ITS, IRF) ou leur non-reversement dans les délais entraîne des rappels de droits assortis de majorations fiscales et expose les dirigeants à des poursuites pénales.
