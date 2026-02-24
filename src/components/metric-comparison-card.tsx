/**
 * 指标对比卡片组件
 * 
 * 展示指标当前值和对比值，自动计算增长率
 * 
 * Props:
 * - title: 指标名称
 * - value: 当前值
 * - previousValue: 对比值（上月/上季度/去年）
 * - icon: 图标组件
 * 
 * 特性：
 * - 自动计算增长率
 * - 颜色标识（增长/下降）
 * - Notion 风格设计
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
  // 计算增长率
  const change = previousValue > 0 ? ((value - previousValue) / previousValue) * 100 : 0;
  const isIncrease = change > 0;
  const changeText = `${isIncrease ? "+" : ""}${change.toFixed(1)}%`;

  return (
    <div className="group rounded-xl border border-border bg-card p-6 shadow-[0px_3px_9px_rgba(0,0,0,0.03)] transition-all hover:shadow-[0px_20px_50px_rgba(0,0,0,0.08),0px_6px_16px_rgba(0,0,0,0.04)]">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-foreground">
            ¥{value.toFixed(2)}
          </p>
          <div className="mt-3 flex items-center gap-2">
            {isIncrease ? (
              <TrendingUp className="h-4 w-4 text-error" />
            ) : (
              <TrendingDown className="h-4 w-4 text-success" />
            )}
            <span
              className={`text-sm font-medium ${
                isIncrease ? "text-error" : "text-success"
              }`}
            >
              {changeText}
            </span>
            <span className="text-sm text-muted-foreground">vs 上期</span>
          </div>
        </div>
        <div className="rounded-lg bg-accent p-3">
          <Icon className="h-5 w-5 text-primary" />
        </div>
      </div>
    </div>
  );
}
