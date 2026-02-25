import { type LucideIcon } from "lucide-react";

const serif = { fontFamily: '"Noto Serif SC", Georgia, serif' };

interface MetricsCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: "default" | "primary" | "warning";
}

export function MetricsCard({
  title,
  value,
  subtitle,
  icon: Icon,
  variant = "default",
}: MetricsCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-7">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p
            className="mt-3 text-4xl font-bold tabular-nums leading-tight tracking-tight text-foreground"
            style={serif}
          >
            {value}
          </p>
          {subtitle && (
            <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
          )}
        </div>
        <div className="rounded-lg bg-accent/30 p-2.5">
          <Icon className="h-5 w-5 text-accent-foreground" />
        </div>
      </div>
    </div>
  );
}
