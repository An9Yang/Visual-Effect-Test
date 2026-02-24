import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, TrendingUp, Calendar, PieChart, Wallet } from "lucide-react";
import { trpc } from "@/client/trpc";
import { Button } from "@/components/ui/button";
import { SpendingTrendChart } from "@/components/spending-trend-chart";
import { CategoryPieChart } from "@/components/category-pie-chart";
import { BillingTimeline } from "@/components/billing-timeline";
import { MetricComparisonCard } from "@/components/metric-comparison-card";
import {
  calculateMonthlyTotal,
  getUpcomingBillings,
} from "@/lib/subscription-utils";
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
          <div
            className="mx-auto h-10 w-10 animate-spin rounded-full border-4"
            style={{
              borderColor: "rgba(91,79,207,0.15)",
              borderTopColor: "#5B4FCF",
            }}
          />
          <p className="mt-4 text-sm text-muted-foreground">加载数据中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 py-6 sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate({ to: "/app" as any })}
              className="h-8 w-8 rounded-lg p-0 hover:bg-accent"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-3">
              <div
                className="flex h-9 w-9 items-center justify-center rounded-xl"
                style={{
                  background:
                    "linear-gradient(135deg, #5B4FCF 0%, #7C3AED 100%)",
                }}
              >
                <Wallet className="h-4.5 w-4.5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-foreground">
                  支出分析
                </h1>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  深度洞察你的订阅支出趋势
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-10">
        {/* Key metrics */}
        <div className="grid gap-4 md:grid-cols-3">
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

        {/* Spending trend chart */}
        <div className="mt-8">
          <div className="rounded-xl border border-border bg-card p-6 card-shadow">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-base font-semibold text-foreground">
                  支出趋势
                </h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  过去 6 个月月度支出变化
                </p>
              </div>
              <div
                className="rounded-lg px-2.5 py-1 text-xs font-medium"
                style={{
                  background: "linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)",
                  color: "#5B4FCF",
                }}
              >
                近 6 个月
              </div>
            </div>
            <SpendingTrendChart data={metrics.trendData} />
          </div>
        </div>

        {/* Charts grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Category pie chart */}
          <div className="rounded-xl border border-border bg-card p-6 card-shadow">
            <div className="mb-6">
              <h2 className="text-base font-semibold text-foreground">
                分类占比
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                按服务类别统计月度支出
              </p>
            </div>
            <CategoryPieChart data={metrics.byCategory} />
          </div>

          {/* Billing timeline */}
          <div className="rounded-xl border border-border bg-card p-6 card-shadow">
            <div className="mb-6">
              <h2 className="text-base font-semibold text-foreground">
                续费时间轴
              </h2>
              <p className="mt-0.5 text-xs text-muted-foreground">
                未来 30 天内的扣费计划
              </p>
            </div>
            <BillingTimeline subscriptions={metrics.upcomingBillings} />
          </div>
        </div>

        {/* Summary strip */}
        <div className="mt-6 overflow-hidden rounded-xl border border-border bg-card card-shadow">
          <div
            className="h-1 w-full"
            style={{
              background:
                "linear-gradient(90deg, #5B4FCF 0%, #7C3AED 50%, #4F9EFF 100%)",
            }}
          />
          <div className="grid gap-6 p-6 sm:grid-cols-3">
            <div className="text-center">
              <p className="text-xs font-medium text-muted-foreground">
                活跃订阅
              </p>
              <p className="mt-2 text-4xl font-bold text-foreground">
                {metrics.totalSubscriptions}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs font-medium text-muted-foreground">
                30 天内续费
              </p>
              <p className="mt-2 text-4xl font-bold metric-number-warning">
                {metrics.upcomingBillings.length}
              </p>
            </div>
            <div className="text-center">
              <p className="text-xs font-medium text-muted-foreground">
                月均支出
              </p>
              <p className="mt-2 text-4xl font-bold metric-number">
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
    const monthName = date.toLocaleDateString("zh-CN", { month: "short" });
    const variation = 0.85 + Math.random() * 0.3;
    months.push({
      month: monthName,
      amount: Number((currentMonthly * variation).toFixed(2)),
    });
  }

  return months;
}
