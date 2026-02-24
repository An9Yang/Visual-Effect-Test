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
  active: "bg-success/10 text-success border-success/20 hover:bg-success/20",
  cancelled: "bg-white/5 text-muted-foreground border-white/10 hover:bg-white/10",
  trial: "bg-warning/10 text-warning border-warning/20 hover:bg-warning/20",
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
      <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.1)] transition-all duration-300 hover:border-primary/30 hover:bg-white/10 hover:shadow-[0_8px_30px_rgba(79,70,229,0.15)]">
        {/* Subtle Glow on Hover */}
        <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/10 blur-[50px] opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none" />

        <div className="relative z-10 flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-lg truncate text-foreground tracking-tight">
                {subscription.name}
              </h3>
              {subscription.website && (
                <a
                  href={subscription.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 p-1 rounded-md hover:bg-white/10 transition-colors"
                >
                  <ExternalLink className="h-4 w-4 text-muted-foreground hover:text-primary transition-colors" />
                </a>
              )}
            </div>
            <div className="mt-4 flex items-baseline gap-1.5">
              <span className="text-3xl font-bold tabular-nums leading-none text-foreground drop-shadow-sm">
                {currencySymbols[subscription.currency]}
                {subscription.amount.toFixed(2)}
              </span>
              <span className="text-sm font-medium text-muted-foreground/80">
                / {billingCycleLabels[subscription.billingCycle]}
              </span>
            </div>

            <div className="mt-4 flex items-center gap-2 bg-black/20 rounded-lg py-2 px-3 border border-white/5 w-fit">
              <span className="text-xs text-muted-foreground">下次扣费:</span>
              <span className={`text-sm font-semibold tabular-nums ${daysUntil <= 7 ? 'text-warning drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 'text-foreground'}`}>
                {formatDaysUntil(daysUntil)}
              </span>
            </div>

            <div className="mt-5 flex gap-2">
              <Badge variant="outline" className="text-xs font-medium border-white/10 bg-black/40 text-muted-foreground backdrop-blur-sm">
                {subscriptionCategoryLabels[subscription.category]}
              </Badge>
              <Badge
                variant="outline"
                className={`text-xs font-medium transition-colors backdrop-blur-sm ${statusColors[subscription.status]}`}
              >
                {subscriptionStatusLabels[subscription.status]}
              </Badge>
            </div>
          </div>

          <div className="flex flex-col gap-2 shrink-0 opacity-80 transition-opacity group-hover:opacity-100">
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 rounded-lg border border-transparent hover:border-white/10 hover:bg-white/10 transition-all text-muted-foreground hover:text-primary"
              onClick={() => setIsEditing(true)}
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 rounded-lg border border-transparent hover:border-destructive/20 hover:bg-destructive/10 transition-all text-muted-foreground hover:text-destructive"
              onClick={handleDelete}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {subscription.notes && (
          <div className="relative z-10 mt-5 pt-4 border-t border-white/5">
            <p className="text-sm text-muted-foreground/80 leading-relaxed bg-black/20 rounded-lg p-3 border border-white/5">
              {subscription.notes}
            </p>
          </div>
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
