import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";

const serif = { fontFamily: '"Noto Serif SC", Georgia, serif' };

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
  const change = previousValue > 0 ? ((value - previousValue) / previousValue) * 100 : 0;
  const isIncrease = change > 0;
  const changeText = `${isIncrease ? "+" : ""}${change.toFixed(1)}%`;

  return (
    <div className="rounded-2xl border border-border bg-card p-7">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p
            className="mt-3 text-3xl font-bold tracking-tight text-foreground"
            style={serif}
          >
            ¥{value.toFixed(2)}
          </p>
          <div className="mt-3 flex items-center gap-2">
            {isIncrease ? (
              <TrendingUp className="h-3.5 w-3.5 text-destructive" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5 text-success" />
            )}
            <span
              className={`text-sm font-medium ${
                isIncrease ? "text-destructive" : "text-success"
              }`}
            >
              {changeText}
            </span>
            <span className="text-sm text-muted-foreground">vs 上期</span>
          </div>
        </div>
        <div className="rounded-lg bg-accent/30 p-2.5">
          <Icon className="h-5 w-5 text-accent-foreground" />
        </div>
      </div>
    </div>
  );
}
