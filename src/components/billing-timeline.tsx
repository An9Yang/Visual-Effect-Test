/**
 * 近期续费时间轴组件
 *
 * 展示未来一段时间内的续费计划
 */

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
        <div className="rounded-xl bg-muted/50 p-3">
          <CalendarDays className="h-10 w-10 text-muted-foreground/40" />
        </div>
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
            className={`group relative flex gap-4 rounded-xl border p-4 transition-all duration-200 hover:shadow-[var(--shadow-sm)] ${
              isUrgent
                ? "border-amber-500/20 bg-amber-500/5 shadow-[0_0_12px_rgba(245,158,11,0.08)]"
                : "border-border/50 bg-muted/30 hover:bg-muted/50"
            }`}
          >
            {/* 左侧时间轴点 */}
            <div className="flex flex-col items-center">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                  isUrgent
                    ? "bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-sm shadow-amber-500/20"
                    : "bg-gradient-to-br from-primary to-purple-500 text-white shadow-sm shadow-primary/20"
                }`}
              >
                <Clock className="h-4 w-4" />
              </div>
              {index < subscriptions.length - 1 && (
                <div className="mt-1 h-full w-px bg-gradient-to-b from-border to-transparent" />
              )}
            </div>

            {/* 右侧内容 */}
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-semibold text-foreground">{sub.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatDate(sub.nextBillingDate)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold tabular-nums text-foreground">
                    {formatAmount(sub.amount, sub.currency)}
                  </p>
                  <p
                    className={`mt-1 text-xs font-semibold ${
                      isUrgent ? "text-amber-600" : "text-muted-foreground"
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
