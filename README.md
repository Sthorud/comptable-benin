# Comptable & Auditeur Béninois (`comptable-benin`)

Skill d'expertise comptable, d'audit interne et de conformité fiscale conçu pour la **République du Bénin** (**SYSCOHADA Révisé**, **CGI 2026 / DGI**, **e-MECeF**, **CNSS**, normes **OECCA-Bénin** et directives **UEMOA**).

Fonctionne aussi bien dans les **agents de code** (OpenCode, Claude Code, Codex, Cursor, Pi Agent) avec exécution de scripts d'audit locaux que dans **n'importe quel chatbot web** (ChatGPT, Grok, Mistral, Qwen, Claude) via un pack autonome compilable en 1 clic.

---

## Architecture du Dépôt

```text
comptable-benin/
├── README.md                         # Documentation, installation & utilisation
├── SKILL.md                          # Orchestrateur (4 modes, workflow en 3 passes anti-oubli, veille)
├── PACK_CHATBOT_UNIVERSEL.md         # Version tout-en-un générée pour ChatGPT, Grok, Mistral, Qwen
├── DOSSIER_PERMANENT_CLIENT.md       # Fiche d'identité & seuils internes du client (anti-ambiguïté)
├── references/
│   ├── fiscalite-dgi-benin.md        # CGI 2026 (TVA 18%, AIB 1%/3%/5%, ITS, VPS 4%, CNSS, échéances)
│   ├── pratiques-uemoa-ohada.md      # 7 réflexes préventifs UEMOA & dossier annuel en 8 cycles OECCA
│   ├── regles-audit-18.md            # Catalogue des 18 règles bloquantes (F1 à P1)
│   ├── schemas-ecritures.md          # Schémas Débit/Crédit SYSCOHADA Révisé de régularisation
│   └── guides-logiciels.md           # Procédures Perfecto, Stata, e-MECeF, e-Services, e-CNSS, e-Bilan
├── updates/
│   └── 2026-reforme-aib-5pct.md      # Mises à jour réglementaires récentes (surcharge prioritaire)
├── learning/
│   └── 02_regles_validees.md         # Mémoire d'amélioration continue validée
└── scripts/
    ├── audit-gl.mjs                  # Moteur Node.js d'audit automatique sur Grand Livre CSV
    └── build-pack.mjs                # Compilateur vers PACK_CHATBOT_UNIVERSEL.md
```

---

## Installation & Utilisation

### 1. Dans un Agent de Code (OpenCode, Claude Code, Codex, Cursor)
Installe le skill directement depuis GitHub :
```bash
npx skills add Sthorud/comptable-benin --skill comptable-benin
```
*(Ou clone simplement ce dépôt dans `~/.config/opencode/skills/comptable-benin`).*

Pour lancer un audit automatique sur un export Grand Livre CSV (Perfecto / Sage / Excel) :
```bash
node scripts/audit-gl.mjs grand_livre.csv
```

### Santé du skill (recommandé avant tout dossier)
Avant de traiter un dossier client, vérifie l'intégrité de l'installation :
```bash
node scripts/doctor.mjs
```
Tous les voyants doivent être au vert : fichiers requis présents et non vides, `PACK_CHATBOT_UNIVERSEL.md` à jour, `.gitignore` confidentiel (`missions/`, `clients/`, `*.csv`), et nombre de règles validées compté.

### Graphe relationnel (Passe 1)
Chaque dossier de mission produit un graphe léger `01_graph_mission.json` reliant `tiers → piece_e_mecef → compte_syscohada → trésorerie → anomalie_id → écriture_id`, afin de garantir zéro perte de contexte sur les dossiers annuels longs.

### 3. Rapport client (prêt à imprimer en PDF) & Simulateur DGI

Génère un rapport client autonome `05_rapport_client.html` (CSS inclus, `@media print` optimisé) à partir du journal d'une mission :
```bash
node scripts/generate-dashboard.mjs missions/<dossier>/03_journal_ecritures.csv
```
Il affiche l'en-tête de mission, les KPI clés en FCFA (Produits, Charges, Résultat estimé, TVA nette, Social CNSS/ITS/VPS), le tableau des anomalies chiffrées et la checklist des échéances DGI/CNSS du 10 et du 15.

Option confidentialité (démos commerciales / captures d'écran sans fuite de données, inspiré de `cfo-stack --variant social`) : masque le nom du client et les montants exacts (`[CONFIDENTIEL]`) :
```bash
node scripts/generate-dashboard.mjs missions/<dossier>/03_journal_ecritures.csv --anon
```

Verrou ERP de date de clôture (inspiré d'OCA) : bloque toute écriture datée ≤ à la date de clôture :
```bash
node scripts/audit-gl.mjs missions/<dossier>/03_journal_ecritures.csv --lock-date 2026-12-31
```

### 2. Dans un Chatbot Grand Public (ChatGPT, Grok, Mistral, Qwen, Claude)
1. Génère ou télécharge le fichier unique **`PACK_CHATBOT_UNIVERSEL.md`** :
   ```bash
   node scripts/build-pack.mjs
   ```
2. Joins `PACK_CHATBOT_UNIVERSEL.md` dans ta conversation et envoie ta facture, ton tableau Excel/CSV ou ta question comptable.

---

## Les 4 Modes d'Intervention
1. **Mode 1 — Pilotage Quotidien** : Boutiques, dépôts de boissons, petits hôtels, jeunes entrepreneurs (trésorerie Caisse vs Mobile Money, marges, consignations, factures `e-MECeF`).
2. **Mode 2 — Déclarations & Clôture** : Échéances mensuelles du **10** (TVA, AIB, ITS, VPS) et du **15** (CNSS), clôture annuelle en 8 cycles OECCA-Bénin avant le **30 avril** sur `e-Bilan`.
3. **Mode 3 — Audit Défensif & Contrôle** : Préparation à un contrôle DGI, audit de Grand Livre/Balance selon les 18 règles bloquantes et constitution de la Piste d'Audit Fiable (PAF).
4. **Mode 4 — Conseil & Opérations Spéciales** : Choix du régime fiscal (`TPS` vs `Réel`), import/transit Port de Cotonou, retraitement du crédit-bail.
5. **Mode 5 — Simulateur d'Inspecteur DGI — Chiffrage du Risque Fiscal** : encadré « Exposition Contrôle DGI » (droits simples + majorations/pénalités de retard CGI Bénin), rapport client `generate-dashboard.mjs`, option `--anon`, verrou `--lock-date`.

---

## Avertissement Légal
Ce skill est un outil d'assistance à la pré-comptabilité, au contrôle interne et à la préparation fiscale. En République du Bénin, la certification légale et le visa des états financiers annuels déposés sur `e-Bilan` relèvent exclusivement d'un expert-comptable inscrit au tableau de l'**OECCA-Bénin**.
