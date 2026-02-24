/**
 * 订阅卡片组件
 *
 * 移动端展示订阅列表的卡片流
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
  active: "bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 text-emerald-600 border-emerald-500/20",
  cancelled: "bg-muted text-muted-foreground border-border/50",
  trial: "bg-gradient-to-r from-amber-500/10 to-amber-500/5 text-amber-600 border-amber-500/20",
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
      <div className="relative rounded-2xl border border-border/50 bg-card p-5 shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-lg)] transition-all duration-300 overflow-hidden">
        {/* Left accent strip */}
        <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-purple-500 rounded-l-2xl" />
        <div className="pl-3">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-base truncate text-foreground">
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
                <span className="text-[32px] font-extrabold tabular-nums leading-none text-foreground">
                  {currencySymbols[subscription.currency]}
                  {subscription.amount.toFixed(2)}
                </span>
                <span className="text-sm text-muted-foreground">
                  / {billingCycleLabels[subscription.billingCycle]}
                </span>
              </div>
              <p className={`mt-3 text-sm font-medium ${daysUntil <= 3 ? "text-amber-600" : "text-muted-foreground"}`}>
                下次扣费：{formatDaysUntil(daysUntil)}
              </p>
              <div className="mt-3 flex gap-2">
                <Badge variant="outline" className="text-xs font-semibold border-border/50">
                  {subscriptionCategoryLabels[subscription.category]}
                </Badge>
                <Badge
                  variant="outline"
                  className={`text-xs font-semibold transition-colors ${statusColors[subscription.status]}`}
                >
                  {subscriptionStatusLabels[subscription.status]}
                </Badge>
              </div>
            </div>
            <div className="flex flex-col gap-1 shrink-0">
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7 rounded-lg hover:bg-accent/50 transition-colors"
                onClick={() => setIsEditing(true)}
              >
                <Pencil className="h-3.5 w-3.5" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                className="h-7 w-7 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                onClick={handleDelete}
              >
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
          {subscription.notes && (
            <p className="mt-4 text-sm text-muted-foreground border-t border-border/50 pt-4">
              {subscription.notes}
            </p>
          )}
        </div>
      </div>

      <SubscriptionModal
        open={isEditing}
        onOpenChange={setIsEditing}
        subscription={subscription}
      />
    </>
  );
}
