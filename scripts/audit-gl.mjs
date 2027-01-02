#!/usr/bin/env node
/**
 * Moteur d'Audit Automatique SYSCOHADA Révisé / DGI Bénin
 * Usage : node scripts/audit-gl.mjs <chemin_vers_grand_livre.csv>
 * Format CSV attendu (séparateur ';') : Date;Journal;Piece;Compte;Libelle;Debit;Credit
 */

import fs from 'node:fs';

const filePath = process.argv[2];
if (!filePath || !fs.existsSync(filePath)) {
  console.error('❌ Fichier introuvable. Usage : node scripts/audit-gl.mjs grand_livre.csv [--lock-date YYYY-MM-DD]');
  process.exit(1);
}

// Verrou ERP : date de clôture (--lock-date YYYY-MM-DD)
let lockDate = null;
for (let a = 2; a < process.argv.length; a++) {
  if (process.argv[a] === '--lock-date' && process.argv[a + 1]) {
    lockDate = process.argv[a + 1];
    a++;
  }
}

const raw = fs.readFileSync(filePath, 'utf-8').replace(/^\uFEFF/, '').trim();
const lines = raw.split(/\r?\n/).filter(l => l.trim() !== '');

if (lines.length < 2) {
  console.error('❌ Le fichier CSV est vide ou ne contient que l’en-tête.');
  process.exit(1);
}

const sep = lines[0].includes(';') ? ';' : ',';
const headers = lines[0].split(sep).map(h =>
  h.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
);

const idx = {
  date: headers.findIndex(h => h.includes('date')),
  journal: headers.findIndex(h => h.includes('journal') || h === 'jnl'),
  piece: headers.findIndex(h => h.includes('piece') || h.includes('ref')),
  compte: headers.findIndex(h => h.includes('compte')),
  libelle: headers.findIndex(h => h.includes('libelle') || h.includes('label')),
  debit: headers.findIndex(h => h.includes('debit')),
  credit: headers.findIndex(h => h.includes('credit'))
};

if (idx.compte === -1 || idx.debit === -1 || idx.credit === -1) {
  console.error('❌ Colonnes obligatoires manquantes (Compte, Debit, Credit). En-têtes détectés :', headers.join(', '));
  process.exit(1);
}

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
    compte: cols[idx.compte].replace(/\s+/g, ''),
    libelle: idx.libelle !== -1 ? cols[idx.libelle] : '',
    debit: parseAmount(cols[idx.debit]),
    credit: parseAmount(cols[idx.credit])
  });
}

const anomalies = [];
let anomCounter = 1;
function addAnom(rule, severity, detail, lineNum = null) {
  const id = `ANOM-${String(anomCounter++).padStart(2, '0')}`;
  anomalies.push({ id, rule, severity, lineNum, detail });
}

// 1. Équilibre global Débit = Crédit
const totalDebit = entries.reduce((acc, e) => acc + e.debit, 0);
const totalCredit = entries.reduce((acc, e) => acc + e.credit, 0);
if (Math.abs(totalDebit - totalCredit) > 1) {
  addAnom('EQ-01', 'BLOQUANT', `Déséquilibre global Grand Livre : Débit (${totalDebit.toLocaleString('fr-FR')}) ≠ Crédit (${totalCredit.toLocaleString('fr-FR')})`);
}

// Regroupement par pièce comptable
const byPiece = new Map();
for (const e of entries) {
  if (!byPiece.has(e.piece)) byPiece.set(e.piece, []);
  byPiece.get(e.piece).push(e);
}

for (const [piece, rows] of byPiece.entries()) {
  const pDebit = rows.reduce((s, r) => s + r.debit, 0);
  const pCredit = rows.reduce((s, r) => s + r.credit, 0);
  if (Math.abs(pDebit - pCredit) > 1) {
    addAnom('EQ-02', 'BLOQUANT', `Pièce "${piece}" déséquilibrée : Débit ${pDebit} ≠ Crédit ${pCredit}`, rows[0].lineNum);
  }

  // F1 : TVA déductible (4451 / 4452) sans référence normalisée e-MECeF/NIM
  const tvaDedRows = rows.filter(r => (r.compte.startsWith('4451') || r.compte.startsWith('4452')) && r.debit > 0);
  if (tvaDedRows.length > 0) {
    const fullText = rows.map(r => `${r.piece} ${r.libelle}`).join(' ').toUpperCase();
    const hasForbidden = /(PROFORMA|RECU|TICKET|DEVIS|SANS FACTURE)/.test(fullText);
    const hasMecef = /(MECEF|NIM|[A-Z0-9]{24}|EMECEF|FV)/.test(fullText);
    if (hasForbidden || !hasMecef) {
      addAnom('F1', 'BLOQUANT', `Pièce "${piece}" : TVA déductible (${tvaDedRows[0].debit} FCFA) sur pièce sans référence e-MECeF/NIM valide ou portant mention interdite.`, tvaDedRows[0].lineNum);
    }
  }

  // F2 : Cohérence taux TVA 18 %
  const baseHT = rows.filter(r => /^[67]/.test(r.compte)).reduce((s, r) => s + r.debit + r.credit, 0);
  const tvaAmt = rows.filter(r => r.compte.startsWith('443') || r.compte.startsWith('445')).reduce((s, r) => s + r.debit + r.credit, 0);
  if (baseHT > 0 && tvaAmt > 0) {
    const expectedTva = baseHT * 0.18;
    if (Math.abs(tvaAmt - expectedTva) > 5) {
      addAnom('F2', 'BLOQUANT', `Pièce "${piece}" : Écart TVA 18 % (Base HT = ${baseHT}, TVA saisie = ${tvaAmt}, Attendu = ${Math.round(expectedTva)} FCFA).`, rows[0].lineNum);
    }
  }

  // F3 : Contrôle taux AIB (1 %, 3 % ou 5 % IFU désactivé)
  const aibRows = rows.filter(r => r.compte.startsWith('4478') || r.compte.startsWith('4492'));
  if (aibRows.length > 0 && baseHT > 0) {
    const aibAmt = aibRows.reduce((s, r) => s + r.debit + r.credit, 0);
    const ratio = aibAmt / baseHT;
    const validRates = [0.01, 0.03, 0.05];
    const isClose = validRates.some(rate => Math.abs(aibAmt - baseHT * rate) <= 2);
    if (!isClose) {
      addAnom('F3', 'BLOQUANT', `Pièce "${piece}" : Taux AIB anormal (${(ratio * 100).toFixed(2)} % — Montant ${aibAmt} sur base ${baseHT}).`, aibRows[0].lineNum);
    } else if (Math.abs(aibAmt - baseHT * 0.05) <= 2) {
      addAnom('F3-5%', 'ALERTE FISCALE', `Pièce "${piece}" : AIB à 5 % détecté (${aibAmt} FCFA) → Vérifier statut IFU désactivé sur cfisc.impots.bj (Réforme sept. 2026).`, aibRows[0].lineNum);
    }
  }

  // T3 : Achat saisi directement en Caisse (571) sans compte fournisseur (401) > 50 000 FCFA
  const hasCaisseCredit = rows.some(r => r.compte.startsWith('571') && r.credit > 50000);
  const hasChargeDebit = rows.some(r => /^6/.test(r.compte) && r.debit > 50000);
  const hasFournisseur = rows.some(r => r.compte.startsWith('401'));
  if (hasCaisseCredit && hasChargeDebit && !hasFournisseur) {
    addAnom('T3', 'ALERTE', `Pièce "${piece}" : Achat > 50 000 FCFA payé directement par Caisse (571) sans passage par compte Fournisseur (401).`, rows[0].lineNum);
  }
}

// Contrôles ligne par ligne et soldes par compte
const seenDup = new Set();
const caissesParCompte = new Map();
const soldesParCompte = new Map();

for (const e of entries) {
  // Accumulation soldes
  const prev = soldesParCompte.get(e.compte) || { debit: 0, credit: 0 };
  prev.debit += e.debit;
  prev.credit += e.credit;
  soldesParCompte.set(e.compte, prev);

  // T1 : Collecte mouvements Caisse 571 par sous-compte
  if (e.compte.startsWith('571')) {
    if (!caissesParCompte.has(e.compte)) caissesParCompte.set(e.compte, []);
    caissesParCompte.get(e.compte).push(e);
  }

  // T2 : Doublons exacts (Compte + Date + Montant)
  const amt = e.debit > 0 ? `D:${e.debit}` : `C:${e.credit}`;
  const dupKey = `${e.compte}|${e.date}|${amt}`;
  if ((e.compte.startsWith('401') || e.compte.startsWith('411') || /^6/.test(e.compte)) && seenDup.has(dupKey)) {
    addAnom('T2', 'BLOQUANT', `Doublon potentiel détecté sur compte ${e.compte} le ${e.date} (${amt} FCFA — Pièce "${e.piece}").`, e.lineNum);
  }
  seenDup.add(dupKey);

  // F5 : Règlement fournisseur en espèces > 100 000 FCFA, hors transferts internes (52/57/585)
  const pieceRows = byPiece.get(e.piece) || [];
  const hasTresorerieContrepartie = pieceRows.some(r =>
    r.debit > 0 && r.lineNum !== e.lineNum &&
    (r.compte.startsWith('52') || r.compte.startsWith('57') || r.compte.startsWith('585'))
  );
  if (e.compte.startsWith('571') && e.credit > 100000 && !hasTresorerieContrepartie) {
    addAnom('F5', 'ALERTE FISCALE', `Décaissement espèces > 100 000 FCFA (${e.credit} FCFA le ${e.date}, Pièce "${e.piece}") → Risque rejet déductibilité CGI Bénin.`, e.lineNum);
  }

  // S1 : Frais accessoires en classe 6 liés à immobilisation
  if ((e.compte.startsWith('612') || e.compte.startsWith('632') || e.compte.startsWith('646')) && e.debit > 0) {
    if (/(DOUANE|TRANSIT|FRET|INSTALLATION|MISE EN SERVICE|VEHICULE|MACHINE|GROUPE ELECTROGENE)/i.test(e.libelle)) {
      addAnom('S1', 'BLOQUANT', `Frais accessoire d'immobilisation enregistré en charge (${e.compte} : ${e.debit} FCFA — "${e.libelle}") → À incorporer en Classe 2.`, e.lineNum);
    }
  }

  // S2 : Petit matériel immobilisé (< 100 000 FCFA) ou grosse immobilisation en charge (> 500 000 FCFA)
  if ((e.compte.startsWith('241') || e.compte.startsWith('244')) && e.debit > 0 && e.debit < 100000) {
    addAnom('S2', 'ALERTE', `Bien de faible valeur (< 100 000 FCFA : ${e.debit} FCFA) enregistré en immobilisation (${e.compte}).`, e.lineNum);
  }
  if ((e.compte.startsWith('6055') || e.compte.startsWith('6056')) && e.debit > 500000) {
    addAnom('S2', 'ALERTE', `Achat > 500 000 FCFA (${e.debit} FCFA) passé en fournitures (${e.compte}) → Vérifier s'il s'agit d'une immobilisation.`, e.lineNum);
  }

  // C4 : Pénalités et amendes fiscales
  if (e.compte.startsWith('647') || /(AMENDE|PENALITE|MAJORATION|CNSS RETARD)/i.test(e.libelle)) {
    if (e.debit > 0) {
      addAnom('C4', 'INFO CLÔTURE', `Charge non déductible détectée (${e.compte} : ${e.debit} FCFA — "${e.libelle}") → À réintégrer au résultat fiscal IS/IBA.`, e.lineNum);
    }
  }
}

// ============ Verrous métier ERP (OCA) ============

// 1. lock-date : blocage des écritures datées ≤ date de clôture verrouillée
if (lockDate) {
  for (const e of entries) {
    if (e.date && e.date <= lockDate) {
      addAnom('LOCK-DATE', 'BLOQUANT', `Écriture datée ${e.date} ≤ date de clôture verrouillée ${lockDate} (Pièce "${e.piece}", Ligne ${e.lineNum}).`, e.lineNum);
    }
  }
}

// 2. partner-required : compte tiers (401x / 411x) sans identifiant ni nom explicite dans le libellé
for (const e of entries) {
  if ((e.compte.startsWith('401') || e.compte.startsWith('411')) && (e.debit + e.credit > 0)) {
    const hasName = /[A-Za-zÀ-ÿ]{2,}/.test(e.libelle);
    const hasId = /\b\d{6,}\b/.test(e.libelle);
    if (!hasName && !hasId) {
      addAnom('PARTNER-REQUIRED', 'ALERTE', `Compte tiers ${e.compte} sans identifiant/nom explicite dans le libellé : "${e.libelle}" (Pièce "${e.piece}", Ligne ${e.lineNum}).`, e.lineNum);
    }
  }
}

// 3. netting : même libellé présent en client (411) et en fournisseur (401) → compensation légale
const byLabel = new Map();
for (const e of entries) {
  const key = e.libelle.trim().toLowerCase();
  if (!key) continue;
  if (!byLabel.has(key)) byLabel.set(key, new Set());
  byLabel.get(key).add(e.compte);
}
for (const [key, comptes] of byLabel) {
  const comptesArr = [...comptes];
  const has411 = comptesArr.some(c => c.startsWith('411'));
  const has401 = comptesArr.some(c => c.startsWith('401'));
  if (has411 && has401) {
    addAnom('NETTING', 'INFO', `Compensation tiers possible : libellé "${key}" présent en client (411) et fournisseur (401) — proposer une compensation légale.`);
  }
}

// T1 : Contrôle chronologique Caisse négative, séparément par sous-compte
for (const compte of [...caissesParCompte.keys()].sort()) {
  const caisseEntries = caissesParCompte.get(compte);
  caisseEntries.sort((a, b) => a.date.localeCompare(b.date) || a.lineNum - b.lineNum);
  let soldeCaisse = 0;
  for (const c of caisseEntries) {
    soldeCaisse += c.debit - c.credit;
    if (soldeCaisse < -0.5) {
      addAnom('T1', 'BLOQUANT', `Caisse ${compte} négative détectée le ${c.date} (Pièce "${c.piece}") : solde cumulé = ${soldeCaisse.toLocaleString('fr-FR')} FCFA.`, c.lineNum);
      break;
    }
  }
}

// T4 & S3 : Vérification des soldes de clôture (471, 585, 411, 401)
for (const [compte, tot] of soldesParCompte.entries()) {
  const solde = tot.debit - tot.credit;
  if ((compte.startsWith('471') || compte.startsWith('585')) && Math.abs(solde) > 1) {
    addAnom('T4', 'BLOQUANT', `Compte d'attente ou virement interne (${compte}) non soldé : solde = ${solde.toLocaleString('fr-FR')} FCFA.`);
  }
  if (compte === '411' && solde < -1) {
    addAnom('S3', 'ALERTE CLÔTURE', `Compte collectif Clients (411) globalement créditeur (${solde.toLocaleString('fr-FR')} FCFA) → Reclasser les avances clients en 4191.`);
  }
  if (compte === '401' && solde > 1) {
addAnom('S3', 'ALERTE CLÔTURE', `Compte collectif Fournisseurs (401) globalement débiteur (+${solde.toLocaleString('fr-FR')} FCFA) → Reclasser les avances fournisseurs en 4091.`);
  }
}

// Affichage du rapport structuré (Passe 2)
console.log(`\n=============================================================`);
console.log(`📊 RAPPORT D'AUDIT COMPTABLE & FISCAL — SYSCOHADA / DGI BÉNIN`);
console.log(`=============================================================`);
console.log(`Fichier analysé : ${filePath}`);
console.log(`Écritures lues  : ${entries.length} lignes | Pièces : ${byPiece.size}`);
console.log(`Total Débit     : ${totalDebit.toLocaleString('fr-FR')} FCFA`);
console.log(`Total Crédit    : ${totalCredit.toLocaleString('fr-FR')} FCFA`);
console.log(`-------------------------------------------------------------`);

if (anomalies.length === 0) {
  console.log(`✅ AUCUNE ANOMALIE BLOQUANTE DÉTECTÉE. Dossier conforme aux contrôles automatiques.`);
  process.exit(0);
} else {
  console.log(`🚨 ${anomalies.length} ANOMALIE(S) DÉTECTÉE(S) (À traiter en Passe 3) :\n`);
  for (const a of anomalies) {
    const loc = a.lineNum ? ` (Ligne ${a.lineNum})` : '';
    console.log(`[${a.id}] [${a.severity}] Règle ${a.rule}${loc} : ${a.detail}`);
  }
  console.log(`\n⚠️ Rappel SKILL.md : Chaque écriture de correction doit citer son ID (ex: ANOM-01).`);
  process.exit(1);
}
