/**
 * 订阅管理系统的核心类型定义和 Zod 验证模式
 * 
 * 包含：
 * - 订阅状态、分类、币种、付费周期的枚举定义
 * - Subscription 数据结构的 Zod schema
 * - TypeScript 类型推导
 */

import { z } from "zod";

/**
 * 订阅服务状态
 */
export const SubscriptionStatusSchema = z.enum(["active", "cancelled", "trial"]);
export type SubscriptionStatus = z.infer<typeof SubscriptionStatusSchema>;

export const subscriptionStatusLabels: Record<SubscriptionStatus, string> = {
  active: "使用中",
  cancelled: "已取消",
  trial: "试用期",
};

/**
 * 订阅服务分类
 */
export const SubscriptionCategorySchema = z.enum([
  "productivity",
  "entertainment",
  "cloud",
  "developer",
  "design",
  "other",
]);
export type SubscriptionCategory = z.infer<typeof SubscriptionCategorySchema>;

export const subscriptionCategoryLabels: Record<SubscriptionCategory, string> = {
  productivity: "生产力",
  entertainment: "娱乐",
  cloud: "云服务",
  developer: "开发工具",
  design: "设计工具",
  other: "其他",
};

/**
 * 币种
 */
export const CurrencySchema = z.enum(["CNY", "USD", "EUR", "GBP", "JPY"]);
export type Currency = z.infer<typeof CurrencySchema>;

export const currencySymbols: Record<Currency, string> = {
  CNY: "¥",
  USD: "$",
  EUR: "€",
  GBP: "£",
  JPY: "¥",
};

/**
 * 付费周期
 */
export const BillingCycleSchema = z.enum(["monthly", "quarterly", "yearly"]);
export type BillingCycle = z.infer<typeof BillingCycleSchema>;

export const billingCycleLabels: Record<BillingCycle, string> = {
  monthly: "月付",
  quarterly: "季付",
  yearly: "年付",
};

/**
 * 订阅数据结构 Schema
 */
export const SubscriptionSchema = z.object({
  id: z.string(),
  name: z.string({ error: "服务名称不能为空" }).min(1, "服务名称不能为空"),
  amount: z.number({ error: "金额必须是数字" }).positive("金额必须大于 0"),
  currency: CurrencySchema,
  billingCycle: BillingCycleSchema,
  firstBillingDate: z.string({ error: "首次扣费日期不能为空" }),
  nextBillingDate: z.string(),
  category: SubscriptionCategorySchema,
  status: SubscriptionStatusSchema,
  website: z.string().optional(),
  notes: z.string().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type Subscription = z.infer<typeof SubscriptionSchema>;

/**
 * 创建订阅的输入 Schema（不包含自动生成的字段）
 */
export const CreateSubscriptionInputSchema = SubscriptionSchema.omit({
  id: true,
  nextBillingDate: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateSubscriptionInput = z.infer<typeof CreateSubscriptionInputSchema>;

/**
 * 更新订阅的输入 Schema
 */
export const UpdateSubscriptionInputSchema = SubscriptionSchema.partial().required({
  id: true,
});

export type UpdateSubscriptionInput = z.infer<typeof UpdateSubscriptionInputSchema>;
