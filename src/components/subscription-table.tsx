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
import { SubscriptionModal } from "./subscription-modal";
import { getDaysUntilNextBilling, formatDaysUntil } from "@/lib/subscription-utils";

interface SubscriptionTableProps {
  subscriptions: Subscription[];
}

const statusDotColors: Record<string, string> = {
  active: "bg-success",
  cancelled: "bg-muted-foreground/40",
  trial: "bg-warning",
};

export function SubscriptionTable({
  subscriptions,
}: SubscriptionTableProps) {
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
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="text-xs font-medium text-muted-foreground h-10">
                服务名称
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground h-10">
                金额/周期
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground h-10">
                下次扣费
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground h-10">
                分类
              </TableHead>
              <TableHead className="text-xs font-medium text-muted-foreground h-10">
                状态
              </TableHead>
              <TableHead className="w-[100px] text-xs font-medium text-muted-foreground h-10">
                操作
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {subscriptions.map((sub) => {
                const daysUntil = getDaysUntilNextBilling(sub.nextBillingDate);
                return (
                  <TableRow
                    key={sub.id}
                    className="group border-border hover:bg-accent/20 transition-colors duration-100"
                  >
                    <TableCell className="font-medium text-sm py-3.5">
                      <div className="flex items-center gap-2">
                        <span className="text-foreground">{sub.name}</span>
                        {sub.website && (
                          <a
                            href={sub.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="opacity-0 transition-opacity group-hover:opacity-100"
                          >
                            <ExternalLink className="h-3.5 w-3.5 text-muted-foreground hover:text-foreground" />
                          </a>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="py-3.5">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-medium tabular-nums text-sm text-foreground">
                          {currencySymbols[sub.currency]}
                          {sub.amount.toFixed(2)}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {billingCycleLabels[sub.billingCycle]}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="py-3.5">
                      <span className="text-sm text-foreground">
                        {formatDaysUntil(daysUntil)}
                      </span>
                    </TableCell>
                    <TableCell className="py-3.5">
                      <span className="text-sm text-muted-foreground">
                        {subscriptionCategoryLabels[sub.category]}
                      </span>
                    </TableCell>
                    <TableCell className="py-3.5">
                      <div className="flex items-center gap-2">
                        <div className={`h-2 w-2 rounded-full ${statusDotColors[sub.status]}`} />
                        <span className="text-sm text-muted-foreground">
                          {subscriptionStatusLabels[sub.status]}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="py-3.5">
                      <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 rounded-md text-muted-foreground hover:text-foreground transition-colors"
                          onClick={() => setEditingSubscription(sub)}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 rounded-md text-muted-foreground hover:text-destructive transition-colors"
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
