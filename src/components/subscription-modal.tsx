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
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-[500px] bg-background/95 backdrop-blur-xl border-white/10 rounded-2xl shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold tracking-tight text-foreground">
            {isEditing ? "编辑数字资产" : "接入新数字资产"}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-sm font-medium text-foreground/90">
                    资产名称 <span className="text-primary">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="如：Netflix、ChatGPT Plus"
                      className="h-11 rounded-xl bg-black/20 border-white/5 text-sm focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary/50 transition-all placeholder:text-muted-foreground/50"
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
                  <FormLabel className="text-sm font-medium text-foreground/90">
                    服务官网
                  </FormLabel>
                  <FormControl>
                    <Input
                      placeholder="https://example.com"
                      className="h-11 rounded-xl bg-black/20 border-white/5 text-sm focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary/50 transition-all placeholder:text-muted-foreground/50"
                      {...field}
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground/90">
                      金额 <span className="text-primary">*</span>
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        placeholder="0.00"
                        className="h-11 rounded-xl bg-black/20 border-white/5 text-sm focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary/50 transition-all"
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
                    <FormLabel className="text-sm font-medium text-foreground/90">
                      支付币种 <span className="text-primary">*</span>
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="h-11 rounded-xl bg-black/20 border-white/5 text-sm focus:ring-1 focus:ring-primary">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-background/95 backdrop-blur-xl border-white/10 rounded-xl shadow-xl">
                        {Object.entries(currencySymbols).map(([key, symbol]) => (
                          <SelectItem key={key} value={key} className="text-sm focus:bg-white/10 rounded-lg cursor-pointer">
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
                  <FormLabel className="text-sm font-medium text-foreground/90">
                    扣费周期 <span className="text-primary">*</span>
                  </FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger className="h-11 rounded-xl bg-black/20 border-white/5 text-sm focus:ring-1 focus:ring-primary">
                        <SelectValue />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent className="bg-background/95 backdrop-blur-xl border-white/10 rounded-xl shadow-xl">
                      {Object.entries(billingCycleLabels).map(([key, label]) => (
                        <SelectItem key={key} value={key} className="text-sm focus:bg-white/10 rounded-lg cursor-pointer">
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
                  <FormLabel className="text-sm font-medium text-foreground/90">
                    首次扣费日期 <span className="text-primary">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="date"
                      className="h-11 rounded-xl bg-black/20 border-white/5 text-sm focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary/50 transition-all"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium text-foreground/90">
                      分类标签 <span className="text-primary">*</span>
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="h-11 rounded-xl bg-black/20 border-white/5 text-sm focus:ring-1 focus:ring-primary">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-background/95 backdrop-blur-xl border-white/10 rounded-xl shadow-xl">
                        {Object.entries(subscriptionCategoryLabels).map(
                          ([key, label]) => (
                            <SelectItem key={key} value={key} className="text-sm focus:bg-white/10 rounded-lg cursor-pointer">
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
                    <FormLabel className="text-sm font-medium text-foreground/90">
                      运行状态 <span className="text-primary">*</span>
                    </FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="h-11 rounded-xl bg-black/20 border-white/5 text-sm focus:ring-1 focus:ring-primary">
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-background/95 backdrop-blur-xl border-white/10 rounded-xl shadow-xl">
                        {Object.entries(subscriptionStatusLabels).map(
                          ([key, label]) => (
                            <SelectItem key={key} value={key} className="text-sm focus:bg-white/10 rounded-lg cursor-pointer">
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
                  <FormLabel className="text-sm font-medium text-foreground/90">
                    资产备注
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="记录一些说明或追踪备忘..."
                      className="bg-black/20 border-white/5 rounded-xl text-sm resize-none focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary/50 transition-all placeholder:text-muted-foreground/50"
                      rows={3}
                      {...field}
                      value={field.value || ""}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end gap-3 pt-6">
              <Button
                type="button"
                variant="outline"
                className="h-11 rounded-full border-white/10 bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors"
                onClick={() => onOpenChange(false)}
              >
                取消
              </Button>
              <Button
                type="submit"
                className="h-11 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 px-8 text-sm font-semibold shadow-[0_0_20px_rgba(79,70,229,0.3)] transition-all"
                disabled={createMutation.isPending || updateMutation.isPending}
              >
                {isEditing ? "保存修改" : "确认接入"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
