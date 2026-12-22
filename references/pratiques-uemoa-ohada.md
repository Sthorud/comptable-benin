# Bonnes Pratiques d'Audit Interne & Révision (Espace UEMOA / OHADA / OECCA-Bénin)
*Socle : Acte Uniforme OHADA relatif au Droit Comptable et à l'Information Financière (AUDCIF), Directives UEMOA, Normes ISA et standards OECCA-Bénin.*

---

## 1. Les 7 Réflexes Préventifs Obligatoires (Avant Saisie & Déclaration)

### Réflexe 1 — Réconciliation Tripartite Mensuelle (Avant le 10 du mois M+1)
Avant toute validation de déclaration de TVA ou de clôture mensuelle, l'agent établit obligatoirement ce tableau à 3 colonnes :

| Source | Périmètre contrôlé | Montant HT (FCFA) | TVA 18 % (FCFA) | Écart détecté |
| :--- | :--- | :--- | :--- | :--- |
| **1. Serveur fiscal `e-MECeF`** | Total des factures de vente certifiées (FV - FA) du mois | `[À remplir]` | `[À remplir]` | Base de référence DGI |
| **2. Grand Livre (`701` à `707`)** | Total des crédits des comptes de produits taxables | `[À remplir]` | `[À remplir]` | Doit égaler Source 1 (tolérance ± 5 FCFA) |
| **3. Encaissements réels** | Entrées Banque (`521`) + Caisse (`571`) + MoMo (`572`) liées aux ventes | `[À remplir]` | `[À remplir]` | Écart = Variation créances clients (`411`) |

- **Règle d'arrêt** : Si `Source 1 ≠ Source 2`, bloquer la déclaration de TVA jusqu'à identification de la facture non comptabilisée ou de la vente saisie à la mauvaise date.

### Réflexe 2 — Piste d'Audit Fiable (PAF) par Cycle
Pour toute opération d'achat, de prestation ou d'investissement dépassant le seuil de signification du client, la facture normalisée seule est insuffisante en cas de contrôle DGI. L'agent vérifie la chaîne complète des **4 pièces liées** :
1. **Engagement** : Bon de commande signé, devis validé ou contrat de prestation.
2. **Réalité physique** : Bon de livraison (BL) visé, bordereau de transport ou Procès-Verbal (PV) de réception.
3. **Facturation** : Facture normalisée `e-MECeF` avec IFU, NIM et code MECeF/DGI valide.
4. **Règlement** : Avis de débit bancaire, copie de chèque, reçu Mobile Money ou pièce de caisse signée (plafond 100 000 FCFA en espèces).

### Réflexe 3 — Verrouillage KYC Tiers (`401x` & `411x`)
Avant toute création ou imputation sur un compte tiers :
- Exiger le **numéro IFU à 13 chiffres** et son statut (`ACTIF` ou `DÉSACTIVÉ` vérifié sur le portail fiscal).
- Déterminer automatiquement le taux d'AIB applicable :
  - `1 %` : Fournisseur/prestataire immatriculé actif.
  - `3 %` : Opérations spécifiques non immatriculées.
  - `5 %` : **IFU absent ou désactivé** (prélèvement d'office depuis septembre 2026).

### Réflexe 4 — Séparation Stricte Caisse (`571`) vs Mobile Money (`572` / `521x`)
- **Interdiction absolue** d'enregistrer les flux MTN MoMo, Moov Money ou Celtiis Cash dans le compte `571` (Caisse espèces).
- Chaque portefeuille Mobile Money possède son propre journal auxiliaire et fait l'objet d'un **état de rapprochement mensuel** basé sur le relevé PDF de l'opérateur, avec comptabilisation séparée des **frais de transfert/retrait** en compte `6318` (*Frais sur opérations électroniques / bancaires*).

### Réflexe 5 — Fléchage Analytique `NON-DED` dès la Saisie
Pour éviter les oublis lors du calcul de l'IS/IBA en fin d'année, marquer immédiatement avec la mention `[NON-DED]` dans le libellé d'écriture :
- Les amendes, pénalités fiscales et majorations CNSS/DGI (`647`).
- Les dépenses personnelles du dirigeant ou associés.
- Les frais de réception/cadeaux sans justificatif d'intérêt direct pour l'exploitation ou dépassant les plafonds légaux.
- Les paiements fournisseurs en espèces `> 100 000 FCFA`.

### Réflexe 6 — Cohérence Trimestrielle Paie / CNSS / DGI (Normes CIPRES / UEMOA)
Croiser obligatoirement chaque trimestre et au 31/12 :
1. **Livre de Paie / Compte `661`** (Rémunérations directes brutes).
2. **Déclarations CNSS** (Assiette cotisations `3,6 %` salarié + `15,4 % à 18,4 %` employeur).
3. **Déclarations DGI** (Assiette `ITS` + Assiette `VPS 4 %`).
- Tout écart (indemnités non imposables, avantages en nature) doit être justifié dans un tableau de passage Paie-Fiscal.

---

## 2. Structure du Dossier de Révision Annuel en 8 Cycles (Standard OECCA-Bénin)
*À dérouler systématiquement avant le dépôt de la liasse fiscale sur `e-Bilan` (échéance : **30 avril N+1**).*

| Cycle | Comptes SYSCOHADA | Pièces externes obligatoires & Contrôles de validation |
| :--- | :--- | :--- |
| **1. Trésorerie** | `52x`, `571`, `572`, `585` | Relevés bancaires et Mobile Money au 31/12, états de rapprochement signés, PV d'inventaire physique de caisse au 31/12, solde `585 = 0`. |
| **2. Achats / Fournisseurs** | `60x`..`65x`, `401`, `408`, `409` | Balance auxiliaire lettrée, contrôle `e-MECeF` sur 100 % des factures avec TVA, FNP (`408`) pour factures SBEE/SONEB/Télécoms de décembre reçues en janvier. |
| **3. Ventes / Clients** | `70x`, `411`, `416`, `418`, `419` | Réconciliation annuelle `e-MECeF` vs Grand Livre, balance âgée des créances, reclassement clients douteux (`416`) et dépréciations (`491`) sur impayés > 365 jours. |
| **4. Stocks & En-cours** | `31x`..`38x`, `603`, `73`, `39x` | Feuilles d'inventaire physique datées et signées au 31/12, valorisation au coût moyen pondéré (CMP) ou FIFO, provision pour stocks périmés/avaries (`39x`). |
| **5. Immobilisations** | `21x`..`28x`, `681`, `17x` | Fichier des immobilisations, vérification coût d'acquisition complet (douane/transit inclus), calcul des dotations (`681`), retraitement crédit-bail (`17x`). |
| **6. Paie & Personnel** | `66x`, `42x`, `431`, `6413` | Livre de paie annuel, concordance avec l'État annuel des salaires DGI et les bordereaux CNSS, provision pour congés payés au 31/12. |
| **7. Impôts & Taxes** | `441`..`449`, `64x`, `89x` | Tableau de cohérence TVA annuelle, état des AIB retenus (`4478`) et subis (`4492`), tableau de passage Résultat Comptable → Résultat Fiscal (réintégrations `NON-DED`). |
| **8. Capitaux Propres & Emprunts** | `10x`..`16x`, `462` | Statuts, PV d'Assemblée Générale d'affectation du résultat N-1, tableaux d'amortissement des emprunts bancaires, confirmation des comptes courants d'associés (`462`). |
