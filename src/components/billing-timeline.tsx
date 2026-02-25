import { CalendarDays, Clock } from "lucide-react";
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
        <CalendarDays className="h-10 w-10 text-muted-foreground/40" />
        <p className="mt-4 text-sm text-muted-foreground">
          未来 30 天内没有即将续费的订阅
        </p>
      </div>
    );
  }

  return (
    <div className="max-h-[300px] space-y-3 overflow-y-auto pr-2">
      {subscriptions.map((sub, index) => {
        const daysUntil = getDaysUntilNextBilling(sub.nextBillingDate);
        const isUrgent = daysUntil <= 3;

        return (
          <div
            key={sub.id}
            className="relative flex gap-4 rounded-lg border border-border bg-muted/50 p-4 transition-colors hover:bg-muted"
          >
            {/* Timeline dot */}
            <div className="flex flex-col items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${
                  isUrgent
                    ? "bg-success/15 text-success"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                <Clock className="h-4 w-4" />
              </div>
              {index < subscriptions.length - 1 && (
                <div className="h-full w-px bg-border" />
              )}
            </div>

            {/* Content */}
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-foreground">{sub.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatDate(sub.nextBillingDate)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold tabular-nums text-foreground">
                    {formatAmount(sub.amount, sub.currency)}
                  </p>
                  <p
                    className={`mt-1 text-xs font-medium ${
                      isUrgent ? "text-success" : "text-muted-foreground"
                    }`}
                  >
                    {formatDaysUntil(daysUntil)}
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
