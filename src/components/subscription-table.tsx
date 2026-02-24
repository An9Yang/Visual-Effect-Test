/**
 * 订阅列表表格组件
 *
 * 桌面端展示订阅列表的结构化表格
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
import { getDaysUntilNextBilling, formatDaysUntil } from "@/lib/subscription-utils";

interface SubscriptionTableProps {
  subscriptions: Subscription[];
}

const statusColors = {
  active: "bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 text-emerald-600 border-emerald-500/20",
  cancelled: "bg-muted text-muted-foreground border-border/50",
  trial: "bg-gradient-to-r from-amber-500/10 to-amber-500/5 text-amber-600 border-amber-500/20",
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
      <div className="rounded-2xl border border-border/50 bg-card overflow-hidden shadow-[var(--shadow-md)]">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border/50 bg-muted/50">
              <TableHead className="font-semibold text-muted-foreground text-xs uppercase tracking-wider h-11">
                服务名称
              </TableHead>
              <TableHead className="font-semibold text-muted-foreground text-xs uppercase tracking-wider h-11">
                金额/周期
              </TableHead>
              <TableHead className="font-semibold text-muted-foreground text-xs uppercase tracking-wider h-11">
                下次扣费
              </TableHead>
              <TableHead className="font-semibold text-muted-foreground text-xs uppercase tracking-wider h-11">
                分类
              </TableHead>
              <TableHead className="font-semibold text-muted-foreground text-xs uppercase tracking-wider h-11">
                状态
              </TableHead>
              <TableHead className="w-[100px] font-semibold text-muted-foreground text-xs uppercase tracking-wider h-11">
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
                    className="group border-border/50 hover:bg-accent/40 transition-colors duration-150"
                  >
                    <TableCell className="font-medium text-sm py-4">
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
                    <TableCell className="py-4">
                      <div className="flex flex-col gap-0.5">
                        <span className="font-bold tabular-nums text-sm text-foreground">
                          {currencySymbols[sub.currency]}
                          {sub.amount.toFixed(2)}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {billingCycleLabels[sub.billingCycle]}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="py-4">
                      <span className={`text-sm font-medium ${daysUntil <= 3 ? "text-amber-600" : "text-foreground"}`}>
                        {formatDaysUntil(daysUntil)}
                      </span>
                    </TableCell>
                    <TableCell className="py-4">
                      <span className="text-sm text-muted-foreground">
                        {subscriptionCategoryLabels[sub.category]}
                      </span>
                    </TableCell>
                    <TableCell className="py-4">
                      <Badge
                        variant="outline"
                        className={`text-xs font-semibold transition-colors ${statusColors[sub.status]}`}
                      >
                        {subscriptionStatusLabels[sub.status]}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-4">
                      <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 rounded-lg hover:bg-accent/50 transition-colors"
                          onClick={() => setEditingSubscription(sub)}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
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
