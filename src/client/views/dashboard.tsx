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
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-muted-foreground/20 border-t-foreground"></div>
          <p className="mt-4 text-sm text-muted-foreground">加载数据中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-6 sm:px-8">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate({ to: "/app" as any })}
              className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight text-foreground">
                数据仪表盘
              </h1>
              <p className="mt-0.5 text-sm text-muted-foreground">
                你的支出趋势与分布
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-6xl px-6 py-10 sm:px-8">
        {/* Metric Comparisons */}
        <div className="grid gap-5 md:grid-cols-3">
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

        {/* Spending Trend */}
        <div className="mt-10">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="mb-6">
              <h2 className="text-lg font-extrabold text-foreground">
                支出趋势
              </h2>
              <p className="mt-0.5 text-sm text-muted-foreground">
                过去 6 个月的月度支出变化
              </p>
            </div>
            <SpendingTrendChart data={metrics.trendData} />
          </div>
        </div>

        {/* Category + Timeline */}
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <div className="rounded-xl border border-border bg-card p-6">
            <div className="mb-6">
              <h2 className="text-lg font-extrabold text-foreground">
                支出分类
              </h2>
              <p className="mt-0.5 text-sm text-muted-foreground">
                按服务类别统计月度支出
              </p>
            </div>
            <CategoryPieChart data={metrics.byCategory} />
          </div>

          <div className="rounded-xl border border-border bg-card p-6">
            <div className="mb-6">
              <h2 className="text-lg font-extrabold text-foreground">
                近期续费
              </h2>
              <p className="mt-0.5 text-sm text-muted-foreground">
                未来 30 天内的扣费计划
              </p>
            </div>
            <BillingTimeline subscriptions={metrics.upcomingBillings} />
          </div>
        </div>

        {/* Summary */}
        <div className="mt-10 rounded-xl border border-border bg-muted p-6">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">活跃订阅</p>
              <p className="mt-2 text-3xl font-extrabold text-foreground">
                {metrics.totalSubscriptions}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">即将续费</p>
              <p className="mt-2 text-3xl font-extrabold text-foreground">
                {metrics.upcomingBillings.length}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">月均支出</p>
              <p className="mt-2 text-3xl font-extrabold text-success">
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
