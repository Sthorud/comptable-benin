#!/usr/bin/env node
/**
 * Compilateur Universel — Génère PACK_CHATBOT_UNIVERSEL.md
 * Fusionne toute la doctrine SYSCOHADA / DGI Bénin / UEMOA en un seul fichier
 * utilisable dans n'importe quel chatbot (ChatGPT, Grok, Mistral, Qwen, Claude).
 * Usage : node scripts/build-pack.mjs
 */

import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const outFile = path.join(rootDir, 'PACK_CHATBOT_UNIVERSEL.md');

function readIfExists(relPath) {
  const fullPath = path.join(rootDir, relPath);
  if (!fs.existsSync(fullPath)) return '';
  return fs.readFileSync(fullPath, 'utf-8').replace(/^---[\s\S]*?---\s*/, '').trim();
}

function readFolderSorted(relFolder) {
  const folderPath = path.join(rootDir, relFolder);
  if (!fs.existsSync(folderPath)) return '';
  const files = fs.readdirSync(folderPath)
    .filter(f => f.endsWith('.md'))
    .sort();
  return files.map(f => {
    const content = fs.readFileSync(path.join(folderPath, f), 'utf-8').trim();
    return `### [${relFolder}/${f}]\n\n${content}`;
  }).join('\n\n---\n\n');
}

const today = new Date().toISOString().slice(0, 10);

const header = `# PACK UNIVERSEL — EXPERT-COMPTABLE & AUDITEUR BÉNINOIS (SYSCOHADA RÉVISÉ / DGI / UEMOA)
*Version compilée automatiquement le ${today} — Compatible ChatGPT, Grok, Mistral, Qwen, Claude, Gemini.*

## MODE D'EMPLOI POUR L'UTILISATEUR (COPIER-COLLER OU PIÈCE JOINTE)
1. **Joins ce fichier** (ou colle son contenu) dans ta conversation avec ton assistant IA.
2. **Précise ta demande** en joignant ta facture, ton tableau Excel/CSV ou ta question (ex. : *"Audite ce Grand Livre CSV"*, *"Prépare mes déclarations DGI du 10"*, *"Donne-moi les écritures Perfecto pour cette facture"*).
3. **Réponds aux questions de cadrage** si l'IA te demande ton régime fiscal (\`TPS\` vs \`Réel\`) avant de passer les écritures.

## INSTRUCTIONS SYSTÈME POUR L'IA (SANS TERMINAL)
- Tu n'as pas accès au script \`audit-gl.mjs\` dans cette interface web : tu dois donc **exécuter mentalement et rigoureusement** le contrôle des 18 règles (\`F1\` à \`P1\`) ligne par ligne.
- Applique obligatoirement le **Workflow en 3 Passes** (1. Inventaire des pièces → 2. Diagnostic des anomalies avec ID \`ANOM-01\`... → 3. Écritures SYSCOHADA équilibrées Débit = Crédit + Tableau de Réconciliation final).
- Ne devine jamais le régime fiscal ou les seuils d'un client : pose 3 à 5 questions courtes si le contexte manque.

---
`;

const sections = [
  { title: '1. CERVEAU & MÉTHODOLOGIE (SKILL.md)', body: readIfExists('SKILL.md') },
  { title: '2. MISES À JOUR RÉGLEMENTAIRES RÉCENTES (updates/)', body: readFolderSorted('updates') },
  { title: '3. DOCTRINE APPRISE & RÈGLES VALIDÉES (learning/)', body: readFolderSorted('learning') },
  { title: '4. FICHE D’IDENTITÉ & DOSSIER PERMANENT CLIENT', body: readIfExists('DOSSIER_PERMANENT_CLIENT.md') },
  { title: '5. RÉFÉRENTIEL FISCAL & SOCIAL BÉNIN (CGI 2026)', body: readIfExists('references/fiscalite-dgi-benin.md') },
  { title: '6. PRATIQUES D’AUDIT UEMOA & 8 CYCLES OECCA-BÉNIN', body: readIfExists('references/pratiques-uemoa-ohada.md') },
  { title: '7. CATALOGUE DES 18 RÈGLES BLOQUANTES (F1 À P1)', body: readIfExists('references/regles-audit-18.md') },
  { title: '8. SCHÉMAS D’ÉCRITURES SYSCOHADA RÉVISÉ', body: readIfExists('references/schemas-ecritures.md') },
  { title: '9. GUIDES LOGICIELS & PORTAILS (PERFECTO, STATA, e-MECeF, e-BILAN)', body: readIfExists('references/guides-logiciels.md') }
];

const assembled = header + sections
  .filter(s => s.body.length > 0)
  .map(s => `# ${s.title}\n\n${s.body}`)
  .join('\n\n=================================================================\n\n');

fs.writeFileSync(outFile, assembled, 'utf-8');
const sizeKo = (Buffer.byteLength(assembled, 'utf-8') / 1024).toFixed(1);
console.log(`✅ PACK_CHATBOT_UNIVERSEL.md généré avec succès (${sizeKo} Ko).`);
