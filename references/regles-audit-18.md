# Catalogue des 18 Règles d'Audit Bloquant (SYSCOHADA Révisé / DGI Bénin)
*Toute violation d'une règle marquée **[BLOQUANT]** interdit la validation finale du dossier tant qu'une écriture de régularisation ou une justification écrite du client n'a pas été enregistrée.*

---

## 1. Contrôles Fiscaux & e-MECeF (Règles F1 à F5)

### F1 — TVA déductible sur pièce non normalisée [BLOQUANT]
- **Cible** : Grand Livre, écritures au Débit des comptes `4451` (TVA sur immobilisations) ou `4452` (TVA sur achats).
- **Condition d'alerte** : Le champ `Libellé` ou `Référence pièce` de l'écriture (ou de la ligne de charge associée `60x`/`61x`/`62x`) ne comporte pas de référence normalisée (`NIM` ou code `e-MECeF`), ou contient des mots-clés interdits : `PROFORMA`, `RECU`, `TICKET`, `DEVIS`, `SANS FACTURE`.
- **Action** : Rejeter la déduction en `445x` et reclasser le montant de la TVA dans le coût de la charge ou de l'immobilisation.

### F2 — Cohérence du taux de TVA (18 %) [BLOQUANT]
- **Cible** : Grand Livre, regroupement par `Numéro de pièce` contenant un compte `443x` (TVA facturée) ou `445x` (TVA récupérable).
- **Condition d'alerte** : `|Montant TVA - (Base HT × 0,18)| > 5 FCFA` (tolérance d'arrondi de 5 FCFA).
- **Action** : Vérifier s'il s'agit d'une facture mixte (produits exonérés Groupe A + taxables Groupe B) ou d'une erreur de saisie.

### F3 — Contrôle du taux d'AIB (1 %, 3 % ou 5 %) [BLOQUANT]
- **Cible** : Grand Livre, comptes `4478` (AIB retenu à reverser) et `4492` (AIB subi imputable).
- **Condition d'alerte** : Le ratio `Montant AIB / Base HT` n'appartient pas à `{0,01 ; 0,03 ; 0,05}` (tolérance ± 2 FCFA).
- **Alerte spécifique 5 %** : Si le ratio est égal à `0,05`, déclencher l'alerte **« IFU désactivé ou non renseigné (Réforme sept. 2026) »** et vérifier le statut sur `cfisc.impots.bj`.

### F4 — Écart entre Chiffre d'Affaires comptable et Chiffre d'Affaires e-MECeF [BLOQUANT]
- **Cible** : Balance mensuelle, crédits des comptes `701` à `707` (produits taxables) vs base déclarée sur `4431`/`4432`.
- **Condition d'alerte** : `|Somme Crédits 70x_taxables - (Somme Crédits 443x / 0,18)| > 100 FCFA`.
- **Action** : Aligner la date de comptabilisation des ventes sur la date exacte de certification `e-MECeF`.

### F5 — Plafond légal des paiements en espèces (> 100 000 FCFA) [ALERTE FISCALE]
- **Cible** : Grand Livre, mouvements au Crédit du compte `571` (Caisse physique) réglant un fournisseur (`401x` ou charge directe `6xx`).
- **Condition d'alerte** : Montant du règlement espèces par facture > `100 000 FCFA`.
- **Action** : Signaler le risque de non-déductibilité fiscale (IS/IBA et TVA) selon le CGI Bénin et inscrire au tableau des réintégrations extra-comptables si le paiement est maintenu en espèces.

---

## 2. Contrôles de Trésorerie & Lapsus Logiciels (Règles T1 à T4)

### T1 — Caisse physique négative [BLOQUANT]
- **Cible** : Grand Livre, compte `571` (Caisse espèces), trié chronologiquement par `Date` (et `Heure` si disponible).
- **Condition d'alerte** : À n'importe quelle date `t` de l'exercice : `Solde cumulé 571(t) = Somme(Débits - Crédits) < 0`.
- **Action** : Bloquer la clôture ; rechercher un encaissement omis, un mélange avec Mobile Money (`572`) ou un apport dirigeant (`4621`) non saisi.

### T2 — Doublons de saisie (Factures ou Règlements) [BLOQUANT]
- **Cible** : Grand Livre, comptes `401` (Fournisseurs), `411` (Clients) et classe `6` (Charges).
- **Condition d'alerte** : Deux lignes distinctes partagent exactement le même `Compte tiers` + le même `Montant` + un écart de date `≤ 3 jours` (ou la même `Référence pièce`).
- **Action** : Contre-passer (extourne en négatif dans Perfecto/Sage) l'écriture en doublon.

### T3 — Achat saisi directement en Caisse sans compte fournisseur [ALERTE]
- **Cible** : Grand Livre, écritures où le compte `571` (Crédit) a pour contrepartie directe un compte de classe `6` (Débit) pour un montant > seuil de petite caisse du client (par défaut `50 000 FCFA`).
- **Action** : Reclasser via le compte fournisseur `401x` (`6xx / 401x` puis `401x / 571`) pour assurer le suivi fiscal de l'IFU et de l'AIB.

### T4 — Comptes d'attente et virements internes non soldés [BLOQUANT]
- **Cible** : Balance Générale, comptes `4711`, `4712` (Comptes d'attente) et `585` (Virements internes).
- **Condition d'alerte** : `|Solde Débiteur - Solde Créditeur| > 0 FCFA` en fin de mois (pour `585`) ou à la clôture annuelle (pour `471x`).
- **Action** : Apurer tous les mouvements Mobile Money / Banque en attente avant l'édition de la balance définitive.

---

## 3. Contrôles SYSCOHADA Révisé — Bilan & Immobilisations (Règles S1 à S4)

### S1 — Frais accessoires enregistrés en charges au lieu d'être immobilisés [BLOQUANT]
- **Cible** : Grand Livre, comptes `612` (Transports sur achats), `622` (Locations), `632` (Transitaires/intermédiaires), `646` (Droits de douane/enregistrement).
- **Condition d'alerte** : Libellé contenant `DOUANE`, `TRANSIT`, `FRET`, `INSTALLATION`, `MISE EN SERVICE`, `VEHICULE`, `MACHINE`, `GROUPE ELECTROGENE` ou rattaché à une acquisition d'actif (`21x` à `24x`).
- **Action** : Incorporer ces frais HT au coût d'acquisition de l'immobilisation concernée (`Classe 2`).

### S2 — Confusion Immobilisation vs Petit Matériel [ALERTE]
- **Cible** : Comptes `241` / `244` (Matériel) et `6055` / `6056` (Fournitures et petit outillage).
- **Condition d'alerte** :
  - Débit `24x` avec montant unitaire HT `< 100 000 FCFA` (ou seuil client).
  - Débit `605x` avec montant unitaire HT `> 500 000 FCFA` (ou seuil client).

### S3 — Sens anormal des soldes de la Balance Générale [BLOQUANT]
- **Cible** : Balance Générale avant inventaire.
- **Condition d'alerte** :
  - `411` (Clients) globalement créditeur → reclasser les avances en `4191`.
  - `401` (Fournisseurs) globalement débiteur → reclasser les acomptes en `4091`.
  - `28x` (Amortissements) ou `39x`/`49x` (Dépréciations) avec solde débiteur.
  - Comptes de charges (`60` à `68`) créditeurs (hors `603` variation de stocks).

### S4 — Contrats de Crédit-Bail (Location-Acquisition) non retraités [ALERTE]
- **Cible** : Grand Livre, compte `622` (Locations et charges locatives).
- **Condition d'alerte** : Libellé contenant `LEASING`, `CREDIT-BAIL`, `LOCATION-VENTE` pour un bien significatif.
- **Action** : Retraiter selon le SYSCOHADA Révisé (inscription à l'actif en `24x` et dette financière en `17x`).

---

## 4. Contrôles de Clôture, Cut-off & Paie (Règles C1 à C4 + P1)

### C1 — Oubli d'abonnements mensuels récurrents (Cut-off) [BLOQUANT EN CLÔTURE]
- **Cible** : Grand Livre sur 12 mois, comptes `6051` (Eau/SONEB), `6052` (Électricité/SBEE), `628` (Télécoms), `622` (Loyers).
- **Condition d'alerte** : Moins de 12 écritures mensuelles sur l'exercice, ou absence de facture/provision (`4081` FNP) sur le mois de décembre.
- **Règle DGI** : La TVA comptabilisée en attente sur `4455` (FNP) ne doit **jamais** être déduite fiscalement avant réception effective de la facture normalisée `e-MECeF` en N+1.

### C2 — Absence de dotation aux amortissements [BLOQUANT EN CLÔTURE]
- **Cible** : Balance Générale, comparaison entre actifs amortissables (`213 + 23x + 24x`) et dotations (`681`).
- **Condition d'alerte** : `Somme Soldes Débiteurs (213 + 23x + 24x) > 0` ET `Somme Mouvements Débiteurs (681) = 0`.

### C3 — Créances clients anciennes non dépréciées (> 365 jours) [ALERTE CLÔTURE]
- **Cible** : Grand Livre auxiliaire `411`, lignes non lettrées au Débit.
- **Condition d'alerte** : `Date de clôture - Date facture > 365 jours` ET compte `491` (Dépréciations clients) = `0`.
- **Action** : Reclasser en `4162` (Créances douteuses) pour le TTC et doter `6594 / 4912` sur la base **HT**.

### C4 — Charges non déductibles à réintégrer fiscalement [BLOQUANT EN CLÔTURE]
- **Cible** : Grand Livre, comptes `647` (Amendes/pénalités), `658` (Dons) et libellés contenant `AMENDE`, `PENALITE`, `MAJORATION`, `DGI`, `CNSS RETARD` ou tagués `[NON-DED]`.
- **Action** : Isoler la somme totale dans le tableau de passage du Résultat Comptable au Résultat Fiscal (IS/IBA).

### P1 — Cohérence Paie, ITS, VPS (4 %) et CNSS [BLOQUANT]
- **Cible** : Balance / Grand Livre, comptes `661` (Salaires bruts), `6413` (VPS 4 %), `4472` (ITS), `431` (CNSS).
- **Condition d'alerte** : Pour toute entreprise au Régime du Réel ayant `Débit 661 > 0` :
  - `Débit 6413 (VPS) = 0`, OU
  - `|Débit 6413 - (Débit 661 × 0,04)| > 50 FCFA` (hors primes légalement exonérées justifiées).
