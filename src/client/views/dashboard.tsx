/**
 * 数据仪表盘页面 - Notion 风格
 * 
 * 提供深度的订阅数据分析和可视化
 * 
 * 页面结构：
 * 1. 页面头部 - 标题和返回按钮
 * 2. 关键指标对比 - 月度、季度、年度对比
 * 3. 趋势分析 - 支出趋势折线图
 * 4. 分类分析 - 按分类的支出占比饼图
 * 5. 时间轴 - 近期续费时间轴
 * 
 * 设计特点：
 * - Notion 风格的数据可视化
 * - 清晰的层次结构
 * - 交互式图表
 * - 响应式布局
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

  // 计算各类指标
  const metrics = useMemo(() => {
    const activeSubscriptions = subscriptions.filter(
      (sub) => sub.status === "active"
    );

    const monthlyTotal = calculateMonthlyTotal(activeSubscriptions);
    const quarterlyTotal = monthlyTotal * 3;
    const yearlyTotal = monthlyTotal * 12;

    // 按分类统计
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

    // 近期续费（未来30天）
    const upcomingBillings = getUpcomingBillings(activeSubscriptions, 30);

    // 月度趋势数据（模拟过去6个月的数据）
    // 注意：MVP版本使用模拟数据，生产环境需要从历史记录获取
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
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 py-6 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => navigate({ to: "/app" as any })}
                className="h-8 px-2 hover:bg-accent"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">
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
        <div className="grid gap-6 md:grid-cols-3">
          <MetricComparisonCard
            title="月度支出"
            value={metrics.monthlyTotal}
            previousValue={metrics.monthlyTotal * 0.95} // 模拟上月数据
            icon={TrendingUp}
          />
          <MetricComparisonCard
            title="季度预估"
            value={metrics.quarterlyTotal}
            previousValue={metrics.quarterlyTotal * 0.92} // 模拟上季度数据
            icon={Calendar}
          />
          <MetricComparisonCard
            title="年度预估"
            value={metrics.yearlyTotal}
            previousValue={metrics.yearlyTotal * 0.88} // 模拟去年数据
            icon={PieChart}
          />
        </div>

        {/* 支出趋势图 */}
        <div className="mt-10">
          <div className="rounded-xl border border-border bg-card p-6 shadow-[0px_3px_9px_rgba(0,0,0,0.03)]">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">
                支出趋势分析
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                过去 6 个月的月度支出变化
              </p>
            </div>
            <SpendingTrendChart data={metrics.trendData} />
          </div>
        </div>

        {/* 分类占比和时间轴 */}
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {/* 分类占比饼图 */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-[0px_3px_9px_rgba(0,0,0,0.03)]">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">
                支出分类占比
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                按服务类别统计月度支出
              </p>
            </div>
            <CategoryPieChart data={metrics.byCategory} />
          </div>

          {/* 近期续费时间轴 */}
          <div className="rounded-xl border border-border bg-card p-6 shadow-[0px_3px_9px_rgba(0,0,0,0.03)]">
            <div className="mb-6">
              <h2 className="text-lg font-semibold text-foreground">
                近期续费时间轴
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                未来 30 天内的扣费计划
              </p>
            </div>
            <BillingTimeline subscriptions={metrics.upcomingBillings} />
          </div>
        </div>

        {/* 统计汇总 */}
        <div className="mt-10 rounded-xl border border-border bg-accent/30 p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">活跃订阅数</p>
              <p className="mt-2 text-3xl font-semibold text-foreground">
                {metrics.totalSubscriptions}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">即将续费</p>
              <p className="mt-2 text-3xl font-semibold text-warning-foreground">
                {metrics.upcomingBillings.length}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">月均支出</p>
              <p className="mt-2 text-3xl font-semibold text-primary">
                ¥{metrics.monthlyTotal.toFixed(0)}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

/**
 * 生成趋势数据（模拟过去6个月）
 * 注意：MVP版本使用模拟数据，生产环境需要从历史记录获取
 */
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

    // 模拟数据：在当前值附近波动 ±15%
    const variation = 0.85 + Math.random() * 0.3;
    const amount = currentMonthly * variation;

    months.push({
      month: monthName,
      amount: Number(amount.toFixed(2)),
    });
  }

  return months;
}
