/**
 * 主仪表盘页面
 *
 * 整合财务概览指标和订阅列表
 */

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Plus, Search, TrendingUp, Package, AlertCircle, BarChart3 } from "lucide-react";
import { trpc } from "@/client/trpc";
import { MetricsCard } from "@/components/metrics-card";
import { SubscriptionTable } from "@/components/subscription-table";
import { SubscriptionCard } from "@/components/subscription-card";
import { SubscriptionModal } from "@/components/subscription-modal";
import { EmptyState, EmptySearchResult } from "@/components/empty-state";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  calculateMonthlyTotal,
  getUpcomingBillings,
} from "@/lib/subscription-utils";
import {
  subscriptionCategoryLabels,
  type SubscriptionCategory,
} from "@/types/subscription";

export function HomePage() {
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const { data: subscriptions = [], isLoading } = useQuery(
    trpc.subscription.list.queryOptions()
  );

  const monthlyTotal = useMemo(
    () => calculateMonthlyTotal(subscriptions),
    [subscriptions]
  );

  const activeSubscriptions = useMemo(
    () => subscriptions.filter((sub) => sub.status === "active"),
    [subscriptions]
  );

  const upcomingBillings = useMemo(
    () => getUpcomingBillings(subscriptions, 7),
    [subscriptions]
  );

  const filteredSubscriptions = useMemo(() => {
    return subscriptions.filter((sub) => {
      const matchesSearch = sub.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      const matchesCategory =
        categoryFilter === "all" || sub.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [subscriptions, searchQuery, categoryFilter]);

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary/20 border-t-primary"></div>
          <p className="mt-4 text-sm text-muted-foreground">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* 页面头部 */}
      <header className="relative overflow-hidden border-b border-border/50">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/3 to-transparent" />
        <div className="absolute top-0 right-0 h-full w-1/3 bg-gradient-to-l from-primary/5 to-transparent" />

        <div className="relative mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-purple-500 shadow-md shadow-primary/20">
                  <BarChart3 className="h-5 w-5 text-white" />
                </div>
                <h1 className="text-[28px] font-bold tracking-tight text-foreground">
                  订阅管家
                </h1>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                管理你的订阅服务，掌控每一笔周期支出
              </p>
            </div>
            <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
              <div>
                <span className="text-2xl font-bold text-foreground tabular-nums">{activeSubscriptions.length}</span>
                <span className="ml-1.5">个活跃订阅</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        {/* 关键指标看板 */}
        <div className="grid gap-5 md:grid-cols-3 stagger-children">
          <MetricsCard
            title="月度支出总览"
            value={`¥${monthlyTotal.toFixed(2)}`}
            subtitle="所有活跃订阅的预估月开销"
            icon={TrendingUp}
            variant="primary"
          />
          <MetricsCard
            title="订阅资产盘点"
            value={activeSubscriptions.length}
            subtitle={`共 ${subscriptions.length} 个订阅`}
            icon={Package}
            variant="default"
          />
          <MetricsCard
            title="近期续费预警"
            value={upcomingBillings.length}
            subtitle="未来 7 天内即将扣费"
            icon={AlertCircle}
            variant={upcomingBillings.length > 0 ? "warning" : "default"}
          />
        </div>

        {/* 操作栏 */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 gap-2">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
              <Input
                placeholder="搜索服务名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-10 pl-10 rounded-xl bg-white/80 backdrop-blur-sm border-border/50 text-sm shadow-[var(--shadow-sm)] focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary/40"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="!h-10 w-[140px] rounded-xl bg-white/80 backdrop-blur-sm border-border/50 text-sm shadow-[var(--shadow-sm)]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">全部分类</SelectItem>
                {Object.entries(subscriptionCategoryLabels).map(
                  ([key, label]) => (
                    <SelectItem key={key} value={key}>
                      {label}
                    </SelectItem>
                  )
                )}
              </SelectContent>
            </Select>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => navigate({ to: "/app/dashboard" as any })}
              className="h-10 rounded-xl border-border/50 bg-card shadow-[var(--shadow-sm)] text-sm font-medium hover:bg-accent hover:text-accent-foreground"
            >
              <BarChart3 className="mr-1.5 h-4 w-4" />
              数据分析
            </Button>
            <Button
              onClick={() => setIsModalOpen(true)}
              className="h-10 rounded-xl bg-gradient-to-r from-primary to-purple-500 text-white shadow-md shadow-primary/20 hover:shadow-lg hover:brightness-110 transition-all px-5 text-sm font-semibold"
            >
              <Plus className="mr-1.5 h-4 w-4" />
              新增订阅
            </Button>
          </div>
        </div>

        {/* 订阅列表 */}
        <div className="mt-6">
          {subscriptions.length === 0 ? (
            <EmptyState onAction={() => setIsModalOpen(true)} />
          ) : filteredSubscriptions.length === 0 ? (
            <EmptySearchResult
              searchQuery={searchQuery}
              onClear={() => {
                setSearchQuery("");
                setCategoryFilter("all");
              }}
            />
          ) : isMobile ? (
            <div className="space-y-3">
              {filteredSubscriptions.map((sub) => (
                <SubscriptionCard key={sub.id} subscription={sub} />
              ))}
            </div>
          ) : (
            <SubscriptionTable subscriptions={filteredSubscriptions} />
          )}
        </div>
      </main>

      <SubscriptionModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
