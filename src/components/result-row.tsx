import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ResultRowProps {
  label: string;
  value: string;
  tooltip?: string;
  highlight?: boolean;
  negative?: boolean;
}

export function ResultRow({
  label,
  value,
  tooltip,
  highlight,
  negative,
}: ResultRowProps) {
  const labelContent = (
    <span
      className={`text-sm ${highlight ? "font-semibold" : "text-muted-foreground"}`}
    >
      {label}
    </span>
  );

  return (
    <div className="flex items-center justify-between py-2">
      {tooltip ? (
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="text-sm text-muted-foreground underline decoration-dotted cursor-help">
              {label}
            </span>
          </TooltipTrigger>
          <TooltipContent>
            <p className="max-w-xs text-xs">{tooltip}</p>
          </TooltipContent>
        </Tooltip>
      ) : (
        labelContent
      )}
      <span
        className={`text-sm font-mono tabular-nums ${
          highlight
            ? "font-bold text-lg"
            : negative
              ? "text-destructive"
              : ""
        }`}
      >
        {negative && !value.startsWith("-") ? `- ${value}` : value}
      </span>
    </div>
  );
}
