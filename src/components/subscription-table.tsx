/**
 * 订阅列表表格组件 - Notion 风格
 * 
 * 桌面端展示订阅列表的结构化表格
 * 
 * 特性：
 * - Notion 风格的简洁表格设计
 * - 悬停时显示操作按钮
 * - 浅色次级颜色标识状态
 * - 支持编辑和删除操作
 * - 清晰的视觉层次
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
  active: "bg-success/20 text-success hover:bg-success/30 border-success/30",
  cancelled: "bg-neutral text-neutral-foreground hover:bg-neutral/80 border-border",
  trial: "bg-warning text-warning-foreground hover:bg-warning/90 border-warning/50",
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
      <div className="rounded-lg border border-border bg-card overflow-hidden shadow-[0px_3px_9px_rgba(0,0,0,0.03)]">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="font-medium text-muted-foreground text-sm h-11">
                服务名称
              </TableHead>
              <TableHead className="font-medium text-muted-foreground text-sm h-11">
                金额/周期
              </TableHead>
              <TableHead className="font-medium text-muted-foreground text-sm h-11">
                下次扣费
              </TableHead>
              <TableHead className="font-medium text-muted-foreground text-sm h-11">
                分类
              </TableHead>
              <TableHead className="font-medium text-muted-foreground text-sm h-11">
                状态
              </TableHead>
              <TableHead className="w-[100px] font-medium text-muted-foreground text-sm h-11">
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
                    className="group border-border hover:bg-accent/30 transition-colors duration-150"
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
                      <Badge
                        variant="outline"
                        className={`text-xs font-medium transition-colors ${statusColors[sub.status]}`}
                      >
                        {subscriptionStatusLabels[sub.status]}
                      </Badge>
                    </TableCell>
                    <TableCell className="py-3.5">
                      <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 rounded-md hover:bg-accent/50 transition-colors"
                          onClick={() => setEditingSubscription(sub)}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Button>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 rounded-md text-destructive hover:bg-destructive/10 transition-colors"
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
