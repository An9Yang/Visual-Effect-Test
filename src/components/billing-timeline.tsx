import { CalendarDays } from "lucide-react";
import type { Subscription } from "@/types/subscription";
import {
  formatAmount,
  formatDate,
  getDaysUntilNextBilling,
  formatDaysUntil,
} from "@/lib/subscription-utils";

interface BillingTimelineProps {
  subscriptions: Subscription[];
}

export function BillingTimeline({ subscriptions }: BillingTimelineProps) {
  if (subscriptions.length === 0) {
    return (
      <div className="flex h-[300px] flex-col items-center justify-center text-center">
        <CalendarDays className="h-10 w-10 text-muted-foreground/30" strokeWidth={1.5} />
        <p className="mt-4 text-sm font-medium text-muted-foreground">
          未来 30 天内暂无续费
        </p>
        <p className="mt-1 text-xs text-muted-foreground/60">
          好好享受这段平静的时光
        </p>
      </div>
    );
  }

  return (
    <div className="max-h-[340px] space-y-3 overflow-y-auto pr-1">
      {subscriptions.map((sub) => {
        const daysUntil = getDaysUntilNextBilling(sub.nextBillingDate);
        const isUrgent = daysUntil <= 3;

        return (
          <div
            key={sub.id}
            className="flex items-center gap-3.5 rounded-xl border border-border bg-background p-4 transition-colors hover:bg-accent/30"
          >
            {/* Day indicator */}
            <div
              className="flex h-11 w-11 flex-shrink-0 flex-col items-center justify-center rounded-xl text-white"
              style={{
                background: isUrgent
                  ? "linear-gradient(135deg, #D97706 0%, #F59E0B 100%)"
                  : "linear-gradient(135deg, #5B4FCF 0%, #7C3AED 100%)",
              }}
            >
              <span className="text-sm font-bold leading-none">
                {daysUntil <= 0 ? "今" : daysUntil}
              </span>
              {daysUntil > 0 && (
                <span className="mt-0.5 text-[9px] leading-none opacity-80">天</span>
              )}
            </div>

            {/* Content */}
            <div className="flex flex-1 items-center justify-between gap-2 min-w-0">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {sub.name}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {formatDate(sub.nextBillingDate)}
                </p>
              </div>
              <div className="flex-shrink-0 text-right">
                <p className="text-sm font-bold text-foreground">
                  {formatAmount(sub.amount, sub.currency)}
                </p>
                <p
                  className="mt-0.5 text-xs font-medium"
                  style={{ color: isUrgent ? "#D97706" : "#5B4FCF" }}
                >
                  {formatDaysUntil(daysUntil)}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
