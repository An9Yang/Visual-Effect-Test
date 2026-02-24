/**
 * 订阅管理 tRPC 路由
 * 
 * 提供订阅的 CRUD 操作：
 * - list: 获取所有订阅列表
 * - create: 创建新订阅
 * - update: 更新订阅信息
 * - delete: 删除订阅
 * 
 * MVP 版本使用内存存储，生产环境应替换为数据库
 */

import { publicProcedure } from "../procedure";
import { z } from "zod";
import type { Subscription } from "@/types/subscription";
import {
  CreateSubscriptionInputSchema,
  UpdateSubscriptionInputSchema,
} from "@/types/subscription";
import { calculateNextBillingDate } from "@/lib/subscription-utils";

// 临时内存存储（MVP 版本）
let subscriptions: Subscription[] = [];

export const subscriptionRouter = {
  /**
   * 获取所有订阅列表
   */
  list: publicProcedure.query(() => {
    return subscriptions;
  }),

  /**
   * 创建新订阅
   */
  create: publicProcedure
    .input(CreateSubscriptionInputSchema)
    .mutation(({ input }) => {
      const now = new Date().toISOString();
      const nextBillingDate = calculateNextBillingDate(
        input.firstBillingDate,
        input.billingCycle
      );

      const newSubscription: Subscription = {
        id: crypto.randomUUID(),
        name: input.name,
        amount: input.amount,
        currency: input.currency,
        billingCycle: input.billingCycle,
        firstBillingDate: input.firstBillingDate,
        nextBillingDate,
        category: input.category,
        status: input.status,
        website: input.website,
        notes: input.notes,
        createdAt: now,
        updatedAt: now,
      };

      subscriptions.push(newSubscription);
      return newSubscription;
    }),

  /**
   * 更新订阅信息
   */
  update: publicProcedure
    .input(UpdateSubscriptionInputSchema)
    .mutation(({ input }) => {
      const index = subscriptions.findIndex((sub) => sub.id === input.id);
      if (index === -1) {
        throw new Error("订阅不存在");
      }

      const existingSub = subscriptions[index]!;
      
      // Calculate new nextBillingDate if firstBillingDate or billingCycle changed
      const needsRecalculation = input.firstBillingDate || input.billingCycle;
      const nextBillingDate = needsRecalculation
        ? calculateNextBillingDate(
            input.firstBillingDate || existingSub.firstBillingDate,
            input.billingCycle || existingSub.billingCycle
          )
        : existingSub.nextBillingDate;

      const updatedSubscription: Subscription = {
        id: existingSub.id,
        name: input.name ?? existingSub.name,
        amount: input.amount ?? existingSub.amount,
        currency: input.currency ?? existingSub.currency,
        billingCycle: input.billingCycle ?? existingSub.billingCycle,
        firstBillingDate: input.firstBillingDate ?? existingSub.firstBillingDate,
        nextBillingDate,
        category: input.category ?? existingSub.category,
        status: input.status ?? existingSub.status,
        website: input.website ?? existingSub.website,
        notes: input.notes ?? existingSub.notes,
        createdAt: existingSub.createdAt,
        updatedAt: new Date().toISOString(),
      };

      subscriptions[index] = updatedSubscription;
      return updatedSubscription;
    }),

  /**
   * 删除订阅
   */
  delete: publicProcedure
    .input(z.object({ id: z.string() }))
    .mutation(({ input }) => {
      const index = subscriptions.findIndex((sub) => sub.id === input.id);
      if (index === -1) {
        throw new Error("订阅不存在");
      }

      subscriptions.splice(index, 1);
      return { success: true };
    }),
};
