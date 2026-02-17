import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { INCOME_TAX_BRACKETS } from "@/lib/tax-constants";
import { formatCurrency } from "@/lib/format";

interface TaxBreakdownProps {
  revenuImposable: number;
  parts: number;
}

export function TaxBreakdown({ revenuImposable, parts }: TaxBreakdownProps) {
  const quotient = revenuImposable / parts;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg">
          Détail de l'imposition
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Quotient familial : {formatCurrency(revenuImposable)} / {parts} ={" "}
          {formatCurrency(Math.round(quotient))} par part
        </p>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left">
                <th className="pb-2 font-medium">Tranche</th>
                <th className="pb-2 font-medium text-right">Taux</th>
                <th className="pb-2 font-medium text-right">Montant imposé</th>
                <th className="pb-2 font-medium text-right">Impôt</th>
              </tr>
            </thead>
            <tbody>
              {INCOME_TAX_BRACKETS.map((bracket, index) => {
                if (quotient <= bracket.min) return null;

                const taxableInBracket =
                  Math.min(quotient, bracket.max) - bracket.min;
                const taxAmount = Math.round(taxableInBracket * bracket.rate);

                return (
                  <tr key={index} className="border-b last:border-0">
                    <td className="py-2 text-muted-foreground">
                      {formatCurrency(bracket.min)} -{" "}
                      {bracket.max === Infinity
                        ? "..."
                        : formatCurrency(bracket.max)}
                    </td>
                    <td className="py-2 text-right">
                      {Math.round(bracket.rate * 100)} %
                    </td>
                    <td className="py-2 text-right font-mono tabular-nums">
                      {formatCurrency(Math.round(taxableInBracket))}
                    </td>
                    <td className="py-2 text-right font-mono tabular-nums">
                      {formatCurrency(taxAmount)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
