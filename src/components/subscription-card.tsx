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
import { SubscriptionModal } from "./subscription-modal";
import { getDaysUntilNextBilling, formatDaysUntil } from "@/lib/subscription-utils";

const serif = { fontFamily: '"Noto Serif SC", Georgia, serif' };

interface SubscriptionCardProps {
  subscription: Subscription;
}

const statusDotColors: Record<string, string> = {
  active: "bg-success",
  cancelled: "bg-muted-foreground/40",
  trial: "bg-warning",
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
      <div className="rounded-2xl border border-border bg-card p-6">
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
              <span
                className="text-2xl font-bold tabular-nums leading-none text-foreground"
                style={serif}
              >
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
            <div className="mt-3 flex items-center gap-3">
              <span className="text-xs text-muted-foreground">
                {subscriptionCategoryLabels[subscription.category]}
              </span>
              <div className="flex items-center gap-1.5">
                <div className={`h-2 w-2 rounded-full ${statusDotColors[subscription.status]}`} />
                <span className="text-xs text-muted-foreground">
                  {subscriptionStatusLabels[subscription.status]}
                </span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-1 shrink-0">
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 rounded-md text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setIsEditing(true)}
            >
              <Pencil className="h-3.5 w-3.5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-7 w-7 rounded-md text-muted-foreground hover:text-destructive transition-colors"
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
