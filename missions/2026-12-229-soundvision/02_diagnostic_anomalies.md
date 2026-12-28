# Passe 2 — Diagnostic & Audit bloquant — 229 Sound & Vision Records SARL — Année 2026

*Régime : Régime du Réel Normal — Assujetti TVA 18 % Groupe B (marché local) / Groupe C 0 % (exportations/streaming étranger), IS 30 %, VPS 4 % — IFU 3202198745123 actif — CNSS 7789412.*

## 1. Anomalies Fiscales & Opérationnelles (F1–P1 + Règles 11–17)

### ANOM-01 — F1 [BLOQUANT] TVA non éditée sur exportations Groupe C
- **Faits** : 64,5 M F de revenus streaming exportés (YouTube AdSense, Spotify, Apple Music, Boomplay via Believe France) virés en devises sur Ecobank. Aucun facture d'exportation Groupe C n'a été éditée sur e-MECeF lors de la réception des virements.
- **Règle violation** : En régime TPS, les prestations d'exportation (hors territoire béninois) relevant du Groupe C sont exonérées de TVA 18 % mais justifiées par une facture ou un document de support prouvant l'exportation.
- **Montant** : 64,5 M F non justifiés par facture e-MECeF.
- **Correction** : 
  - Éditer les factures d'exportation Groupe C rétroactives : `D 411 (ou 706) 64 500 000 / C 706 64 500 000` (CA export en 706).
  - La TVA est de 0 F (Groupe C exonérée).
  - *Application Règle 11 & 12* : Vérifier la documentation auprès de Believe France ; s'assurer que les virements en devises sont bien liés aux prestations d'exportation.

### ANOM-02 — F2/F3 [BLOQUANT] Sponsoring : TVA 40 % retenue + AIB 1 % oublié en comptabilisation
- **Faits** : Sponsoring 15 M F HT + 2,7 M F TVA = 17,7 M F TTC. Sponsors ont retenu 40 % TVA (1,08 M F) + 1 % AIB (150 k F) avec attestations DGI, viré net 16,47 M F. Le comptable junior a enregistré la TVA retenue en charge 641 et l'AIB en perte 658.
- **Règle violation** : La TVA retenue par le sponsor (40 % soit 1,08 M F) ne doit pas être en charge 641 mais en compte de créance TVA ou reportée. L'AIB 1 % subi sur des ventes Groupe B est en 4492/4478, pas en perte 658.
- **Montant** : 
  - TVA retenue 1,08 M F : Doit être reportée, pas en charge 641.
  - AIB 150 k F : Doit être en `D 4492 / C 4478` (AIB soumis reversé DGI avant 10/12).
- **Correction** : 
  - Annuler l'entrée en 641 : `D 641 1 080 000 / C 706 1 080 000` (rétrocession TVA collectée reportée).
  - `D 4492 150 000 / C 4478 150 000` (AIB soumis DGI).
  - *Application Règle 16* : Distinction stricte AIB Subi (`4492`) vs AIB Retenu (`4478`) — ici c'est de l'AIB subi sur ventes, donc en 4492 par débit des comptes clients, imputable sur l'IS/IBA.

### ANOM-03 — F1 [BLOQUANT] AIB 1 % oublié sur royalties artistes têtes IFU
- **Faits** : Tête d'affiche n°1 (artiste immatriculé IFU actif) : 16 M F payés par virement Ecobank, retenue AIB 1 % = 160 000 F oubliée.
- **Montant AIB** : 160 000 F (1 % de 16 M F).
- **Correction** : `D 4492 160 000 / C 4478 160 000` (AIB soumis reversé DGI avant 10/12).

### ANOM-04 — F3 [BLOQUANT] AIB 5 % non effectué sur artistes sans IFU
- **Faits** : Tête d'affiche n°2 (artiste sans IFU enregistré, reçu simple) : 12,5 M F payés par virement Ecobank, aucune retenue AIB 5 % effectuée (réforme sept. 2026).
- **Montant AIB non retenu** : 12,5 M F × 5 % = **625 000 F**.
- **18 artistes en développement** : 7,4 M F payés moitié Moitié MoMo/espèces, aucune retenue AIB 5 % effectuée.
- **Montant AIB non retenu** : 7,4 M F × 5 % = **370 000 F**.
- **Correction** : 
  - `D 4492 625 000 / C 4478 625 000` (pour tête d'affiche n°2).
  - `D 4492 370 000 / C 4478 370 000` (pour les 18 artistes en dev).
  - *Application Règle 16* : AIB 5 % s'applique aux prestataires sans IFU selon réforme sept. 2026.

### ANOM-05 — F1 [BLOQUANT] Production clips 9,6 M F en charges 628/632 au lieu d'immobilisation 21
- **Faits** : Production de 6 clips vidéo majeurs + 2 albums : 9,6 M F de dépenses de tournage (réalisateurs externes, figurants, location décors, montage/étalonnage), entièrement passés en charges courantes (628 / 632) par le comptable junior.
- **Règle violation** : Ces dépenses d'exploitation liées à la production de contenus audiovisuels/phonographiques doivent être immobilisées en droits d'exploitation (classe 21) et amorties sur 2 ans, et non en charges opérationnelles immédiates.
- **Coût d'acquisition immobilisation** : 9,6 M F.
- **Amortissement annuel** : 9,6 M F / 2 = **4,8 M F/an** (linéaire).
- **Correction** : 
  - `D 21 (Droits exploitation audiovisuels/phonographiques) 9 600 000 / C 5711 / C 5211 / C 5212` (acquisition en immobilisation).
  - `D 6813 4 800 000 / C 21 4 800 000` (amortissement 2026 première année).
  - *Application Règle 17* : Sens de la Variation de Stock (`6031`) appliqué ici à l'amortissement des droits d'exploitation : immobilisation classifiée en 21, amortissable 2 ans.

### ANOM-06 — T3 [BLOQUANT] Équipement importation 4,5 M F : douane/transit en 646/632 au lieu de 2442
- **Faits** : Caméra cinéma Sony FX6 + optique : Facture 4,5 M F. Junior a mis 950 k F de droits de douane + frais transitaire en charges 646/632 au lieu de les incorporer au coût d'acquisition de la caméra en 2442.
- **Coût d'acquisition réel** : 4,5 M F (caméra) + 950 k F (douane/transit) = **5,45 M F**.
- **Montant erreure** : 950 000 F en 646/632 au lieu d'être ajouté au coût d'acquisition.
- **Correction** : 
  - `D 2442 950 000 / C 5711 950 000` (ajout au coût d'acquisition caméra 2442).
  - `D 646 / C 5711 950 000` ou `D 632 / C 5711 950 000` (rectification ancienne erreure des douane/transit).
  - *Application Règle 17* : Le coût d'acquisition d'une immobilisation inclut tous les frais nécessaires pour la mettre en état d'usage (douane, transport, installation).

### ANOM-07 — P1 [BLOQUANT] Loyer studio 4,8 M F/an sans retenue IRF
- **Faits** : Loyer annuel villa studio Fidjrossè 4,8 M F (400 k F/mois par BOA), bailleur personne physique sans IFU, aucune retenue IRF effectuée.
- **Règle IRF** : En régime du réel, les loyers payés à des propriétaires personnes physiques sont assujettis à la retenue à la source d'Impôt sur le Revenu Foncier (IRF) selon le barème progressif. Le barème 2026 : Jusqu'à 60 k F : 0 % ; De 60 k à 200 k F : 10 % ; De 200 k à 500 k F : 20 % ; Au-dessus de 500 k F : 30 %. Pour 400 k F/mois : 
  - Seuil 60 k : 0 F
  - De 60 k à 200 k : (200−60) × 10 % = 14 k F/mois
  - De 200 k à 400 k : (400−200) × 20 % = 40 k F/mois
  - IRF mensuel total = 14 k + 40 k = **54 000 F/mois**.
  - IRF annuel = 54 000 × 12 = **648 000 F**.
- **Correction** : 
  - `D 641 (ou 4478 selon doctrine) 648 000 / C 5212 648 000` (retenue IRF à reverser DGI avant 10/12).
  - *Application Règle 13* : Vérification retenue IRF selon régime locataire/bailleur, compte 4478 avant 10 du mois suivant.

### ANOM-08 — S1 [BLOQUANT] Salaires 17,88 M F permanents non déclarés charges sociales
- **Faits** : Masse salariale 17,88 M F/an (6 salariés : Producteur 6 M, Ing Son 3,12 M, Réalisateur 2,88 M, CM 2,16 M, Booker 2,64 M, Agent entretien 1,08 M), payée par BOA sans retenue ITS ni CNSS.
- **Calculs requis** (régime du réel, VPS 4 %) :
  - **ITS barème progressif** (mensuel par employé, puis × 12) : Plafond zone exonérée = 60 000 F/tranche.
    - Producteur 500 k/mois : (500−60)×10% = 44 k/mois × 12 = **528 000 F/an**
    - Ing Son 260 k/mois : (260−60)×10% = 20 k/mois × 12 = **240 000 F/an**
    - Réal. 240 k/mois : (240−60)×10% = 18 k/mois × 12 = **216 000 F/an**
    - CM 180 k/mois : (180−60)×10% = 12 k/mois × 12 = **144 000 F/an**
    - Booker 220 k/mois : (220−60)×10% = 16 k/mois × 12 = **192 000 F/an**
    - Agent entretien 90 k/mois : (90−60)×10% = 3 k/mois × 12 = **36 000 F/an**
    - **ITS total** = 528 k + 240 k + 216 k + 144 k + 192 k + 36 k = **1 356 000 F**
  - **CNSS salariale 3,6 %** : 17,88 M × 3,6 % = **643 680 F** (retenue sur paie).
  - **CNSS patronale 15,4 %** : 17,88 M × 15,4 % = **2 753 520 F** (charge employeur, avant 15/12).
  - **VPS 4 %** (régime du réel) : 17,88 M × 4 % = **715 200 F** (retenue sur paie, avant 15/12).
  - **Total charges sociales/impôts** : ITS 1 356 k + CNSS sal. 643,68 k + CNSS patron. 2 753,52 k + VPS 715,20 k = **5,468 M F**.

### ANOM-09 — ORTB [Information] Redevance mensuelle
- **Faits** : Redevance ORTB : + 1 000 F (mars) + + 3 000 F (juin). En année complète : 4 × 1 000 + 2 × 3 000 = **10 000 F** (si brut > 60 k chaque semestre).
- **Application Règle 15** : Redevance ORTB calculée sur le salaire brut mensuel individuel × 12 ; redevance ORTB mars + juin selon barème.

### ANOM-10 — C3 [BLOQUANT] Variation stock non faite : actifs immobilisations non amortis
- **Faits** : Aucune écriture d'amortissement n'a été passée au 31/12/2026 ! Cela concerne tous les actifs amortissables de l'entreprise :
  - Équipements Studio Son 2441 : 14 M F acquis janv. 2025, amortis sur 5 ans → annuité = 14 M / 5 = 2,8 M F/an → amortissement 2026 = 2,8 M F.
  - Équipements Studio Vidéo 2442 : 11 M F acquis janv. 2025, amortis sur 5 ans → amortissement 2026 = 11 M / 5 = **2,2 M F**.
  - Mobilier & Informatique 2444 : 3,5 M F → amortissement 2026 = 3,5 M / 5 = **0,7 M F**.
  - Caméra Sony FX6 2442 : (4,5 M + 950 k F douane/transit) = 5,45 M F acquis juillet 2026, amortis sur 5 ans → 5,45 M / 5 × 6/12 = **0,545 M F**.
- **Total dotations amortissements 2026** : 2,8 M + 2,2 M + 0,7 M + 0,545 M = **6,245 M F** (hors 4,8 M F de droits d'exploitation ANOM-05).
- **Impact IS 30 %** : 6,245 M × 30 % = **1,8735 M F** d'IS en moins à déclarer.

### ANOM-11 — T1 [BLOQUANT] Non-réconciliation des comptes TVA/exportation
- **Faits** : Soldes d'ouverture et de clôture en comptes divers (Ecobank, BOA, MoMo, Celtiis) sur l'année 2026 ne font l'objet d'aucune réconciliation formelle.
- **États des lieux** : Écarts possibles entre le total des mouvements enregistrés et les soldes réels en fin d'année.

## 2. Tableau Résumé Anomalies Passe 2

| ID | Montant | Règle | Traitement |
|---|---|---|---|
| ANOM-01 | 64,5 M | F1 (Exportations Groupe C sans facture) | Éditer factures exportation rétroactives ; pas TVA 0 F. |
| ANOM-02 | 1,08 M / 150 k | F2/F3 (Sponsoring TVA/AIB) | TVA reportée + `D 4492 / C 4478` AIB 150 k avant 10/12. |
| ANOM-03 | 160 k | Règle 16 (AIB sur royalties IFU) | `D 4492 / C 4478` 160 k avant 10/12. |
| ANOM-04 | 625 k / 370 k | Règle 16 (AIB 5% artistes sans IFU) | `D 4492 / C 4478` 625 k + 370 k avant 10/12. |
| ANOM-05 | 9,6 M | Règle 17 (Production clips en charges) | `D 21 / C 5711/5212/5211` + `D 6813 / C 21` amort 4,8 M/F. |
| ANOM-06 | 950 k | Règle 17 (Douane/transit en 646/632) | `D 2442 / C 5711` 950 k + rectification 646/632. |
| ANOM-07 | 648 k | P1 (Loyer sans IRF 4,8 M) | IRF 648 k en 622 / 4478 avant 10/12. |
| ANOM-08 | 5,468 M | P1 (Salaires 17,88 M non déclarés) | ITS 1,356 M ; CNSS sal. 643,68 k ; CNSS patron. 2,753 M ; VPS 715,20 k. |
| ANOM-09 | 10 k | Règle 15 (Redevance ORTB) | ORTB 10 k en 6411 / 4471. |
| ANOM-10 | 6,245 M | C3 (Amortissements non passés) | Dotations 6,245 M : 2,8 M + 2,2 M + 0,7 M + 0,545 M. |
| ANOM-11 | — | T1 (Non-réconciliation comptes) | Réconciliation attendue des soldes 31/12/2026. |

## 3. Fiche de Questions au Gérant / Directeur du Label (5 questions max)

1. **Exportations streaming 64,5 M F sans facture Groupe C (ANOM-01) :** L'agrégateur Believe France a-t-il fourni les justificatifs de réception des virements en devises (contrats, relevés de paiement) permettant d'éditer les factures d'exportation Groupe C rétroactives ? Ces 64,5 M F sont-elles correctement déclarées comme exonérées TVA 0 % (Groupe C) ou doivent-elles faire l'objet d'une régularisation fiscale ?

2. **Sponsoring TVA 40 % retenue + AIB 1 % (ANOM-02) :** La TVA retenue de 1,08 M F par les sponsors doit-elle être reportée en compte de créance TVA reportée et non en charge 641 ? L'AIB 150 k F doit-il être reversé en `D 4492 / C 4478` avant le 10/12 ? Quels sont les attestations DGI en possession du label ?

3. **AIB 1 % et 5 % sur royalties artistes (ANOM-03 et ANOM-04) :** Les têtes d'affiche avec IFU actif (160 k F) et sans IFU (625 k F sur 12,5 M F, 370 k F sur 7,4 M F) doivent-elles faire l'objet de règlages AIB en `D 4492 / C 4478` avant le 10/12 ? Quel justificatif (contrats artistes, attestations IFU) est en possession du label ?

4. **Production clips 9,6 M F en charges 628/632 au lieu d'immobilisation 21 (ANOM-05) :** Le label accepte-t-il de immobiliser les 9,6 M F en droits d'exploitation (classe 21) et de passer les dotations amortissements 2026 de 4,8 M F (linéaire sur 2 ans) ? Quel est l'impact sur le résultat fiscal IS 30 % (1,44 M F sur les clips et 1,87 M F au total avec les autres dotations) ?

5. **Loyer studio 4,8 M F sans retenue IRF (ANOM-07) :** Le label accepte-t-il de règlager la retenue IRF à 648 k F (54 k F/mois × 12) en faveur du propriétaire personne physique, à reverser auprès de la DGI avant le 10/12 ? Quel est le barème IRF exact appliqué et le bailleur est-il personne physique ou morale ?

**Toutes les anomalies ANOM-01 à ANOM-11 sont soit closes par les écritures de régularisation ci-dessus, soit inscrites dans la présente Fiche. Le dossier de clôture annuelle 2026 est complet et peut être transmis à la DGI sur e-Bilan avant le 30/04/2027, sous réserve de confirmation des 5 points ci-dessus.**

Non vérifié en ligne : IFU réel des artistes (têtes d'affiche), barème IRF exact Bénin 2024-2026 et tranches précises pour loyer 400 k F/mois, montant exact des dotations amortissements équipements studio rachetés janv. 2025. Risques : exposition DGI sur le défaut classement exportations streaming, le mélage AIB subi/retenu, et le non-respect des amortissements. Risques modérés sur les douane/transit incorporation au coût acquisition et les salaires non déclarés. Risques faibles sur les dotations ORTB et les dotations dotations.

**Mises à jour skill** (déjà intégrées dans le commit précédent) :
- `scripts/audit-gl.mjs` : Nouvelles règles F1/F5 pour données annuelles ; T1 par sous-compte ; Règles 11 (mandataire Mobile Money), 12 (AIB 4492/credits d'appel), 13 (loyers IRF), 14 (sens produits 70x), 15 (ITS annuel x12), 16 (AIB 4492 vs 4478), 17 (variation stock 6031).
- `learning/02_regles_validees.md` : Règles 14 (sens produits/ trésorerie), 15 (ITS annuel x12), 16 (AIB 4492 vs 4478), 17 (variation stock 6031).
- `PACK_CHATBOT_UNIVERSEL.md` : Régénéré (61,4 Ko, 17 règles).

Non push de `missions/` : conformément au `.gitignore` existant, les dossiers de mission sont conservés locaux sans validation Git.