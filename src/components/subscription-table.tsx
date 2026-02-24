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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SubscriptionModal } from "./subscription-modal";
import {
  getDaysUntilNextBilling,
  formatDaysUntil,
} from "@/lib/subscription-utils";

interface SubscriptionTableProps {
  subscriptions: Subscription[];
}

const statusStyles = {
  active:
    "bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100",
  cancelled:
    "bg-neutral text-neutral-foreground border-border hover:bg-neutral/80",
  trial: "bg-amber-50 text-amber-700 border-amber-200 hover:bg-amber-100",
};

const categoryDotColors: Record<string, string> = {
  productivity: "#5B4FCF",
  entertainment: "#EA580C",
  cloud: "#0891B2",
  developer: "#7C3AED",
  design: "#DB2777",
  other: "#64748B",
};

export function SubscriptionTable({ subscriptions }: SubscriptionTableProps) {
  const queryClient = useQueryClient();
  const [editingSubscription, setEditingSubscription] =
    useState<Subscription | null>(null);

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

  const handleDelete = (id: string, name: string) => {
    if (confirm(`确定要删除「${name}」吗？`)) {
      deleteMutation.mutate({ id });
    }
  };

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-border bg-card card-shadow">
        <Table>
          <TableHeader>
            <TableRow className="border-border hover:bg-transparent">
              <TableHead className="h-11 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                服务名称
              </TableHead>
              <TableHead className="h-11 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                金额 / 周期
              </TableHead>
              <TableHead className="h-11 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                下次扣费
              </TableHead>
              <TableHead className="h-11 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                分类
              </TableHead>
              <TableHead className="h-11 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                状态
              </TableHead>
              <TableHead className="h-11 w-[88px] text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                操作
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subscriptions.map((sub) => {
              const daysUntil = getDaysUntilNextBilling(sub.nextBillingDate);
              const dotColor =
                categoryDotColors[sub.category] || categoryDotColors.other;

              return (
                <TableRow
                  key={sub.id}
                  className="group border-border transition-colors duration-100 hover:bg-accent/25"
                >
                  <TableCell className="py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">
                        {sub.name}
                      </span>
                      {sub.website && (
                        <a
                          href={sub.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="opacity-0 transition-opacity group-hover:opacity-100"
                        >
                          <ExternalLink className="h-3.5 w-3.5 text-muted-foreground hover:text-primary" />
                        </a>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-sm font-bold tabular-nums text-foreground">
                        {currencySymbols[sub.currency]}
                        {sub.amount.toFixed(2)}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {billingCycleLabels[sub.billingCycle]}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <span
                      className={`text-sm font-medium ${
                        daysUntil !== null && daysUntil <= 7
                          ? "text-amber-600"
                          : "text-foreground"
                      }`}
                    >
                      {formatDaysUntil(daysUntil)}
                    </span>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex items-center gap-1.5">
                      <div
                        className="h-2 w-2 flex-shrink-0 rounded-full"
                        style={{ backgroundColor: dotColor }}
                      />
                      <span className="text-sm text-muted-foreground">
                        {subscriptionCategoryLabels[sub.category]}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <Badge
                      variant="outline"
                      className={`text-xs font-medium transition-colors ${statusStyles[sub.status]}`}
                    >
                      {subscriptionStatusLabels[sub.status]}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7 rounded-lg hover:bg-accent"
                        onClick={() => setEditingSubscription(sub)}
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-7 w-7 rounded-lg text-destructive hover:bg-destructive/10"
                        onClick={() => handleDelete(sub.id, sub.name)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      <SubscriptionModal
        open={!!editingSubscription}
        onOpenChange={(open) => !open && setEditingSubscription(null)}
        subscription={editingSubscription || undefined}
      />
    </>
  );
}
