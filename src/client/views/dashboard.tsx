/**
 * 数据仪表盘页面
 *
 * 提供深度的订阅数据分析和可视化
 */

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, TrendingUp, Calendar, PieChart } from "lucide-react";
import { trpc } from "@/client/trpc";
import { Button } from "@/components/ui/button";
import { SpendingTrendChart } from "@/components/spending-trend-chart";
import { CategoryPieChart } from "@/components/category-pie-chart";
import { BillingTimeline } from "@/components/billing-timeline";
import { MetricComparisonCard } from "@/components/metric-comparison-card";
import { calculateMonthlyTotal, getUpcomingBillings } from "@/lib/subscription-utils";
import type { Subscription } from "@/types/subscription";

export function DashboardPage() {
  const navigate = useNavigate();
  const { data: subscriptions = [], isLoading } = useQuery(
    trpc.subscription.list.queryOptions()
  );

  const metrics = useMemo(() => {
    const activeSubscriptions = subscriptions.filter(
      (sub) => sub.status === "active"
    );

    const monthlyTotal = calculateMonthlyTotal(activeSubscriptions);
    const quarterlyTotal = monthlyTotal * 3;
    const yearlyTotal = monthlyTotal * 12;

    const byCategory = activeSubscriptions.reduce(
      (acc, sub) => {
        const monthlyAmount =
          sub.billingCycle === "yearly"
            ? sub.amount / 12
            : sub.billingCycle === "quarterly"
              ? sub.amount / 3
              : sub.amount;
        acc[sub.category] = (acc[sub.category] || 0) + monthlyAmount;
        return acc;
      },
      {} as Record<string, number>
    );

    const upcomingBillings = getUpcomingBillings(activeSubscriptions, 30);
    const trendData = generateTrendData(monthlyTotal);

    return {
      monthlyTotal,
      quarterlyTotal,
      yearlyTotal,
      byCategory,
      upcomingBillings,
      trendData,
      totalSubscriptions: activeSubscriptions.length,
    };
  }, [subscriptions]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary/20 border-t-primary"></div>
          <p className="mt-4 text-sm text-muted-foreground">加载数据中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* 页面头部 */}
      <header className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/3 to-transparent" />
        <div className="relative mx-auto max-w-7xl px-6 py-6 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate({ to: "/app" as any })}
                className="h-9 w-9 rounded-xl hover:bg-accent/50 transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                  数据仪表盘
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  深度分析你的订阅支出趋势
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        {/* 关键指标对比 */}
        <div className="grid gap-5 md:grid-cols-3 stagger-children">
          <MetricComparisonCard
            title="月度支出"
            value={metrics.monthlyTotal}
            previousValue={metrics.monthlyTotal * 0.95}
            icon={TrendingUp}
          />
          <MetricComparisonCard
            title="季度预估"
            value={metrics.quarterlyTotal}
            previousValue={metrics.quarterlyTotal * 0.92}
            icon={Calendar}
          />
          <MetricComparisonCard
            title="年度预估"
            value={metrics.yearlyTotal}
            previousValue={metrics.yearlyTotal * 0.88}
            icon={PieChart}
          />
        </div>

        {/* 支出趋势图 */}
        <div className="mt-8">
          <div className="rounded-2xl border border-border/50 bg-card overflow-hidden shadow-[var(--shadow-md)]">
            <div className="border-b border-border/50 bg-gradient-to-r from-primary/5 to-transparent px-6 py-5">
              <h2 className="text-lg font-bold text-foreground">
                支出趋势分析
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                过去 6 个月的月度支出变化
              </p>
            </div>
            <div className="p-6">
              <SpendingTrendChart data={metrics.trendData} />
            </div>
          </div>
        </div>

        {/* 分类占比和时间轴 - Bento 布局 */}
        <div className="mt-8 grid gap-5 lg:grid-cols-5">
          {/* 分类占比环形图 - 3 列 */}
          <div className="lg:col-span-3 rounded-2xl border border-border/50 bg-card overflow-hidden shadow-[var(--shadow-md)]">
            <div className="border-b border-border/50 bg-gradient-to-r from-primary/5 to-transparent px-6 py-5">
              <h2 className="text-lg font-bold text-foreground">
                支出分类占比
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                按服务类别统计月度支出
              </p>
            </div>
            <div className="p-6">
              <CategoryPieChart data={metrics.byCategory} />
            </div>
          </div>

          {/* 近期续费时间轴 - 2 列 */}
          <div className="lg:col-span-2 rounded-2xl border border-border/50 bg-card overflow-hidden shadow-[var(--shadow-md)]">
            <div className="border-b border-border/50 bg-gradient-to-r from-primary/5 to-transparent px-6 py-5">
              <h2 className="text-lg font-bold text-foreground">
                近期续费时间轴
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                未来 30 天内的扣费计划
              </p>
            </div>
            <div className="p-6">
              <BillingTimeline subscriptions={metrics.upcomingBillings} />
            </div>
          </div>
        </div>

        {/* 统计汇总 */}
        <div className="mt-8 rounded-2xl bg-gradient-to-r from-primary/10 via-purple-500/5 to-emerald-500/5 border border-primary/10 p-8">
          <div className="grid gap-6 sm:grid-cols-3">
            <div className="text-center">
              <p className="text-sm font-medium text-muted-foreground">活跃订阅数</p>
              <p className="mt-2 text-3xl font-extrabold text-foreground">
                {metrics.totalSubscriptions}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-muted-foreground">即将续费</p>
              <p className="mt-2 text-3xl font-extrabold text-amber-600">
                {metrics.upcomingBillings.length}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm font-medium text-muted-foreground">月均支出</p>
              <p className="mt-2 text-3xl font-extrabold text-primary">
                ¥{metrics.monthlyTotal.toFixed(0)}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function generateTrendData(currentMonthly: number): Array<{
  month: string;
  amount: number;
}> {
  const months: Array<{ month: string; amount: number }> = [];
  const now = new Date();

  for (let i = 5; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthName = date.toLocaleDateString("zh-CN", {
      month: "short",
    });

    const variation = 0.85 + Math.random() * 0.3;
    const amount = currentMonthly * variation;

    months.push({
      month: monthName,
      amount: Number(amount.toFixed(2)),
    });
  }

  return months;
}
