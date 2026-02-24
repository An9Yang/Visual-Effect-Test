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
import {
  getDaysUntilNextBilling,
  formatDaysUntil,
} from "@/lib/subscription-utils";

interface SubscriptionCardProps {
  subscription: Subscription;
}

const statusStyles = {
  active:
    "bg-emerald-50 text-emerald-700 border-emerald-200",
  cancelled:
    "bg-neutral text-neutral-foreground border-border",
  trial: "bg-amber-50 text-amber-700 border-amber-200",
};

const categoryDotColors: Record<string, string> = {
  productivity: "#5B4FCF",
  entertainment: "#EA580C",
  cloud: "#0891B2",
  developer: "#7C3AED",
  design: "#DB2777",
  other: "#64748B",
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
  const dotColor =
    categoryDotColors[subscription.category] || categoryDotColors.other;

  return (
    <>
      <div className="rounded-xl border border-border bg-card p-5 card-shadow transition-all duration-200 hover:card-shadow-hover">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            {/* Name + link */}
            <div className="flex items-center gap-2">
              <h3 className="truncate text-base font-semibold text-foreground">
                {subscription.name}
              </h3>
              {subscription.website && (
                <a
                  href={subscription.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-muted-foreground transition-colors hover:text-primary" />
                </a>
              )}
            </div>

            {/* Amount */}
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="text-[26px] font-bold tabular-nums leading-none text-foreground">
                {currencySymbols[subscription.currency]}
                {subscription.amount.toFixed(2)}
              </span>
              <span className="text-sm text-muted-foreground">
                / {billingCycleLabels[subscription.billingCycle]}
              </span>
            </div>

            {/* Next billing */}
            <p
              className={`mt-3 text-sm font-medium ${
                daysUntil !== null && daysUntil <= 7
                  ? "text-amber-600"
                  : "text-muted-foreground"
              }`}
            >
              下次扣费：{formatDaysUntil(daysUntil)}
            </p>

            {/* Badges */}
            <div className="mt-3 flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <div
                  className="h-2 w-2 flex-shrink-0 rounded-full"
                  style={{ backgroundColor: dotColor }}
                />
                <span className="text-xs text-muted-foreground">
                  {subscriptionCategoryLabels[subscription.category]}
                </span>
              </div>
              <Badge
                variant="outline"
                className={`text-xs font-medium ${statusStyles[subscription.status]}`}
              >
                {subscriptionStatusLabels[subscription.status]}
              </Badge>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-1 flex-shrink-0">
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 rounded-lg hover:bg-accent"
              onClick={() => setIsEditing(true)}
            >
              <Pencil className="h-3.5 w-3.5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 rounded-lg text-destructive hover:bg-destructive/10"
              onClick={handleDelete}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {subscription.notes && (
          <p className="mt-4 border-t border-border pt-4 text-sm text-muted-foreground">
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
