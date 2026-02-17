import type { ActivityConfig, ActivityType, IncomeTaxBracket } from "@/types/tax";

/**
 * Configurations des activités auto-entrepreneur (taux 2026).
 *
 * Sources :
 * - Cotisations sociales : URSSAF, Légisocial
 * - Abattement forfaitaire : impots.gouv.fr (Service Public Entreprendre)
 * - Versement libératoire : impots.gouv.fr
 * - Plafonds CA : Service Public Entreprendre
 */
export const ACTIVITY_CONFIGS: Record<ActivityType, ActivityConfig> = {
  vente_marchandises: {
    label: "Vente de marchandises (BIC)",
    cotisationsRate: 0.123,
    abattementRate: 0.71,
    versementLiberatoireRate: 0.01,
    plafondCA: 188_700,
  },
  prestation_services_bic: {
    label: "Prestations de services (BIC)",
    cotisationsRate: 0.212,
    abattementRate: 0.5,
    versementLiberatoireRate: 0.017,
    plafondCA: 77_700,
  },
  prestation_services_bnc: {
    label: "Prestations de services (BNC)",
    cotisationsRate: 0.256,
    abattementRate: 0.34,
    versementLiberatoireRate: 0.022,
    plafondCA: 77_700,
  },
  liberal_cipav: {
    label: "Activités libérales (CIPAV)",
    cotisationsRate: 0.232,
    abattementRate: 0.34,
    versementLiberatoireRate: 0.022,
    plafondCA: 77_700,
  },
};

/**
 * Barème progressif de l'impôt sur le revenu 2026 (revenus 2025).
 * Source : service-public.gouv.fr
 */
export const INCOME_TAX_BRACKETS: IncomeTaxBracket[] = [
  { min: 0, max: 11_600, rate: 0 },
  { min: 11_600, max: 29_579, rate: 0.11 },
  { min: 29_579, max: 84_577, rate: 0.30 },
  { min: 84_577, max: 181_917, rate: 0.41 },
  { min: 181_917, max: Infinity, rate: 0.45 },
];

/**
 * Taux moyen de cotisations salariales en CDI (environ 22-23% du brut).
 * Ce taux inclut : assurance maladie, vieillesse, chômage, retraite complémentaire, CSG/CRDS.
 */
export const CDI_COTISATIONS_SALARIALES_RATE = 0.225;

/** Abattement forfaitaire minimum pour les micro-entrepreneurs */
export const ABATTEMENT_MINIMUM = 305;

/** Abattement de 10% sur les salaires pour le calcul de l'impôt CDI */
export const CDI_ABATTEMENT_SALAIRE_RATE = 0.10;
