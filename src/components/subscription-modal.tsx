/**
 * 订阅表单模态框组件 - Notion 风格
 * 
 * 用于新增和编辑订阅的交互界面
 * 
 * 特性：
 * - Notion 风格的简洁模态框
 * - 使用 react-hook-form + Zod 验证
 * - 支持创建和编辑两种模式
 * - 白色输入框背景
 * - 实时验证反馈
 */

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { trpc } from "@/client/trpc";
import {
  CreateSubscriptionInputSchema,
  type CreateSubscriptionInput,
  type Subscription,
  subscriptionCategoryLabels,
  subscriptionStatusLabels,
  currencySymbols,
  billingCycleLabels,
} from "@/types/subscription";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

interface SubscriptionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  subscription?: Subscription;
}

export function SubscriptionModal({
  open,
  onOpenChange,
  subscription,
}: SubscriptionModalProps) {
  const queryClient = useQueryClient();
  const isEditing = !!subscription;

  const form = useForm<CreateSubscriptionInput>({
    resolver: zodResolver(CreateSubscriptionInputSchema),
    defaultValues: subscription
      ? {
          name: subscription.name,
          amount: subscription.amount,
          currency: subscription.currency,
          billingCycle: subscription.billingCycle,
          firstBillingDate: subscription.firstBillingDate,
          category: subscription.category,
          status: subscription.status,
          website: subscription.website,
          notes: subscription.notes,
        }
      : {
          name: "",
          amount: 0,
          currency: "CNY",
          billingCycle: "monthly",
          firstBillingDate: new Date().toISOString().split("T")[0] ?? "",
          category: "other",
          status: "active",
          website: "",
          notes: "",
        },
  });

  const createMutation = useMutation(
    trpc.subscription.create.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: trpc.subscription.list.queryKey(),
        });
        toast.success("订阅添加成功");
        onOpenChange(false);
        form.reset();
      },
      onError: (error) => {
        toast.error("添加失败：" + error.message);
      },
    })
  );

  const updateMutation = useMutation(
    trpc.subscription.update.mutationOptions({
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: trpc.subscription.list.queryKey(),
        });
        toast.success("订阅更新成功");
        onOpenChange(false);
      },
      onError: (error) => {
        toast.error("更新失败：" + error.message);
      },
    })
  );

  const onSubmit = (data: CreateSubscriptionInput) => {
    if (isEditing) {
      updateMutation.mutate({ ...data, id: subscription.id });
    } else {
      createMutation.mutate(data);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[500px] bg-card border-border rounded-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-foreground">
            {isEditing ? "编辑订阅服务" : "添加新的订阅服务"}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">
                    服务名称 *
                  </FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="如：Netflix、ChatGPT Plus" 
                      className="h-9 bg-input border-border text-sm focus-visible:ring-1 focus-visible:ring-ring"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="website"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">
                    服务官网
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="https://example.com"
                      className="h-9 bg-input border-border text-sm focus-visible:ring-1 focus-visible:ring-ring"
                      {...field}
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">
                      金额 *
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        className="h-9 bg-input border-border text-sm focus-visible:ring-1 focus-visible:ring-ring"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value))
                        }
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="currency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">
                      币种 *
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="h-9 bg-input border-border text-sm">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.entries(currencySymbols).map(([key, symbol]) => (
                          <SelectItem key={key} value={key} className="text-sm">
                            {symbol} {key}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="billingCycle"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">
                    付费周期 *
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="h-9 bg-input border-border text-sm">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {Object.entries(billingCycleLabels).map(([key, label]) => (
                        <SelectItem key={key} value={key} className="text-sm">
                          {label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="firstBillingDate"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">
                    首次扣费日期 *
                  </FormLabel>
                  <FormControl>
                    <Input 
                      type="date" 
                      className="h-9 bg-input border-border text-sm focus-visible:ring-1 focus-visible:ring-ring"
                      {...field} 
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-3">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">
                      分类 *
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="h-9 bg-input border-border text-sm">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.entries(subscriptionCategoryLabels).map(
                          ([key, label]) => (
                            <SelectItem key={key} value={key} className="text-sm">
                              {label}
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground">
                      状态 *
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="h-9 bg-input border-border text-sm">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {Object.entries(subscriptionStatusLabels).map(
                          ([key, label]) => (
                            <SelectItem key={key} value={key} className="text-sm">
                              {label}
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground">
                    备注
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="记录一些说明或提醒"
                      className="bg-input border-border text-sm resize-none focus-visible:ring-1 focus-visible:ring-ring"
                      rows={3}
                      {...field}
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-2 pt-3">
              <Button
                type="button"
                variant="outline"
                className="h-9 border-border hover:bg-accent/30 text-sm"
                onClick={() => onOpenChange(false)}
              >
                取消
              </Button>
              <Button
                type="submit"
                className="h-9 bg-primary text-primary-foreground hover:bg-primary/90 px-5 text-sm font-medium"
                disabled={createMutation.isPending || updateMutation.isPending}
              >
                {isEditing ? "保存" : "添加"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
