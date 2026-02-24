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
  default: "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20 hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] shadow-[0_4px_30px_rgba(0,0,0,0.1)] backdrop-blur-md",
  primary: "bg-primary/5 border-primary/20 hover:bg-primary/10 hover:border-primary/30 hover:shadow-[0_8px_30px_rgba(79,70,229,0.15)] shadow-[0_4px_30px_rgba(79,70,229,0.1)] backdrop-blur-md",
  warning: "bg-warning/5 border-warning/20 hover:bg-warning/10 hover:border-warning/30 hover:shadow-[0_8px_30px_rgba(245,158,11,0.15)] shadow-[0_4px_30px_rgba(245,158,11,0.1)] backdrop-blur-md",
};

const iconContainerStyles = {
  default: "bg-white/10 shadow-inner",
  primary: "bg-primary/20 shadow-[0_0_15px_rgba(79,70,229,0.3)]",
  warning: "bg-warning/20 shadow-[0_0_15px_rgba(245,158,11,0.3)]",
};

const iconStyles = {
  default: "text-muted-foreground",
  primary: "text-primary",
  warning: "text-warning",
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
      className={`relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 group ${variantStyles[variant]}`}
    >
      {/* Decorative Glow */}
      <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full blur-[50px] transition-opacity opacity-50 group-hover:opacity-100 ${variant === 'primary' ? 'bg-primary/20' : variant === 'warning' ? 'bg-warning/20' : 'bg-white/5'
        }`} />

      <div className="relative z-10 flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">
            {title}
          </p>
          <p className="mt-3 text-4xl font-bold tabular-nums leading-tight tracking-tight text-foreground drop-shadow-sm">
            {value}
          </p>
          {subtitle && (
            <p className="mt-2 text-sm text-muted-foreground/80">
              {subtitle}
            </p>
          )}
        </div>
        <div className={`rounded-xl p-2.5 transition-transform group-hover:scale-110 ${iconContainerStyles[variant]}`}>
          <Icon className={`h-5 w-5 ${iconStyles[variant]}`} />
        </div>
      </div>
    </div>
  );
}
