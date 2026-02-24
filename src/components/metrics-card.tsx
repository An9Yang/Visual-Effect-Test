import { type LucideIcon } from "lucide-react";

interface MetricsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: "default" | "primary" | "warning";
}

const variantConfig = {
  default: {
    card: "bg-card",
    iconBg: "bg-neutral/60",
    iconColor: "text-muted-foreground",
    valueClass: "text-foreground",
  },
  primary: {
    card: "bg-card",
    iconBg: "",
    iconColor: "text-white",
    valueClass: "metric-number",
  },
  warning: {
    card: "bg-card",
    iconBg: "",
    iconColor: "text-white",
    valueClass: "metric-number-warning",
  },
};

const iconGradients = {
  default: undefined,
  primary: "linear-gradient(135deg, #5B4FCF 0%, #7C3AED 100%)",
  warning: "linear-gradient(135deg, #D97706 0%, #F59E0B 100%)",
};

export function MetricsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  variant = "default",
}: MetricsCardProps) {
  const config = variantConfig[variant];
  const iconGradient = iconGradients[variant];

  return (
    <div
      className={`rounded-xl border border-border p-6 card-shadow transition-all duration-200 hover:card-shadow-hover ${config.card}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p
            className={`mt-3 text-[32px] font-bold tabular-nums leading-tight tracking-tight ${config.valueClass}`}
          >
            {value}
          </p>
          {subtitle && (
            <p className="mt-2 text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <div
          className={`mt-0.5 rounded-xl p-2.5 ${config.iconBg}`}
          style={iconGradient ? { background: iconGradient } : undefined}
        >
          <Icon className={`h-5 w-5 ${config.iconColor}`} />
        </div>
      </div>
    </div>
  );
}
