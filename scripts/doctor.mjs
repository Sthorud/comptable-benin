#!/usr/bin/env node
/**
 * docteur du skill comptable-benin
 * Vérifie l'intégrité de l'installation et la confidentialité du dépôt.
 * Usage : node scripts/doctor.mjs
 * Zéro dépendance (Node.js pur).
 */
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
let ok = true;
const checks = [];

function check(name, condition, detail = '') {
  const status = condition ? '✅' : '❌';
  if (!condition) ok = false;
  checks.push(`${status} ${name}${detail ? ' — ' + detail : ''}`);
}

// 1. Fichiers requis : présence ET taille non vide
const requiredFiles = [
  'SKILL.md',
  'DOSSIER_PERMANENT_CLIENT.md',
  'learning/02_regles_validees.md',
  'scripts/audit-gl.mjs',
  'scripts/build-pack.mjs',
];
for (const f of requiredFiles) {
  const p = path.join(root, f);
  const exists = fs.existsSync(p);
  const nonEmpty = exists && fs.statSync(p).size > 0;
  check(`Fichier ${f}`, nonEmpty, exists ? `(taille ${fs.statSync(p).size} o)` : 'ABSENT');
}

// 2. Les 5 fichiers de references/
const refs = [
  'references/fiscalite-dgi-benin.md',
  'references/pratiques-uemoa-ohada.md',
  'references/regles-audit-18.md',
  'references/schemas-ecritures.md',
  'references/guides-logiciels.md',
];
for (const f of refs) {
  const p = path.join(root, f);
  const exists = fs.existsSync(p);
  const nonEmpty = exists && fs.statSync(p).size > 0;
  check(`Référence ${f}`, nonEmpty, exists ? `(taille ${fs.statSync(p).size} o)` : 'ABSENTE');
}

// 3. Dossier updates/ non vide
const updatesDir = path.join(root, 'updates');
const updatesExist = fs.existsSync(updatesDir);
const updatesFiles = updatesExist ? fs.readdirSync(updatesDir).filter(f => f.endsWith('.md')) : [];
check('Dossier updates/ non vide', updatesExist && updatesFiles.length > 0, updatesFiles.length ? `${updatesFiles.length} fichier(s)` : 'ABSENT OU VIDE');

// 4. PACK_CHATBOT_UNIVERSEL.md présent et pas plus ancien que SKILL.md ou 02_regles_validees.md
const pack = path.join(root, 'PACK_CHATBOT_UNIVERSEL.md');
const packExists = fs.existsSync(pack);
let packAjour = false;
let packDetail = '';
if (packExists) {
  const packTime = fs.statSync(pack).mtimeMs;
  let oldest = 0;
  for (const f of ['SKILL.md', 'learning/02_regles_validees.md']) {
    const fp = path.join(root, f);
    if (fs.existsSync(fp)) oldest = Math.max(oldest, fs.statSync(fp).mtimeMs);
  }
  packAjour = packTime >= oldest;
  packDetail = packAjour ? 'à jour' : `plus ancien que SKILL.md / 02_regles_validees.md`;
} else {
  packDetail = 'ABSENT';
}
check(`PACK_CHATBOT_UNIVERSEL.md`, packExists && packAjour, packDetail);
if (packExists && !packAjour) {
  checks.push('   ⚠️ Alerte : relancer `node scripts/build-pack.mjs` pour régénérer le pack.');
}

// 5. Confidentialité : .gitignore ignore missions/, clients/, *.csv
const gitignore = path.join(root, '.gitignore');
let gitignoreOk = false;
let giDetail = '';
if (!fs.existsSync(gitignore)) {
  giDetail = 'ABSENT — créez .gitignore avec missions/, clients/, *.csv';
} else {
  const content = fs.readFileSync(gitignore, 'utf-8');
  const hasMissions = content.includes('missions/');
  const hasClients = content.includes('clients/');
  const hasCsv = content.includes('*.csv');
  gitignoreOk = hasMissions && hasClients && hasCsv;
  giDetail = `missions/:${hasMissions ? '✅' : '❌'} clients/:${hasClients ? '✅' : '❌'} *.csv:${hasCsv ? '✅' : '❌'}`;
}
check('.gitignore (missions/, clients/, *.csv)', gitignoreOk, giDetail);

// 6. Nombre exact de règles validées dans learning/02_regles_validees.md
let reglesCount = '?';
let reglesIds = [];
const reglesFile = path.join(root, 'learning/02_regles_validees.md');
if (fs.existsSync(reglesFile)) {
  const text = fs.readFileSync(reglesFile, 'utf-8');
  const ids = new Set();
  for (const m of text.matchAll(/^##\s*Règle\s+(\d+)/gm)) ids.add(Number(m[1]));
  for (const m of text.matchAll(/^(\d{1,2})\.\s+\*\*/gm)) ids.add(Number(m[1]));
  reglesIds = [...ids].sort((a, b) => a - b);
  reglesCount = reglesIds.length;
}
check(`Règles validées dans learning/02_regles_validees.md`, reglesCount !== '?', `${reglesCount} règle(s)${reglesIds.length ? ' (IDs : ' + reglesIds.join(', ') + ')' : ''}`);

// Rapport
console.log('\n=============================================================');
console.log('🩺 DOCTEUR — Skill comptable-benin (diagnostic d’installation)');
console.log('=============================================================');
for (const c of checks) console.log(c);
console.log('-------------------------------------------------------------');
console.log(ok ? '✅ TOUS LES VOYANTS SONT AU VERT' : '🚨 UN OU PLUSIEURS VOYANTS SONT AU ROUGE');
console.log('=============================================================\n');

process.exit(ok ? 0 : 1);
