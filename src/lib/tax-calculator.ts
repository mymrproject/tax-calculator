import type {
  ActivityType,
  AutoEntrepreneurResult,
  CDIEquivalentResult,
} from "@/types/tax";
import {
  ABATTEMENT_MINIMUM,
  ACTIVITY_CONFIGS,
  CDI_ABATTEMENT_SALAIRE_RATE,
  CDI_COTISATIONS_SALARIALES_RATE,
  INCOME_TAX_BRACKETS,
} from "./tax-constants";

/**
 * Calcule l'impôt sur le revenu avec le barème progressif.
 * Applique le quotient familial (division par le nombre de parts,
 * puis multiplication du résultat par le nombre de parts).
 */
export function calculateIncomeTax(
  revenuImposable: number,
  parts: number,
): number {
  const quotient = revenuImposable / parts;
  let impotParPart = 0;

  for (const bracket of INCOME_TAX_BRACKETS) {
    if (quotient <= bracket.min) break;
    const taxableInBracket = Math.min(quotient, bracket.max) - bracket.min;
    impotParPart += taxableInBracket * bracket.rate;
  }

  return Math.round(impotParPart * parts);
}

/**
 * Calcule le détail fiscal et social d'un auto-entrepreneur.
 */
export function calculateAutoEntrepreneur(
  chiffreAffaires: number,
  activityType: ActivityType,
  parts: number,
): AutoEntrepreneurResult {
  const config = ACTIVITY_CONFIGS[activityType];

  // Cotisations sociales
  const cotisationsSociales = Math.round(
    chiffreAffaires * config.cotisationsRate,
  );
  const revenuApresCharges = chiffreAffaires - cotisationsSociales;

  // Revenu imposable après abattement forfaitaire
  const abattementForfaitaire = Math.max(
    Math.round(chiffreAffaires * config.abattementRate),
    ABATTEMENT_MINIMUM,
  );
  const revenuImposable = Math.max(chiffreAffaires - abattementForfaitaire, 0);

  // Impôt sur le revenu
  const impotRevenu = calculateIncomeTax(revenuImposable, parts);

  // Revenu net final
  const revenuNet = revenuApresCharges - impotRevenu;
  const revenuNetMensuel = Math.round(revenuNet / 12);

  // Taux de charges effectif
  const tauxChargesEffectif =
    chiffreAffaires > 0
      ? (cotisationsSociales + impotRevenu) / chiffreAffaires
      : 0;

  return {
    chiffreAffaires,
    cotisationsSociales,
    revenuApresCharges,
    abattementForfaitaire,
    revenuImposable,
    impotRevenu,
    revenuNet,
    revenuNetMensuel,
    tauxChargesEffectif,
  };
}

/**
 * Calcule le salaire brut CDI nécessaire pour obtenir un revenu net équivalent.
 * Utilise une recherche dichotomique (binary search) pour trouver le brut CDI
 * qui produit le même net que l'auto-entrepreneur.
 */
export function calculateCDIEquivalent(
  targetNetAnnuel: number,
  parts: number,
): CDIEquivalentResult {
  // Binary search sur le salaire brut annuel
  let low = 0;
  let high = targetNetAnnuel * 3;

  for (let i = 0; i < 100; i++) {
    const mid = (low + high) / 2;
    const net = computeCDINet(mid, parts);

    if (Math.abs(net - targetNetAnnuel) < 1) {
      high = mid;
      break;
    }

    if (net < targetNetAnnuel) {
      low = mid;
    } else {
      high = mid;
    }
  }

  const salaireBrutAnnuel = Math.round(high);
  return buildCDIResult(salaireBrutAnnuel, parts);
}

function computeCDINet(brutAnnuel: number, parts: number): number {
  const cotisations = brutAnnuel * CDI_COTISATIONS_SALARIALES_RATE;
  const netAvantImpot = brutAnnuel - cotisations;
  const abattement = netAvantImpot * CDI_ABATTEMENT_SALAIRE_RATE;
  const revenuImposable = netAvantImpot - abattement;
  const impot = calculateIncomeTax(revenuImposable, parts);
  return netAvantImpot - impot;
}

function buildCDIResult(
  salaireBrutAnnuel: number,
  parts: number,
): CDIEquivalentResult {
  const cotisationsSalariales = Math.round(
    salaireBrutAnnuel * CDI_COTISATIONS_SALARIALES_RATE,
  );
  const salaireNetAvantImpot = salaireBrutAnnuel - cotisationsSalariales;
  const abattement = salaireNetAvantImpot * CDI_ABATTEMENT_SALAIRE_RATE;
  const revenuImposable = salaireNetAvantImpot - abattement;
  const impotRevenu = calculateIncomeTax(revenuImposable, parts);
  const salaireNetAnnuel = salaireNetAvantImpot - impotRevenu;

  return {
    salaireBrutAnnuel,
    salaireBrutMensuel: Math.round(salaireBrutAnnuel / 12),
    cotisationsSalariales,
    salaireNetAvantImpot,
    impotRevenu,
    salaireNetAnnuel,
    salaireNetMensuel: Math.round(salaireNetAnnuel / 12),
  };
}
