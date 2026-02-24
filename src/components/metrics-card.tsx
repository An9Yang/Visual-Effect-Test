/**
 * 财务指标卡片组件
 *
 * 用于仪表盘顶部展示关键指标：
 * - 月度支出总览
 * - 订阅资产盘点
 * - 近期续费预警
 */

import { type LucideIcon } from "lucide-react";

interface MetricsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: "default" | "primary" | "warning";
}

const variantStyles = {
  default: "bg-card border-border/50 shadow-[var(--shadow-md)]",
  primary: "bg-gradient-to-br from-primary/5 to-purple-500/5 border-primary/15 shadow-[var(--shadow-md)]",
  warning: "bg-gradient-to-br from-amber-500/5 to-orange-500/5 border-amber-500/15 shadow-[var(--shadow-md)]",
};

const iconContainerStyles = {
  default: "bg-muted",
  primary: "bg-gradient-to-br from-primary to-purple-500 shadow-md shadow-primary/20",
  warning: "bg-gradient-to-br from-amber-500 to-orange-500 shadow-md shadow-amber-500/20",
};

const iconStyles = {
  default: "text-muted-foreground",
  primary: "text-white",
  warning: "text-white",
};

export function MetricsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  variant = "default",
}: MetricsCardProps) {
  return (
    <div
      className={`rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[var(--shadow-lg)] ${variantStyles[variant]}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">
            {title}
          </p>
          <p className="mt-3 text-[36px] font-extrabold tabular-nums leading-tight tracking-tight text-foreground">
            {value}
          </p>
          {subtitle && (
            <p className="mt-2 text-sm text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>
        <div className={`rounded-xl p-2.5 ${iconContainerStyles[variant]}`}>
          <Icon className={`h-5 w-5 ${iconStyles[variant]}`} />
        </div>
      </div>
    </div>
  );
}
