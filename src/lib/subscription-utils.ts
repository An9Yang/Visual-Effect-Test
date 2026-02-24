/**
 * 订阅管理相关的工具函数
 * 
 * 包含：
 * - 日期计算和格式化
 * - 金额格式化
 * - 下次扣费日期计算
 * - 倒计时计算
 */

import type { BillingCycle, Currency, Subscription } from "@/types/subscription";
import { currencySymbols } from "@/types/subscription";

/**
 * 根据首次扣费日期和付费周期计算下次扣费日期
 */
export function calculateNextBillingDate(
  firstBillingDate: string,
  billingCycle: BillingCycle
): string {
  const first = new Date(firstBillingDate);
  const now = new Date();
  const next = new Date(first);

  // 如果首次扣费日期在未来，直接返回
  if (first > now) {
    return firstBillingDate;
  }

  // 根据周期类型计算下次扣费日期
  switch (billingCycle) {
    case "monthly": {
      // 计算已经过去了多少个月
      const monthsPassed = Math.floor(
        (now.getTime() - first.getTime()) / (30 * 24 * 60 * 60 * 1000)
      );
      next.setMonth(first.getMonth() + monthsPassed + 1);
      break;
    }
    case "quarterly": {
      // 每 3 个月
      const quartersPassed = Math.floor(
        (now.getTime() - first.getTime()) / (90 * 24 * 60 * 60 * 1000)
      );
      next.setMonth(first.getMonth() + (quartersPassed + 1) * 3);
      break;
    }
    case "yearly": {
      // 每 12 个月
      const yearsPassed = Math.floor(
        (now.getTime() - first.getTime()) / (365 * 24 * 60 * 60 * 1000)
      );
      next.setFullYear(first.getFullYear() + yearsPassed + 1);
      break;
    }
  }

  // 确保下次扣费日期在未来
  while (next <= now) {
    switch (billingCycle) {
      case "monthly":
        next.setMonth(next.getMonth() + 1);
        break;
      case "quarterly":
        next.setMonth(next.getMonth() + 3);
        break;
      case "yearly":
        next.setFullYear(next.getFullYear() + 1);
        break;
    }
  }

  return next.toISOString().split("T")[0] ?? firstBillingDate;
}

/**
 * 计算距离下次扣费还有多少天
 */
export function getDaysUntilNextBilling(nextBillingDate: string): number {
  const next = new Date(nextBillingDate);
  const now = new Date();
  const diff = next.getTime() - now.getTime();
  return Math.ceil(diff / (24 * 60 * 60 * 1000));
}

/**
 * 格式化倒计时文本
 */
export function formatDaysUntil(days: number): string {
  if (days < 0) return "已过期";
  if (days === 0) return "今天";
  if (days === 1) return "明天";
  if (days <= 7) return `${days}天后`;
  if (days <= 30) return `${Math.floor(days / 7)}周后`;
  return `${Math.floor(days / 30)}月后`;
}

/**
 * 格式化金额显示
 */
export function formatAmount(amount: number, currency: Currency): string {
  const symbol = currencySymbols[currency];
  return `${symbol}${amount.toFixed(2)}`;
}

/**
 * 格式化日期显示 (YYYY-MM-DD -> YYYY年MM月DD日)
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  return `${year}年${month}月${day}日`;
}

/**
 * 计算所有活跃订阅的月度总开销
 * 将不同周期的订阅统一转换为月度开销
 */
export function calculateMonthlyTotal(subscriptions: Subscription[]): number {
  return subscriptions
    .filter((sub) => sub.status === "active")
    .reduce((total, sub) => {
      let monthlyAmount = sub.amount;

      // 转换为月度开销
      switch (sub.billingCycle) {
        case "yearly":
          monthlyAmount = sub.amount / 12;
          break;
        case "quarterly":
          monthlyAmount = sub.amount / 3;
          break;
        case "monthly":
        default:
          monthlyAmount = sub.amount;
          break;
      }

      // 简化处理：统一按 CNY 计算（MVP 版本）
      // 未来可以添加汇率转换
      return total + monthlyAmount;
    }, 0);
}

/**
 * 获取即将续费的订阅（未来指定天数内）
 */
export function getUpcomingBillings(
  subscriptions: Subscription[],
  days: number
): Subscription[] {
  return subscriptions
    .filter((sub) => {
      if (sub.status !== "active") return false;
      const daysUntil = getDaysUntilNextBilling(sub.nextBillingDate);
      return daysUntil >= 0 && daysUntil <= days;
    })
    .sort((a, b) => {
      return (
        new Date(a.nextBillingDate).getTime() -
        new Date(b.nextBillingDate).getTime()
      );
    });
}
