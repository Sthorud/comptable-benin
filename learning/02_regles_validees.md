# Doctrine Interne Validée (Mémoire d'Amélioration Continue)
*Ce fichier capitalise les règles terrain validées par l'utilisateur au fil des missions. Format strict : Condition → Action SYSCOHADA → Justification.*

## Règles Sectorielles & Logicielles Initiales
1. **Consignation d'emballages (Dépôts de boissons / SOBEBRA)** :
   - *Condition* : Achat ou vente de boissons avec casiers/bouteilles consignés.
   - *Action SYSCOHADA* : Isoler la consignation hors TVA dans le compte `4094` (chez l'acheteur) ou `4194` (chez le vendeur). Ne jamais enregistrer la consigne en `601` ou `701`.
   - *Justification* : Évite de gonfler artificiellement le chiffre d'affaires taxable à la TVA et de fausser le calcul de la marge brute.
2. **Frais de transaction Mobile Money (MTN MoMo, Moov Money, Celtiis Cash)** :
   - *Condition* : Commission prélevée par l'opérateur lors d'un encaissement marchand ou d'un transfert.
   - *Action SYSCOHADA* : Enregistrer en `Débit 6318 (Autres frais bancaires et sur opérations électroniques)` / `Crédit 572x (Mobile Money)` sur la base du relevé PDF mensuel de l'opérateur.
   - *Justification* : Garantit l'égalité exacte entre le solde comptable `572x` et le solde réel du portefeuille électronique.
3. **Extourne d'écritures validées dans Perfecto / Sage** :
   - *Condition* : Annulation d'un doublon (`T2`) ou d'une vente saisie à la mauvaise date (`F4`).
   - *Action SYSCOHADA* : Pratiquer l'extourne en négatif (mêmes colonnes Débit/Crédit précédées du signe `-`) plutôt que l'inversion Débit/Crédit.
   - *Justification* : Conforme au SYSCOHADA Révisé et préserve la lisibilité des masses de la Balance Générale.
