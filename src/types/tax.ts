export type ActivityType =
  | "vente_marchandises"
  | "prestation_services_bic"
  | "prestation_services_bnc"
  | "liberal_cipav";

export interface ActivityConfig {
  label: string;
  cotisationsRate: number;
  abattementRate: number;
  versementLiberatoireRate: number;
  plafondCA: number;
}

export interface AutoEntrepreneurResult {
  chiffreAffaires: number;
  cotisationsSociales: number;
  revenuApresCharges: number;
  abattementForfaitaire: number;
  revenuImposable: number;
  impotRevenu: number;
  revenuNet: number;
  revenuNetMensuel: number;
  tauxChargesEffectif: number;
}

export interface CDIEquivalentResult {
  salaireBrutAnnuel: number;
  salaireBrutMensuel: number;
  cotisationsSalariales: number;
  salaireNetAvantImpot: number;
  impotRevenu: number;
  salaireNetAnnuel: number;
  salaireNetMensuel: number;
}

export interface IncomeTaxBracket {
  min: number;
  max: number;
  rate: number;
}
