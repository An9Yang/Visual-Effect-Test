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
  active: "bg-success/10 text-success border-success/20",
  cancelled: "bg-white/5 text-muted-foreground border-white/10",
  trial: "bg-warning/10 text-warning border-warning/20",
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
      <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.12)]">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-white/10 bg-black/20">
              <TableHead className="font-medium text-muted-foreground/80 text-sm h-12">
                服务名称
              </TableHead>
              <TableHead className="font-medium text-muted-foreground/80 text-sm h-12">
                金额 / 周期
              </TableHead>
              <TableHead className="font-medium text-muted-foreground/80 text-sm h-12">
                下次扣费
              </TableHead>
              <TableHead className="font-medium text-muted-foreground/80 text-sm h-12">
                分类标签
              </TableHead>
              <TableHead className="font-medium text-muted-foreground/80 text-sm h-12">
                当前状态
              </TableHead>
              <TableHead className="w-[100px] font-medium text-muted-foreground/80 text-sm h-12 text-right pr-6">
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
                  className="group border-white/5 hover:bg-white/5 transition-colors duration-200"
                >
                  <TableCell className="font-medium text-sm py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-foreground font-semibold tracking-tight">{sub.name}</span>
                      {sub.website && (
                        <a
                          href={sub.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="opacity-0 transition-all group-hover:opacity-100 p-1 rounded-md hover:bg-white/10 -ml-1"
                        >
                          <ExternalLink className="h-3.5 w-3.5 text-muted-foreground hover:text-primary" />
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
                      <span className="text-xs font-medium text-muted-foreground/70">
                        {billingCycleLabels[sub.billingCycle]}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    <span className={`text-sm font-semibold tabular-nums ${daysUntil <= 7 ? 'text-warning drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]' : 'text-foreground'}`}>
                      {formatDaysUntil(daysUntil)}
                    </span>
                  </TableCell>
                  <TableCell className="py-4">
                    <Badge variant="outline" className="text-xs font-medium border-white/10 bg-black/40 text-muted-foreground">
                      {subscriptionCategoryLabels[sub.category]}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-4">
                    <Badge
                      variant="outline"
                      className={`text-xs font-medium backdrop-blur-sm ${statusColors[sub.status]}`}
                    >
                      {subscriptionStatusLabels[sub.status]}
                    </Badge>
                  </TableCell>
                  <TableCell className="py-4 text-right pr-4">
                    <div className="flex justify-end gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 rounded-lg border border-transparent hover:border-white/10 hover:bg-white/10 transition-all text-muted-foreground hover:text-primary"
                        onClick={() => setEditingSubscription(sub)}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon"
                        variant="ghost"
                        className="h-8 w-8 rounded-lg border border-transparent hover:border-destructive/20 hover:bg-destructive/10 transition-all text-muted-foreground hover:text-destructive"
                        onClick={() => handleDelete(sub.id, sub.name)}
                      >
                        <Trash2 className="h-4 w-4" />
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
