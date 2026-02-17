import { useMemo, useState } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RevenueInput } from "@/components/revenue-input";
import { AutoEntrepreneurResults } from "@/components/auto-entrepreneur-results";
import { CDIComparison } from "@/components/cdi-comparison";
import { TaxBreakdown } from "@/components/tax-breakdown";
import { ACTIVITY_CONFIGS } from "@/lib/tax-constants";
import {
  calculateAutoEntrepreneur,
  calculateCDIEquivalent,
} from "@/lib/tax-calculator";
import type { ActivityType } from "@/types/tax";

export default function App() {
  const [chiffreAffaires, setChiffreAffaires] = useState("50000");
  const [activityType, setActivityType] =
    useState<ActivityType>("prestation_services_bnc");
  const [parts, setParts] = useState("4");

  const ca = Number(chiffreAffaires) || 0;
  const partsNum = Number(parts) || 1;

  const autoEntrepreneurResult = useMemo(
    () => calculateAutoEntrepreneur(ca, activityType, partsNum),
    [ca, activityType, partsNum],
  );

  const cdiResult = useMemo(
    () => calculateCDIEquivalent(autoEntrepreneurResult.revenuNet, partsNum),
    [autoEntrepreneurResult.revenuNet, partsNum],
  );

  const activityLabel = ACTIVITY_CONFIGS[activityType].label;

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-background">
        <header className="border-b">
          <div className="container mx-auto px-4 py-6">
            <h1 className="text-2xl font-bold tracking-tight">
              Simulateur Auto-Entrepreneur
            </h1>
            <p className="text-muted-foreground mt-1">
              Calculez vos charges, impôts et comparez avec un salaire CDI
              équivalent (barème 2026)
            </p>
          </div>
        </header>

        <main className="container mx-auto px-4 py-8">
          <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
            <aside>
              <div className="sticky top-8">
                <RevenueInput
                  chiffreAffaires={chiffreAffaires}
                  onChiffreAffairesChange={setChiffreAffaires}
                  activityType={activityType}
                  onActivityTypeChange={setActivityType}
                  parts={parts}
                  onPartsChange={setParts}
                />
              </div>
            </aside>

            <section className="space-y-6">
              {ca > 0 ? (
                <Tabs defaultValue="results">
                  <TabsList className="w-full">
                    <TabsTrigger value="results" className="flex-1">
                      Résultats
                    </TabsTrigger>
                    <TabsTrigger value="comparison" className="flex-1">
                      Comparaison CDI
                    </TabsTrigger>
                    <TabsTrigger value="details" className="flex-1">
                      Détail imposition
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="results" className="mt-6">
                    <AutoEntrepreneurResults
                      result={autoEntrepreneurResult}
                      activityLabel={activityLabel}
                    />
                  </TabsContent>

                  <TabsContent value="comparison" className="mt-6">
                    <CDIComparison
                      autoEntrepreneurResult={autoEntrepreneurResult}
                      cdiResult={cdiResult}
                    />
                  </TabsContent>

                  <TabsContent value="details" className="mt-6">
                    <TaxBreakdown
                      revenuImposable={autoEntrepreneurResult.revenuImposable}
                      parts={partsNum}
                    />
                  </TabsContent>
                </Tabs>
              ) : (
                <div className="flex items-center justify-center h-64 rounded-lg border border-dashed">
                  <p className="text-muted-foreground">
                    Saisissez un chiffre d'affaires pour voir les résultats
                  </p>
                </div>
              )}
            </section>
          </div>
        </main>

        <footer className="border-t mt-12">
          <div className="container mx-auto px-4 py-4">
            <p className="text-xs text-muted-foreground text-center">
              Simulation indicative basée sur le barème 2026. Ne constitue pas
              un conseil fiscal. Consultez un expert-comptable pour une analyse
              personnalisée.
            </p>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  );
}
