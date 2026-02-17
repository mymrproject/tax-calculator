import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ACTIVITY_CONFIGS } from "@/lib/tax-constants";
import type { ActivityType } from "@/types/tax";

interface RevenueInputProps {
  chiffreAffaires: string;
  onChiffreAffairesChange: (value: string) => void;
  activityType: ActivityType;
  onActivityTypeChange: (value: ActivityType) => void;
  parts: string;
  onPartsChange: (value: string) => void;
}

export function RevenueInput({
  chiffreAffaires,
  onChiffreAffairesChange,
  activityType,
  onActivityTypeChange,
  parts,
  onPartsChange,
}: RevenueInputProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="activity-type">Type d'activité</Label>
        <Select value={activityType} onValueChange={onActivityTypeChange}>
          <SelectTrigger id="activity-type" className="w-full">
            <SelectValue placeholder="Choisir une activité" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(ACTIVITY_CONFIGS).map(([key, config]) => (
              <SelectItem key={key} value={key}>
                {config.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="chiffre-affaires">
          Chiffre d'affaires annuel (HT)
        </Label>
        <div className="relative">
          <Input
            id="chiffre-affaires"
            type="number"
            min="0"
            step="100"
            value={chiffreAffaires}
            onChange={(e) => onChiffreAffairesChange(e.target.value)}
            placeholder="Ex: 50000"
            className="pr-8"
          />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
            €
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="parts">Parts fiscales</Label>
        <Input
          id="parts"
          type="number"
          min="1"
          max="10"
          step="0.5"
          value={parts}
          onChange={(e) => onPartsChange(e.target.value)}
        />
        <p className="text-xs text-muted-foreground">
          Couple marié/pacsé : 2 parts + 0.5 par enfant (1 à partir du 3e)
        </p>
      </div>
    </div>
  );
}
