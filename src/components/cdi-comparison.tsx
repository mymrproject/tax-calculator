import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ResultRow } from "@/components/result-row";
import { formatCurrency } from "@/lib/format";
import type { AutoEntrepreneurResult, CDIEquivalentResult } from "@/types/tax";

interface CDIComparisonProps {
  autoEntrepreneurResult: AutoEntrepreneurResult;
  cdiResult: CDIEquivalentResult;
}

export function CDIComparison({
  autoEntrepreneurResult,
  cdiResult,
}: CDIComparisonProps) {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">
          Equivalence CDI (12 mois)
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Pour obtenir le même revenu net, un salarié en CDI devrait percevoir :
        </p>
      </CardHeader>
      <CardContent className="space-y-1">
        <ResultRow
          label="Salaire brut annuel"
          value={formatCurrency(cdiResult.salaireBrutAnnuel)}
          highlight
        />
        <ResultRow
          label="Salaire brut mensuel"
          value={formatCurrency(cdiResult.salaireBrutMensuel)}
          highlight
        />

        <Separator className="my-2" />

        <ResultRow
          label="Cotisations salariales (~22,5%)"
          value={formatCurrency(cdiResult.cotisationsSalariales)}
          tooltip="Cotisations salariales : assurance maladie, vieillesse, chômage, retraite complémentaire, CSG/CRDS"
          negative
        />
        <ResultRow
          label="Salaire net avant impôt"
          value={formatCurrency(cdiResult.salaireNetAvantImpot)}
        />
        <ResultRow
          label="Impôt sur le revenu"
          value={formatCurrency(cdiResult.impotRevenu)}
          tooltip="Calculé avec le barème progressif après abattement de 10% sur les salaires"
          negative
        />

        <Separator className="my-2" />

        <ResultRow
          label="Salaire net annuel CDI"
          value={formatCurrency(cdiResult.salaireNetAnnuel)}
        />
        <ResultRow
          label="Salaire net mensuel CDI"
          value={formatCurrency(cdiResult.salaireNetMensuel)}
        />

        <Separator className="my-2" />

        <div className="rounded-lg bg-muted p-4 space-y-2">
          <p className="text-sm font-medium">Comparaison</p>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-xs text-muted-foreground">
                Net auto-entrepreneur
              </p>
              <p className="text-lg font-bold">
                {formatCurrency(autoEntrepreneurResult.revenuNetMensuel)}
                <span className="text-xs font-normal text-muted-foreground">
                  /mois
                </span>
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                Brut CDI équivalent
              </p>
              <p className="text-lg font-bold">
                {formatCurrency(cdiResult.salaireBrutMensuel)}
                <span className="text-xs font-normal text-muted-foreground">
                  /mois
                </span>
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
