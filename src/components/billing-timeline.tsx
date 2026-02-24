/**
 * 近期续费时间轴组件
 * 
 * 展示未来一段时间内的续费计划
 * 
 * Props:
 * - subscriptions: 订阅列表
 * 
 * 特性：
 * - 时间轴可视化
 * - 倒计时显示
 * - 金额展示
 * - Notion 风格设计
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
        <CalendarDays className="h-12 w-12 text-muted-foreground/40" />
        <p className="mt-4 text-sm text-muted-foreground">
          未来 30 天内没有即将续费的订阅
        </p>
      </div>
    );
  }

  return (
    <div className="max-h-[300px] space-y-4 overflow-y-auto pr-2">
      {subscriptions.map((sub, index) => {
        const daysUntil = getDaysUntilNextBilling(sub.nextBillingDate);
        const isUrgent = daysUntil <= 3;

        return (
          <div
            key={sub.id}
            className="group relative flex gap-4 rounded-lg border border-border bg-accent/30 p-4 transition-all hover:bg-accent/50 hover:shadow-sm"
          >
            {/* 左侧时间轴点 */}
            <div className="flex flex-col items-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full ${
                  isUrgent
                    ? "bg-warning/20 text-warning-foreground"
                    : "bg-info text-info-foreground"
                }`}
              >
                <Clock className="h-4 w-4" />
              </div>
              {index < subscriptions.length - 1 && (
                <div className="h-full w-px bg-border" />
              )}
            </div>

            {/* 右侧内容 */}
            <div className="flex-1">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="font-medium text-foreground">{sub.name}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {formatDate(sub.nextBillingDate)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-foreground">
                    {formatAmount(sub.amount, sub.currency)}
                  </p>
                  <p
                    className={`mt-1 text-xs font-medium ${
                      isUrgent ? "text-warning-foreground" : "text-muted-foreground"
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
