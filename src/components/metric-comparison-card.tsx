/**
 * 指标对比卡片组件
 *
 * 展示指标当前值和对比值，自动计算增长率
 */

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
  const change = previousValue > 0 ? ((value - previousValue) / previousValue) * 100 : 0;
  const isIncrease = change > 0;
  const changeText = `${isIncrease ? "+" : ""}${change.toFixed(1)}%`;

  return (
    <div className="group rounded-2xl border border-border/50 bg-card p-6 shadow-[var(--shadow-md)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lg)]">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-3 text-3xl font-extrabold tracking-tight text-foreground">
            ¥{value.toFixed(2)}
          </p>
          <div className="mt-3 flex items-center gap-2">
            <div
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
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
            <span className="text-xs text-muted-foreground">vs 上期</span>
          </div>
        </div>
        <div className="rounded-xl bg-gradient-to-br from-primary/10 to-purple-500/10 p-3">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      </div>
    </div>
  );
}
