/**
 * 财务指标卡片组件 - Notion 风格
 * 
 * 用于仪表盘顶部展示关键指标：
 * - 月度支出总览
 * - 订阅资产盘点
 * - 近期续费预警
 * 
 * 特性：
 * - Notion 风格的简洁卡片
 * - 浅色次级颜色区分类型
 * - 微妙的边框和阴影
 * - 大号数字突出关键指标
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
  default: "bg-card hover:shadow-[0px_4px_18px_rgba(0,0,0,0.04),0px_2px_7px_rgba(0,0,0,0.02)]",
  primary: "bg-info hover:shadow-[0px_4px_18px_rgba(0,0,0,0.04),0px_2px_7px_rgba(0,0,0,0.02)]",
  warning: "bg-warning hover:shadow-[0px_4px_18px_rgba(0,0,0,0.04),0px_2px_7px_rgba(0,0,0,0.02)]",
};

const iconContainerStyles = {
  default: "bg-neutral",
  primary: "bg-primary/10",
  warning: "bg-warning/60",
};

const iconStyles = {
  default: "text-foreground/50",
  primary: "text-primary",
  warning: "text-warning-foreground",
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
      className={`rounded-lg border border-border p-6 transition-all duration-200 ${variantStyles[variant]}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm font-normal text-muted-foreground">
            {title}
          </p>
          <p className="mt-3 text-[32px] font-semibold tabular-nums leading-tight tracking-tight text-foreground">
            {value}
          </p>
          {subtitle && (
            <p className="mt-2 text-sm text-muted-foreground">
              {subtitle}
            </p>
          )}
        </div>
        <div className={`rounded-md p-2 ${iconContainerStyles[variant]}`}>
          <Icon className={`h-5 w-5 ${iconStyles[variant]}`} />
        </div>
      </div>
    </div>
  );
}
