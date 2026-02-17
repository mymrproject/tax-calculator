import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ResultRow } from "@/components/result-row";
import { formatCurrency, formatPercent } from "@/lib/format";
import type { AutoEntrepreneurResult } from "@/types/tax";

interface AutoEntrepreneurResultsProps {
  result: AutoEntrepreneurResult;
  activityLabel: string;
}

export function AutoEntrepreneurResults({
  result,
  activityLabel,
}: AutoEntrepreneurResultsProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Auto-Entrepreneur</CardTitle>
          <Badge variant="secondary">{activityLabel}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-1">
        <ResultRow
          label="Chiffre d'affaires"
          value={formatCurrency(result.chiffreAffaires)}
        />
        <ResultRow
          label="Cotisations sociales"
          value={formatCurrency(result.cotisationsSociales)}
          tooltip="Cotisations URSSAF : maladie, retraite, invalidité-décès, allocations familiales, CSG/CRDS"
          negative
        />
        <ResultRow
          label="Revenu après charges"
          value={formatCurrency(result.revenuApresCharges)}
        />

        <Separator className="my-2" />

        <ResultRow
          label="Abattement forfaitaire"
          value={formatCurrency(result.abattementForfaitaire)}
          tooltip="Abattement appliqué sur le CA pour déterminer le revenu imposable (régime micro-fiscal)"
        />
        <ResultRow
          label="Revenu imposable"
          value={formatCurrency(result.revenuImposable)}
          tooltip="CA - abattement forfaitaire. Soumis au barème progressif de l'impôt sur le revenu"
        />
        <ResultRow
          label="Impôt sur le revenu"
          value={formatCurrency(result.impotRevenu)}
          negative
        />

        <Separator className="my-2" />

        <ResultRow
          label="Revenu net annuel"
          value={formatCurrency(result.revenuNet)}
          highlight
        />
        <ResultRow
          label="Revenu net mensuel"
          value={formatCurrency(result.revenuNetMensuel)}
          highlight
        />
        <ResultRow
          label="Taux de charges effectif"
          value={formatPercent(result.tauxChargesEffectif)}
          tooltip="(Cotisations sociales + Impôt sur le revenu) / Chiffre d'affaires"
        />
      </CardContent>
    </Card>
  );
}
