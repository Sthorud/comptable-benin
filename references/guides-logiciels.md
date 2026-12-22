# Guides Opérationnels Logiciels & Portails Fiscaux (République du Bénin)
*Procédures pas-à-pas pour Perfecto, Sage, Stata, e-MECeF, e-Services DGI, e-CNSS et e-Bilan.*

---

## 1. Logiciel Comptable PERFECTO (Paramétrage, Saisie & Exports)

### A. Paramétrage initial conforme SYSCOHADA Révisé & UEMOA
1. **Création des journaux auxiliaires** (`Paramètres > Journaux`) :
   - `AC` : Journal des Achats (contrepartie `401`).
   - `VE` : Journal des Ventes (contrepartie `411`).
   - `BQ1` / `BQ2` : Journaux Banques (un journal par compte bancaire `5211`, `5212`).
   - `CA` : Journal Caisse espèces (`5711` uniquement).
   - `MM1` / `MM2` : Journaux Mobile Money (`5721` MTN MoMo, `5722` Moov Money / Celtiis Cash).
   - `OD` : Opérations Diverses (paie, déclarations fiscales, amortissements, régularisations).
2. **Création des tiers (`401x` et `411x`) avec verrou KYC** :
   - Toujours renseigner la fiche tiers (`Fichier > Plan Tiers`) avant la première saisie : **Intitulé exact**, **IFU (13 chiffres)**, **Adresse/Téléphone (+22901...)** et **Compte collectif** (`4011` ou `4111`).
3. **Comptes de taxes (`443` / `445` / `4478` / `4492`)** :
   - Créer des sous-comptes distincts par taux d'AIB (`44781` AIB retenu 1 %, `44783` AIB retenu 3 %, `44785` AIB retenu 5 % IFU désactivé) pour faciliter le report mensuel sur e-Services.

### B. Règles d'or de saisie dans Perfecto
- **Facture payée en espèces** : Ne jamais saisir directement dans `CA` (`5711`). Saisir la facture dans `AC` (`60x / 4011`), puis le règlement dans `CA` (`4011 / 5711`).
- **Annulation d'une écriture validée (Règles T2 / F4)** : Utiliser l'**extourne en négatif** (même journal, mêmes comptes Débit/Crédit, montants précédés du signe `-`) afin de ne pas gonfler artificiellement les masses de la Balance Générale.
- **Lettrage des comptes de tiers (`Traitement > Lettrage`)** : Lettrer chaque mois les factures et règlements sur `401` et `411`. Toute ligne non lettrée doit correspondre à une créance ou dette réellement ouverte.

### C. Exporter le Grand Livre ou la Balance pour l'audit (`audit-gl.mjs`)
1. Aller dans `États > Grand Livre Général` (ou `Balance Générale`).
2. Sélectionner la période (`01/01/N` au `31/12/N`) et tous les comptes (`100000` à `899999`).
3. Choisir **Exporter vers Excel / CSV** (séparateur `;`).
4. Vérifier que les colonnes exportées contiennent au minimum : `Date ; Journal ; Piece ; Compte ; Libelle ; Debit ; Credit` (et `Tiers` si disponible).

---

## 2. Analyse de Masse & Audit Statistique sous STATA
*Utile pour les cabinets d'audit, grandes entreprises ou étudiants analysant des Grands Livres de plus de 50 000 lignes.*

### Commandes Stata standardisées pour le contrôle comptable :
1. **Importer le Grand Livre CSV** :
   ```stata
   import delimited "grand_livre.csv", delimiter(";") encoding("utf8") clear
   ```
2. **Vérifier l'équilibre global Débit = Crédit** :
   ```stata
   summarize debit credit
   assert round(r(sum_w)*0 + sum(debit), 1) == round(sum(credit), 1)
   ```
3. **Détecter les doublons de saisie (Règle T2)** :
   ```stata
   duplicates tag compte montant date, gen(dup_flag)
   list date journal piece compte libelle debit credit if dup_flag > 0
   ```
4. **Contrôle de la caisse négative chronologique (Règle T1)** :
   ```stata
   keep if substr(string(compte), 1, 3) == "571"
   sort date piece
   gen solde_caisse = sum(debit - credit)
   list date piece libelle debit credit solde_caisse if solde_caisse < 0
   ```
5. **Test de Benford sur les montants de charges (détection d'anomalies)** :
   ```stata
   gen first_digit = real(substr(string(debit), 1, 1)) if debit > 0
   tabulate first_digit
   ```

---

## 3. Portails Fiscaux & Sociaux du Bénin (Procédures Déclaratives)

### A. Facturation Normalisée (`e-MECeF` — `e-mecef.impots.bj`)
- **Émission** : Sélectionner le bon groupe fiscal (`B` pour 18 %, `E` pour TPS exonéré). Saisir obligatoirement l'**IFU du client professionnel** avant validation.
- **Vérification des factures fournisseurs** : Scanner le **QR Code** ou saisir le **NIM + Compteur MECeF** sur le portail de vérification DGI avant toute déduction de TVA (`445`).
- **Facture d'avoir (`FA`)** : Renseigner impérativement le `Code MECeF/DGI` de la facture de vente (`FV`) d'origine.

### B. Télé-déclaration Mensuelle (`e-Services DGI` — `e-services.impots.bj`) — Avant le 10 du mois M+1
1. Se connecter avec l'IFU et le mot de passe contribuable.
2. **Déclaration TVA (Régime Réel)** :
   - Reporter le CA HT Groupe B (issu de la réconciliation tripartite `e-MECeF` = `70x`).
   - Reporter la TVA déductible sur immobilisations (`4451`) et sur achats/services (`4452`) — *uniquement sur factures normalisées reçues*.
   - Reporter les éventuelles retenues de TVA subies (`40 %` ou `100 %`).
3. **Déclaration AIB retenu (`4478`)** : Joindre l'état nominatif des prestataires/fournisseurs (IFU, base HT, taux `1 %`, `3 %` ou `5 %`, montant retenu).
4. **Déclaration ITS & VPS (`IRPP-TS`)** : Joindre l'annexe nominative des salaires (`RIRF`), valider l'ITS retenu + VPS (`4 %`) + redevance ORTB (mars et juin).
5. Générer l'avis d'imposition et régler par virement bancaire ou Mobile Money agréé avant le **10 à minuit**.

### C. Cotisations Sociales (`e-CNSS` — `cnss.bj`) — Avant le 15 du mois M+1
1. Importer ou saisir la déclaration nominative des salaires (DNS) du mois M.
2. Vérifier que l'assiette CNSS correspond au cumul brut du livre de paie (`661`).
3. Valider la part salariale (`3,6 %`) et la part patronale (`15,4 %` à `18,4 %`), puis payer avant le **15 du mois M+1**.

### D. Dépôt de la Liasse Fiscale Annuelle (`e-Bilan` — `ebilan.impots.bj`) — Avant le 30 avril N+1
1. Finaliser les **8 cycles de révision OECCA-Bénin** (`references/pratiques-uemoa-ohada.md`).
2. Éditer la Balance Générale définitive après écritures d'inventaire (amortissements, provisions, cut-off `408`/`476`, impôt sur les sociétés `891`).
3. Soumettre la liasse SYSCOHADA (Bilan, Compte de Résultat, TFT, Notes Annexes + Tableau de passage fiscal IS/IBA) à un **expert-comptable inscrit à l'OECCA-Bénin** pour visa électronique.
4. Téléverser et valider sur `ebilan.impots.bj` avant le **30 avril N+1**.
