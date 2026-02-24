/**
 * 订阅卡片组件 - Notion 风格
 * 
 * 移动端展示订阅列表的卡片流
 * 
 * 特性：
 * - Notion 风格的简洁卡片设计
 * - 紧凑但信息完整的布局
 * - 微妙的边框和阴影
 * - 支持编辑和删除操作
 * - 浅色次级颜色标识状态
 */

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { Pencil, Trash2, ExternalLink } from "lucide-react";
import { trpc } from "@/client/trpc";
import type { Subscription } from "@/types/subscription";
import {
  subscriptionCategoryLabels,
  subscriptionStatusLabels,
  currencySymbols,
  billingCycleLabels,
} from "@/types/subscription";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SubscriptionModal } from "./subscription-modal";
import { getDaysUntilNextBilling, formatDaysUntil } from "@/lib/subscription-utils";

interface SubscriptionCardProps {
  subscription: Subscription;
}

const statusColors = {
  active: "bg-success/20 text-success hover:bg-success/30 border-success/30",
  cancelled: "bg-neutral text-neutral-foreground hover:bg-neutral/80 border-border",
  trial: "bg-warning text-warning-foreground hover:bg-warning/90 border-warning/50",
};

export function SubscriptionCard({ subscription }: SubscriptionCardProps) {
  const queryClient = useQueryClient();
  const [isEditing, setIsEditing] = useState(false);

  const deleteMutation = useMutation(
    trpc.subscription.delete.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: trpc.subscription.list.queryKey(),
        });
        toast.success("订阅已删除");
      },
      onError: (error) => {
        toast.error("删除失败：" + error.message);
      },
    })
  );

  const handleDelete = () => {
    if (confirm(`确定要删除「${subscription.name}」吗？`)) {
      deleteMutation.mutate({ id: subscription.id });
    }
  };

  const daysUntil = getDaysUntilNextBilling(subscription.nextBillingDate);

  return (
    <>
      <div className="rounded-lg border border-border bg-card p-5 shadow-[0px_3px_9px_rgba(0,0,0,0.03)] hover:shadow-[0px_4px_18px_rgba(0,0,0,0.04),0px_2px_7px_rgba(0,0,0,0.02)] transition-all duration-200">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-medium text-base truncate text-foreground">
                {subscription.name}
              </h3>
              {subscription.website && (
                <a
                  href={subscription.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground transition-colors" />
                </a>
              )}
            </div>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="text-[28px] font-semibold tabular-nums leading-none text-foreground">
                {currencySymbols[subscription.currency]}
                {subscription.amount.toFixed(2)}
              </span>
              <span className="text-sm text-muted-foreground">
                / {billingCycleLabels[subscription.billingCycle]}
              </span>
            </div>
            <p className="mt-3 text-sm text-muted-foreground">
              下次扣费：{formatDaysUntil(daysUntil)}
            </p>
            <div className="mt-3 flex gap-2">
              <Badge variant="outline" className="text-xs font-medium border-border">
                {subscriptionCategoryLabels[subscription.category]}
              </Badge>
              <Badge
                variant="outline"
                className={`text-xs font-medium transition-colors ${statusColors[subscription.status]}`}
              >
                {subscriptionStatusLabels[subscription.status]}
              </Badge>
            </div>
          </div>
          <div className="flex flex-col gap-1 shrink-0">
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 rounded-md hover:bg-accent/50 transition-colors"
              onClick={() => setIsEditing(true)}
            >
              <Pencil className="h-3.5 w-3.5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 rounded-md text-destructive hover:bg-destructive/10 transition-colors"
              onClick={handleDelete}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
        {subscription.notes && (
          <p className="mt-4 text-sm text-muted-foreground border-t border-border pt-4">
            {subscription.notes}
          </p>
        )}
      </div>

      <SubscriptionModal
        open={isEditing}
        onOpenChange={setIsEditing}
        subscription={subscription}
      />
    </>
  );
}
