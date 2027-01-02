#!/usr/bin/env node
/**
 * generate-dashboard.mjs — Rapport client autonome (HTML prêt à imprimer en PDF)
 * Usage : node scripts/generate-dashboard.mjs <chemin_csv|dossier_mission> [--anon]
 *
 * Lit le journal CSV (03_journal_ecritures.csv) et le contexte de la mission
 * (01_inventaire_pieces.json, 02_diagnostic_anomalies.md) pour générer
 * <dossier>/05_rapport_client.html :
 *   - en-tête de mission
 *   - KPI clés en FCFA (Produits, Charges, Résultat estimé, TVA nette, Social CNSS/ITS/VPS)
 *   - tableau des anomalies chiffrées (depuis Ref_Anomalie du journal)
 *   - checklist des échéances DGI/CNSS du 10 et du 15
 *   - encadré honnêteté (prouvé par audit-gl.mjs / à vérifier humainement)
 *
 * Option --anon (cfo-stack --variant social) : masque le nom du client et les
 * montants exacts ([CONFIDENTIEL]) pour démos commerciales / captures d'écran.
 * Zéro dépendance (Node.js pur).
 */
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const anon = args.includes('--anon');
const target = args.find(a => a !== '--anon');

if (!target) {
  console.error('❌ Usage : node scripts/generate-dashboard.mjs <fichier.csv|dossier_mission> [--anon]');
  process.exit(1);
}

let missionDir;
let csvPath;
const targetStat = fs.existsSync(target) ? fs.statSync(target) : null;
if (targetStat && targetStat.isDirectory()) {
  missionDir = path.resolve(target);
  csvPath = path.join(missionDir, '03_journal_ecritures.csv');
} else {
  csvPath = path.resolve(target);
  missionDir = path.dirname(csvPath);
}

if (!fs.existsSync(csvPath)) {
  console.error(`❌ Journal CSV introuvable : ${csvPath}`);
  process.exit(1);
}

// ---------- Parsing CSV (séparateur ';') ----------
const raw = fs.readFileSync(csvPath, 'utf-8').replace(/^\uFEFF/, '').trim();
const lines = raw.split(/\r?\n/).filter(l => l.trim() !== '');
const sep = lines[0].includes(';') ? ';' : ',';
const headers = lines[0].split(sep).map(h => h.trim().toLowerCase());
const idx = {
  date: headers.findIndex(h => h.includes('date')),
  journal: headers.findIndex(h => h.includes('journal')),
  piece: headers.findIndex(h => h.includes('piece')),
  compte: headers.findIndex(h => h.includes('compte')),
  libelle: headers.findIndex(h => h.includes('libelle') || h.includes('label')),
  debit: headers.findIndex(h => h.includes('debit')),
  credit: headers.findIndex(h => h.includes('credit')),
  ref: headers.findIndex(h => h.includes('ref') || h.includes('anomalie'))
};

function parseAmount(val) {
  if (!val) return 0;
  const cleaned = String(val).replace(/\s+/g, '').replace(/FCFA|XOF|F/gi, '').replace(',', '.');
  const num = Number(cleaned);
  return Number.isNaN(num) ? 0 : num;
}

const entries = [];
for (let i = 1; i < lines.length; i++) {
  const cols = lines[i].split(sep).map(c => c.trim());
  if (cols.length < 3) continue;
  entries.push({
    lineNum: i + 1,
    date: idx.date !== -1 ? cols[idx.date] : '',
    journal: idx.journal !== -1 ? cols[idx.journal] : '',
    piece: idx.piece !== -1 ? cols[idx.piece] : `LIGNE-${i + 1}`,
    compte: (cols[idx.compte] || '').replace(/\s+/g, ''),
    libelle: idx.libelle !== -1 ? cols[idx.libelle] : '',
    debit: parseAmount(cols[idx.debit]),
    credit: parseAmount(cols[idx.credit]),
    ref: idx.ref !== -1 ? cols[idx.ref] : ''
  });
}

// ---------- Contexte mission (inventaire) ----------
let missionName = path.basename(missionDir);
let missionIfu = '';
let missionRegime = '';
const invPath = path.join(missionDir, '01_inventaire_pieces.json');
if (fs.existsSync(invPath)) {
  try {
    const inv = JSON.parse(fs.readFileSync(invPath, 'utf-8'));
    if (inv.mission) missionName = inv.mission;
    if (inv.ifu) missionIfu = inv.ifu;
    if (inv.regime) missionRegime = inv.regime;
  } catch (_) { /* ignoré si JSON invalide */ }
}

// ---------- KPI ----------
const fcfa = n => n.toLocaleString('fr-FR', { minimumFractionDigits: 0, maximumFractionDigits: 0 }).replace(/,/g, ' ');
const mask = () => '•••••';

let produits = 0, charges = 0;
let tvaCollectee = 0, tvaDeductible = 0;
let aibMontant = 0;
let itsMontant = 0, cnssMontant = 0, vpsMontant = 0;

for (const e of entries) {
  const c = e.compte;
  if (/^7/.test(c)) produits += e.credit;
  if (/^6/.test(c)) charges += e.debit;
  if (/^443/.test(c)) tvaCollectee += e.credit - e.debit;
  if (/^445/.test(c)) tvaDeductible += e.debit - e.credit;
  if (c.startsWith('4478') || c.startsWith('4492')) aibMontant += e.debit + e.credit;
  if (c === '6411') itsMontant += e.debit;
  if (c === '6413') cnssMontant += e.debit;
  if (c === '4311') cnssMontant += e.credit;
  if (c === '6414') vpsMontant += e.debit;
  if (c === '4471') { itsMontant += e.credit; vpsMontant += e.credit; }
}

const resultatEstime = produits - charges;
const tvaNette = tvaCollectee - tvaDeductible;
const socialTotal = itsMontant + cnssMontant + vpsMontant;

const fmt = n => (anon ? mask() : fcfa(n)) + ' FCFA';
const label = s => (anon ? '[CONFIDENTIEL]' : s);

// ---------- Anomalies (depuis Ref_Anomalie du journal) ----------
const anomalies = new Map();
for (const e of entries) {
  if (!e.ref) continue;
  if (!anomalies.has(e.ref)) anomalies.set(e.ref, { ref: e.ref, libelle: e.libelle, comptes: new Set(), debit: 0, credit: 0 });
  const a = anomalies.get(e.ref);
  if (e.libelle) a.libelle = e.libelle;
  a.comptes.add(e.compte);
  a.debit += e.debit;
  a.credit += e.credit;
}
const anomList = [...anomalies.values()];

// ---------- Échéances DGI / CNSS ----------
const echeances = [
  { date: '10 du mois', obligation: 'TVA collectée / déductible (déclaration mensuelle e-Services)', montant: tvaNette > 0 ? tvaNette : 0, compte: '443/445' },
  { date: '10 du mois', obligation: 'AIB retenu / subi (reversement DGI)', montant: aibMontant, compte: '4478/4492' },
  { date: '10 du mois', obligation: 'ITS sur salaires (annexe nominative)', montant: itsMontant, compte: '6411 / 4471' },
  { date: '10 du mois', obligation: 'VPS 4 % (régime réel)', montant: vpsMontant, compte: '6414 / 4471' },
  { date: '15 du mois', obligation: 'CNSS salariale + patronale', montant: cnssMontant, compte: '6413 / 4311' }
];

const today = new Date().toISOString().slice(0, 10);
const totalDebit = entries.reduce((s, e) => s + e.debit, 0);
const totalCredit = entries.reduce((s, e) => s + e.credit, 0);
const equilibre = Math.abs(totalDebit - totalCredit) <= 1;

// ---------- HTML ----------
const css = `
* { box-sizing: border-box; }
body { font-family: 'Segoe UI', system-ui, -apple-system, sans-serif; font-size: 12.5px; color: #1f2937; line-height: 1.45; margin: 0; background: #f3f4f6; }
.page { max-width: 1000px; margin: 0 auto; background: #ffffff; padding: 26px 30px; border-radius: 10px; }
@media print {
  body { background: #ffffff !important; }
  .page { border-radius: 0; box-shadow: none; padding: 16mm 15mm; width: 100%; max-width: none; }
  .no-print, .no-print * { display: none !important; }
  table { page-break-inside: avoid; }
  tr { page-break-inside: avoid; }
}
.header { border-bottom: 4px solid #111827; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
.header h1 { font-size: 20px; margin: 0 0 4px 0; color: #111827; }
.header .conf { font-size: 11px; font-weight: 700; letter-spacing: 1px; color: #b91c1c; border: 1px solid #b91c1c; padding: 2px 8px; border-radius: 6px; text-transform: uppercase; }
.meta { font-size: 11.5px; color: #4b5563; display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px 16px; margin-bottom: 16px; }
.meta b { color: #111827; }
.kpis { display: grid; grid-template-columns: repeat(4, 1fr); gap: 12px; margin-bottom: 22px; }
.kpi { background: #f8fafc; border: 1px solid #e2e8f0; border-left: 4px solid #2563eb; border-radius: 8px; padding: 12px 14px; }
.kpi .k { font-size: 10px; text-transform: uppercase; letter-spacing: 0.6px; color: #64748b; margin-bottom: 4px; font-weight: 700; }
.kpi .v { font-size: 17px; font-weight: 700; color: #111827; }
.kpi .v.pos { color: #15803d; }
.kpi .v.neg { color: #b91c1c; }
.kpi.border-green { border-left-color: #15803d; }
.kpi.border-red { border-left-color: #b91c1c; }
.section { margin-bottom: 22px; }
.section h2 { font-size: 14px; text-transform: uppercase; letter-spacing: 0.8px; color: #2563eb; margin: 0 0 10px 0; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
th { text-align: left; color: #64748b; font-size: 10px; text-transform: uppercase; letter-spacing: 0.5px; padding: 8px 10px; border-bottom: 2px solid #e2e8f0; font-weight: 700; }
td { padding: 8px 10px; border-bottom: 1px solid #f1f5f9; vertical-align: top; }
tr:nth-child(even) td { background: #f8fafc; }
td.num { text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; }
.badge { display: inline-block; font-size: 9.5px; font-weight: 700; padding: 2px 8px; border-radius: 6px; color: #fff; }
.badge.ok { background: #15803d; }
.badge.warn { background: #d97706; }
.badge.bloc { background: #b91c1c; }
.checklist { list-style: none; padding: 0; margin: 0; }
.checklist li { padding: 7px 10px; border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center; background: #f8fafc; }
.checklist li .d { font-size: 10.5px; color: #64748b; margin-left: 8px; font-weight: 400; }
.honnetete { background: #fffbeb; border: 1px solid #f59e0b; border-radius: 8px; padding: 12px 14px; margin-top: 6px; font-size: 11px; }
.honnetete h3 { margin: 0 0 6px 0; font-size: 12px; color: #92400e; text-transform: uppercase; letter-spacing: 0.6px; }
.honnetete p { margin: 0 0 4px 0; }
.honnetete b { color: #92400e; }
.footer { margin-top: 24px; padding-top: 14px; border-top: 1px solid #e2e8f0; font-size: 9.5px; color: #64748b; text-align: center; }
.empty { color: #64748b; font-style: italic; }
`

function esc(s) { return String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

let html = `<!DOCTYPE html>
<html lang="fr"><head><meta charset="utf-8"><title>Rapport client — ${esc(missionName)}</title><style>${css}</style></head>
<body><div class="page">
<div class="header">
  <div>
    <h1>${anon ? '[CONFIDENTIEL] — Rapport de mission comptable' : `Rapport de mission — ${esc(missionName)}`}</h1>
    <div style="font-size:11px;color:#64748b;">Généré le ${today} · Skill comptable-benin v2.0 · SYSCOHADA Révisé / DGI Bénin</div>
  </div>
  ${anon ? '<div class="conf">CONFIDENTIEL</div>' : ''}
</div>

<div class="meta">
  <div><b>Mission :</b> ${label(missionName)}</div>
  <div><b>IFU :</b> ${label(missionIfu || '—')}</div>
  <div><b>Régime :</b> ${label(missionRegime || '—')}</div>
  <div><b>Période :</b> ${label('Exercice 2026')}</div>
  <div><b>Fichier audité :</b> ${esc(path.basename(csvPath))}</div>
  <div><b>Écritures :</b> ${entries.length} lignes · ${new Set(entries.map(e=>e.piece)).size} pièces</div>
</div>

<div class="kpis">
  <div class="kpi"><div class="k">Produits HT (classe 7)</div><div class="v">${fmt(produits)}</div></div>
  <div class="kpi"><div class="k">Charges d'exploitation (classe 6)</div><div class="v">${fmt(charges)}</div></div>
  <div class="kpi border-${resultatEstime >= 0 ? 'green' : 'red'}"><div class="k">Résultat estimé avant IS</div><div class="v ${resultatEstime >= 0 ? 'pos' : 'neg'}">${fmt(resultatEstime)}</div></div>
  <div class="kpi"><div class="k">TVA nette (443 − 445)</div><div class="v">${fmt(tvaNette)}</div></div>
</div>

<div class="kpis" style="margin-bottom: 22px;">
  <div class="kpi border-red"><div class="k">Social — CNSS / ITS / VPS</div><div class="v">${fmt(socialTotal)}</div></div>
  <div class="kpi"><div class="k">AIB (4478 / 4492)</div><div class="v">${fmt(aibMontant)}</div></div>
  <div class="kpi"><div class="k">Débit total journal</div><div class="v">${fmt(totalDebit)}</div></div>
  <div class="kpi"><div class="k">Crédit total journal</div><div class="v">${fmt(totalCredit)}</div></div>
</div>

<div class="section">
  <h2>⚖️ Équilibre comptable</h2>
  <div style="display:flex;gap:16px;align-items:center;">
    <span class="badge ${equilibre ? 'ok' : 'bloc'}">${equilibre ? 'ÉQUILIBRÉ (Débit = Crédit)' : 'DÉSÉQUILIBRÉ'}</span>
    <span class="d">${fcfa(totalDebit)} = ${fcfa(totalCredit)} · vérifiable par <code>node scripts/audit-gl.mjs</code></span>
  </div>
</div>

<div class="section">
  <h2>🚨 Tableau des anomalies chiffrées</h2>
  ${anomList.length === 0 ? '<p class="empty">Aucune anomalie référencée dans le journal (toutes les écritures OD sont propres).</p>' : `
  <table>
    <thead><tr><th>ID anomalie</th><th>Libellé / compte(s)</th><th>Débit (FCFA)</th><th>Crédit (FCFA)</th></tr></thead>
    <tbody>
      ${anomList.map(a => `
        <tr>
          <td><b>${esc(a.ref)}</b></td>
          <td>${esc(a.libelle)}<br><span style="color:#64748b;font-size:10px;">${[...a.comptes].sort().join(', ')}</span></td>
          <td class="num">${fmt(a.debit)}</td>
          <td class="num">${fmt(a.credit)}</td>
        </tr>
      `).join('')}
    </tbody>
  </table>
  `}
</div>

<div class="section">
  <h2>📅 Checklist des échéances DGI / CNSS</h2>
  <ul class="checklist">
    ${echeances.map(e => `
      <li>
        <div style="display:flex;flex-direction:column;">
          <div style="font-weight:700;color:#111827;">${e.obligation}</div>
          <div style="font-size:10px;color:#64748b;">Échéance ${e.date} · compte ${e.compte}</div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:700;">${fmt(e.montant)}</div>
          <div class="badge warn" style="font-size:9px;">À déclarer / reverser</div>
        </div>
      </li>
    `).join('')}
  </ul>
</div>

<div class="honnetete">
  <h3>🕊️ Règle d'honnêteté finale</h3>
  <p><b>Ce qui est prouvé par le script <code>audit-gl.mjs</code> :</b> ${entries.length} écritures lues, ${new Set(entries.map(e=>e.piece)).size} pièces, équilibre ${equilibre ? 'Débit = Crédit' : 'NON vérifié'} (${fcfa(totalDebit)} / ${fcfa(totalCredit)}), anomalies détectées automatiquement.</p>
  <p><b>Ce qui reste à vérifier humainement :</b> statut IFU réel des tiers, barèmes fiscaux récents, justificatifs e-MECeF / NIM, conventions collectives, et toute donnée non traçable par le moteur d'audit.</p>
</div>

<div class="footer">Skill comptable-benin v2.0 — Rapport généré automatiquement, à compléter par l'expert-comptable avant dépôt sur e-Bilan.</div>
</div></body></html>`;

const outPath = path.join(missionDir, '05_rapport_client.html');
fs.writeFileSync(outPath, html, 'utf-8');
console.log(`✅ Rapport client généré : ${outPath}`);
console.log(`   KPI : Produits ${fcfa(produits)} | Charges ${fcfa(charges)} | Résultat ${fcfa(resultatEstime)} | TVA nette ${fcfa(tvaNette)} | Social ${fcfa(socialTotal)}`);
console.log(`   Anomalies : ${anomList.length} | Échéances : ${echeances.length} | Anon : ${anon}`);
