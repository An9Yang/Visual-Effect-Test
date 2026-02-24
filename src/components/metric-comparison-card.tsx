import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

interface MetricComparisonCardProps {
  title: string;
  value: number;
  previousValue: number;
  icon: LucideIcon;
}

export function MetricComparisonCard({
  title,
  value,
  previousValue,
  icon: Icon,
}: MetricComparisonCardProps) {
  const change =
    previousValue > 0 ? ((value - previousValue) / previousValue) * 100 : 0;
  const isIncrease = change > 0;
  const changeText = `${isIncrease ? "+" : ""}${change.toFixed(1)}%`;

  return (
    <div className="group rounded-xl border border-border bg-card p-6 card-shadow transition-all duration-300 hover:card-shadow-hover hover:-translate-y-0.5">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-3 text-[28px] font-bold tabular-nums tracking-tight metric-number">
            ¥{value.toFixed(2)}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <div
              className={`flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-semibold ${
                isIncrease
                  ? "bg-destructive/10 text-destructive"
                  : "bg-success/10 text-success"
              }`}
            >
              {isIncrease ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {changeText}
            </div>
            <span className="text-xs text-muted-foreground">较上期</span>
          </div>
        </div>
        <div
          className="rounded-xl p-2.5"
          style={{
            background: "linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)",
          }}
        >
          <Icon className="h-5 w-5" style={{ color: "#5B4FCF" }} />
        </div>
      </div>
    </div>
  );
}
