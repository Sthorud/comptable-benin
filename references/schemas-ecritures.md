# Bibliothèque des Schémas d'Écritures SYSCOHADA Révisé (Corrections & Régularisations)
*Référentiel : AUDCIF (SYSCOHADA Révisé) — République du Bénin. Toute écriture doit respecter : `Total Débit == Total Crédit`.*

---

## 1. Corrections Fiscales & e-MECeF (Règles F1 à F5)

### F1 — Rejet de TVA déduite sur pièce non normalisée (proforma, ticket, reçu)
*Principe : La TVA non déductible fiscalement vient augmenter le coût de la charge ou de l'immobilisation d'origine.*

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `60x` / `61x` / `62x` (ou `24x`) | Compte de charge (ou immobilisation) d'origine `[NON-DED si rejet]` | `Montant TVA` | |
| `4452` / `4451` | État, TVA récupérable sur achats / immobilisations | | `Montant TVA` |

### F2 — Erreur de calcul ou d'arrondi sur la TVA (18 %)
- **Cas A : TVA sous-estimée sur vente (complément à reverser à la DGI)** :

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `4111` (ou `658`) | Clients (si facture rectificative acceptée) ou Charges diverses | `Écart TVA` | |
| `4431` / `4432` | État, TVA facturée sur ventes / prestations | | `Écart TVA` |

- **Cas B : TVA sur-déduite par erreur sur achat** :

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `4011` (ou `658`) | Fournisseurs (si avoir reçu) ou Charges diverses | `Écart TVA` | |
| `4452` | État, TVA récupérable sur achats | | `Écart TVA` |

### F3 — Régularisation d'AIB (1 %, 3 % ou 5 % IFU désactivé)
- **Cas A : AIB retenu à la source oublié lors du paiement d'un prestataire/fournisseur** :

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `4011` | Fournisseurs (ou compte de régularisation tiers) | `Montant AIB` | |
| `4478` | État, autres impôts et contributions (AIB retenu à reverser avant le 10) | | `Montant AIB` |

- **Cas B : AIB de 5 % subi sur une vente (suite à désactivation temporaire IFU — Réforme sept. 2026)** :

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `4492` | État, avances et acomptes versés sur impôts (AIB subi imputable IS/IBA) | `Montant AIB 5%` | |
| `4111` | Clients (constatation de la retenue effectuée par le client) | | `Montant AIB 5%` |

### F4 — Décalage de date entre Grand Livre et certification e-MECeF
*Principe : Dans Perfecto/Sage, extourner en négatif l'écriture passée à la mauvaise date (M+1), puis enregistrer la vente à la date exacte d'horodatage `e-MECeF` (M) :*

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `4111` | Clients | `Montant TTC` | |
| `701` / `706` | Ventes de marchandises / Services vendus | | `Montant HT` |
| `4431` / `4432` | État, TVA facturée | | `Montant TVA` |

### F5 — Paiement fournisseur en espèces > 100 000 FCFA (Non-déductible)
*Action : Conserver l'écriture comptable si le paiement espèces est réel, mais taguer `[NON-DED]` dans le libellé analytique pour réintégration extra-comptable du montant HT (et reversement de la TVA `4452` en `6478` en cas de rejet fiscal).*

---

## 2. Corrections Trésorerie & Lapsus Logiciels (Règles T1 à T4)

### T1 — Caisse négative (Apport personnel du dirigeant oublié)
*À passer à une date antérieure au décaissement ayant provoqué le solde négatif :*

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `5711` | Caisse siège social | `Montant apport` | |
| `4621` | Associés, comptes courants | | `Montant apport` |

### T2 — Doublon de saisie d'une facture fournisseur
*Note Perfecto/Sage : Privilégier l'extourne en négatif (mêmes colonnes Débit/Crédit avec signe `-`) pour ne pas gonfler les totaux de la balance. En écriture standard de contre-passation :*

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `4011` | Fournisseurs | `Montant TTC` | |
| `60x` / `61x` / `62x` | Compte de charge concerné | | `Montant HT` |
| `4452` | État, TVA récupérable sur achats | | `Montant TVA` |

### T3 — Reclassement d'un achat payé en espèces saisi directement en Caisse
*Étape 1 : Annuler l'écriture directe (`Débit 5711 / Crédit 6xx`), puis passer la séquence complète :*

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `60x` / `62x` | Achats / Services extérieurs | `Montant HT` | |
| `4452` | État, TVA récupérable sur achats | `Montant TVA` | |
| `4011` | Fournisseurs (traçabilité IFU et suivi AIB) | | `Montant TTC` |
| `4011` | Fournisseurs (règlement simultané) | `Montant TTC` | |
| `5711` | Caisse siège social | | `Montant TTC` |

### T4 — Apurement des comptes d'attente (`471`) & Frais Mobile Money
- **Encaissement MTN MoMo / Moov Money identifié comme règlement client** :

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `4712` | Créditeurs divers (compte d'attente) | `Montant brut` | |
| `4111` | Clients (à lettrer ensuite avec la facture) | | `Montant brut` |

- **Constatation des frais de transaction Mobile Money (ex. 1 % ou frais de retrait)** :

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `6318` | Autres frais bancaires et sur opérations électroniques | `Montant frais` | |
| `5721` / `5722` | Mobile Money (MTN MoMo / Moov Money) | | `Montant frais` |

---

## 3. Corrections SYSCOHADA Révisé — Bilan & Actifs (Règles S1 à S4)

### S1 — Incorporation des frais accessoires (douane, transit, transport) à une immobilisation

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `241` / `244` / `245` | Matériel industriel / Mobilier / Matériel de transport | `Frais HT` | |
| `612` / `632` / `646` | Transports / Rémunérations transitaires / Droits de douane | | `Frais HT` |

### S2 — Reclassement d'une immobilisation passée en charge par erreur (ex. ordinateur)
*(Inverser exactement ce schéma si un petit outillage < seuil interne a été immobilisé à tort).*

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `2442` | Matériel informatique | `Montant HT` | |
| `4451` | État, TVA récupérable sur immobilisations | `Montant TVA` | |
| `6055` | Fournitures de bureau non stockables | | `Montant HT` |
| `4452` | État, TVA récupérable sur achats | | `Montant TVA` |

### S3 — Reclassement de clôture des soldes de tiers inversés (Avances)
*(À extourner obligatoirement au 01/01/N+1).*
- **Clients créditeurs (avances reçues des clients)** : `Débit 4111` / `Crédit 4191 (Clients, avances et acomptes reçus)`.
- **Fournisseurs débiteurs (avances versées)** : `Débit 4091 (Fournisseurs, avances versées)` / `Crédit 4011`.

### S4 — Retraitement d'un contrat de Crédit-Bail (Location-Acquisition)
- **À la prise de possession du bien** : `Débit 24x (Matériel en location-acquisition)` / `Crédit 173 (Dettes de location-acquisition)` pour la valeur actuelle du bien.
- **Reclassement des redevances payées en cours d'année (`622`)** :

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `173` | Dettes de location-acquisition (part remboursement capital) | `Part Capital` | |
| `672` | Intérêts dans loyers de location-acquisition (part financière) | `Part Intérêts` | |
| `6223` | Locations de matériel et d'outillage (annulation loyer brut) | | `Redevance HT` |

---

## 4. Corrections de Clôture, Paie & Spécificités Sectorielles (C1–C4, P1, Boissons)

### C1 — Rattachement d'une facture manquante de décembre (SBEE, SONEB, honoraires — FNP)
*(Extourner au 01/01/N+1. Rappel DGI : Ne pas déduire `4455` sur la déclaration de TVA de décembre avant réception de la facture `e-MECeF`).*

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `6051` / `6052` / `632` | Eau / Électricité / Honoraires | `Estimation HT` | |
| `4455` | État, TVA récupérable sur factures non parvenues | `Estimation TVA` | |
| `4081` | Fournisseurs, factures non parvenues | | `Estimation TTC` |

### C2 — Dotation aux amortissements oubliée (au 31/12/N)

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `6813` | Dotations aux amortissements des immobilisations corporelles | `Annuité` | |
| `2841` / `2844` / `2845` | Amortissements du matériel concerné | | `Annuité` |

### C3 — Dépréciation d'une créance client douteuse (> 1 an d'impayé)
1. **Reclassement TTC** : `Débit 4162 (Créances douteuses)` / `Crédit 4111 (Clients)`.
2. **Provision sur base HT** : `Débit 6594 (Charges pour dépréciations sur créances)` / `Crédit 4912 (Dépréciations des comptes clients)`.

### C4 — Reclassement des pénalités et amendes fiscales en compte dédié
*(Facilite la réintégration extra-comptable dans le tableau de passage IS/IBA).*

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `6478` | Autres amendes pénales et fiscales `[NON-DED]` | `Montant pénalité` | |
| `62x` / `63x` / `658` | Compte de charge utilisé à tort lors de la saisie | | `Montant pénalité` |

### P1 — Comptabilisation mensuelle de la Paie, ITS, VPS (4 %) et CNSS

| Compte | Intitulé SYSCOHADA | Débit | Crédit |
| :--- | :--- | :---: | :---: |
| `661` | Rémunérations directes versées au personnel (Salaire Brut) | `Brut Total` | |
| `422` | Personnel, rémunérations dues (Salaire Net à payer) | | `Net à payer` |
| `4472` | État, impôts sur salaires (ITS retenu + ORTB mars/juin) | | `ITS retenu` |
| `4313` | Caisse de retraite obligatoire (CNSS part salariale 3,6 %) | | `CNSS Salarié` |
| `6413` | Taxes sur appointements et salaires (VPS employeur 4 %) | `Brut × 4 %` | |
| `4478` | État, autres impôts et contributions (VPS à reverser avant le 10) | | `Brut × 4 %` |
| `664` | Charges sociales (CNSS part patronale 15,4 % à 18,4 %) | `CNSS Patron.` | |
| `431` | Sécurité sociale (Total CNSS à payer avant le 15) | | `CNSS Patron.` |

### Bonus Sectoriel — Consignation d'emballages (Dépôts de boissons / SOBEBRA)

Principe : La consignation n'est ni une charge ni un produit ; elle est hors TVA tant que l'emballage n'est pas conservé définitivement.
• À l'achat de boissons avec casiers consignés : Débit 601 (Boissons HT) + Débit 4452 (TVA sur boissons) + Débit 4094 (Fournisseurs, créances pour emballages à rendre) / Crédit 4011 (Fournisseur Total).
• Au retour des casiers vides : Débit 4011 / Crédit 4094.
