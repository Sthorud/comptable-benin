# Dossier Permanent Client — Fiche d'Identité & Règles Internes
*À copier dans le dossier de chaque client (ou à remplir au début d'une conversation chatbot) pour lever toute ambiguïté.*

---

## 1. Identification Légale & Fiscale (République du Bénin)
- **Raison sociale / Nom commercial** : `[Ex: Établissements Akpakpa Distribution SARL]`
- **Forme juridique** : `[EI / SARL / SA / SAS / ONG / Association]`
- **Numéro IFU (13 chiffres)** : `[Ex: 32026XXXXXXXX]`
- **Statut IFU sur `cfisc.impots.bj`** : `[ACTIF / DÉSACTIVÉ — Rappel : si désactivé, AIB d'office de 5 %]`
- **Numéro employeur CNSS** : `[Ex: 123456789]`
- **Centre des Impôts de rattachement** : `[Ex: CIME Cotonou / CIPE Abomey-Calavi / DGE]`
- **Régime d'imposition** : `[TPS (CA ≤ 50 M FCFA) / Réel Simplifié / Réel Normal]`
- **Assujettissement TVA** : `[OUI (Groupe B e-MECeF — 18 %) / NON (Groupe E — TPS)]`
- **Taux d'imposition IS / IBA** : `[30 % général / 25 % industrie / Forfait TPS]`

---

## 2. Activité & Spécificités Comptables (SYSCOHADA Révisé)
- **Secteur d'activité principal** : `[Commerce général / Boissons & Gros / Hôtellerie-Restauration / BTP / Prestation de services / Import-Export]`
- **Mode de fonctionnement souhaité (1 à 4)** : `[Mode 1 : Pilotage Quotidien | Mode 2 : Déclarations & Clôture | Mode 3 : Audit Défensif | Mode 4 : Conseil & Opérations]`
- **Logiciel comptable utilisé** : `[Perfecto / Sage 100 / Excel / Stata (analyses) / Aucun]`
- **Spécificités sectorielles à appliquer** :
  - *Emballages consignés (casiers/bouteilles)* : `[OUI (comptes 4094 / 4194) / NON]`
  - *Gestion des stocks* : `[Inventaire permanent / Inventaire intermittent en fin d'année]`
  - *Opérations d'importation / transit (Port de Cotonou)* : `[OUI (incorporation frais douane/transit en classe 2 ou 3) / NON]`
  - *Contrats de crédit-bail (leasing)* : `[OUI (retraitement bilan 24x / 17x) / NON]`

---

## 3. Politique Comptable & Seuils Internes (Règles Anti-Ambiguïté)
- **Seuil d'immobilisation interne (HT)** : `[Ex: 250 000 FCFA HT — Tout bien durable > seuil va en Classe 2 ; en dessous, en 6055/6056]`
- **Seuil de petite caisse (espèces)** : `[Ex: 50 000 FCFA — Rappel : plafond légal de déductibilité fiscale en espèces = 100 000 FCFA]`
- **Méthode d'analyse des écarts (Variance Analysis)** : `[Écart = Réel - Budget | Écart % = (Réel - Budget) / Budget]`
- **Tolérance d'arrondi FCFA** : `[± 5 FCFA sur TVA / ± 2 FCFA sur AIB]`

---

## 4. Plan de Trésorerie (Séparation stricte Caisse vs Banques vs Mobile Money)
*Règle UEMOA n°4 : Ne jamais mélanger les espèces et le Mobile Money dans le compte 571.*

| Code Compte SYSCOHADA | Intitulé exact dans le logiciel | Établissement / Opérateur | Devise |
| :--- | :--- | :--- | :--- |
| **`5211`** | Banque principale | `[Ex: BOA Bénin — Compte courant]` | XOF |
| **`5212`** | Banque secondaire | `[Ex: Ecobank / UBA / NSIA]` | XOF |
| **`5711`** | Caisse physique siège | `[Caisse espèces principale]` | XOF |
| **`5721`** | Mobile Money 1 | `[Ex: MTN MoMo Marchand]` | XOF |
| **`5722`** | Mobile Money 2 | `[Ex: Moov Money / Celtiis Cash]` | XOF |
| **`5851`** | Virements internes | `[Compte de liaison Caisse <-> Banque <-> MoMo (doit être à 0 en fin de mois)]` | XOF |

---

## 5. Tiers Récurrents & Statuts KYC Vérifiés
*Permet d'appliquer automatiquement le bon taux d'AIB (1 %, 3 % ou 5 %) sans redemander à chaque facture.*

| Nom du Tiers | Type (`401` Fournisseur / `411` Client) | IFU (13 chiffres) | Régime (`Réel` / `TPS` / `Non-immatriculé`) | Taux AIB applicable |
| :--- | :--- | :--- | :--- | :--- |
| `[Ex: SOBEBRA SA]` | `4011001` | `32007XXXXXXXX` | Réel (Grande Entreprise) | `1 %` |
| `[Ex: SBEE / SONEB]` | `4011002` | `3200XXXXXXXXX` | Réel (Service public) | Exonéré AIB |
| `[Ex: Prestataire Plombier]` | `4011003` | `Aucun / Désactivé` | Non-immatriculé | `5 %` |

---

## 6. Instructions Spécifiques du Dirigeant / Comptable
- `[Ex: Toujours taguer les dépenses de carburant véhicule personnel du gérant en ANALYTIQUE: NON-DED pour réintégration IS.]`
- `[Ex: Préparer un récapitulatif WhatsApp chaque vendredi soir avec le solde de caisse et la marge brute.]`
