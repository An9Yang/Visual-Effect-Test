/**
 * 主仪表盘页面 - Notion 风格
 * 
 * 整合财务概览指标和订阅列表
 * 
 * 布局结构：
 * 1. 顶部：关键指标看板（月度支出、订阅数量、近期续费）
 * 2. 中部：操作栏（搜索、筛选、新增按钮）
 * 3. 主体：订阅列表（桌面表格/移动卡片）
 * 
 * 特性：
 * - 响应式布局适配
 * - 实时数据获取和更新
 * - 搜索和筛选功能
 * - Notion 风格的简洁、专业美学
 */

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Plus, Search, TrendingUp, Package, AlertCircle, BarChart3, Sparkles } from "lucide-react";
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

  // 计算指标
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

  // 筛选订阅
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
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* 页面头部 - Premium Dashboard Style */}
      <header className="relative border-b border-white/5 bg-background overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10 z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 backdrop-blur-md px-3 py-1 text-xs font-medium text-primary shadow-[0_0_15px_rgba(79,70,229,0.15)] animate-in fade-in slide-in-from-left-4">
                <Sparkles className="h-3 w-3" />
                <span>智能资产看板</span>
              </div>
              <h1 className="text-4xl font-bold tracking-tight text-foreground drop-shadow-sm animate-in fade-in slide-in-from-left-4 delay-100">
                数字投资控制台
              </h1>
              <p className="mt-3 text-base text-muted-foreground/80 max-w-xl animate-in fade-in slide-in-from-left-4 delay-150">
                全局掌控您的软件资产。自动追踪网络订阅，智能拦截计划外支出。
              </p>
            </div>
            <div className="flex items-center gap-3 animate-in fade-in slide-in-from-right-4 delay-200">
              <Button
                variant="outline"
                onClick={() => navigate({ to: "/app/dashboard" as any })}
                className="h-10 rounded-full border-white/10 bg-white/5 backdrop-blur-sm px-6 text-sm font-medium hover:bg-white/10 transition-colors"
              >
                <BarChart3 className="mr-2 h-4 w-4 text-muted-foreground" />
                深度分析报告
              </Button>
              <Button
                onClick={() => setIsModalOpen(true)}
                className="group relative h-10 overflow-hidden rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:scale-105 transition-all"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative flex items-center gap-2">
                  <Plus className="h-4 w-4" />
                  接入新资产
                </span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="relative mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-10 z-10">
        {/* 关键指标看板 */}
        <div className="grid gap-6 md:grid-cols-3 animate-in fade-in slide-in-from-bottom-6 delay-300">
          <MetricsCard
            title="本月预估流出"
            value={`¥${monthlyTotal.toFixed(2)}`}
            subtitle="包含所有处于活跃周期的服务"
            icon={TrendingUp}
            variant="primary"
          />
          <MetricsCard
            title="运行中资产"
            value={activeSubscriptions.length}
            subtitle={`库内共收录 ${subscriptions.length} 项数字服务`}
            icon={Package}
            variant="default"
          />
          <MetricsCard
            title="高危扣费预警"
            value={upcomingBillings.length}
            subtitle="检测到未来 7天内发生的静默扣款"
            icon={AlertCircle}
            variant={upcomingBillings.length > 0 ? "warning" : "default"}
          />
        </div>

        {/* 筛选与操作聚合栏 */}
        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between p-2 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-sm animate-in fade-in slide-in-from-bottom-6 delay-400">
          <div className="flex flex-1 flex-col sm:flex-row gap-3 w-full">
            <div className="relative flex-1 group">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
              <Input
                placeholder="检索资产名称或平台..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-11 w-full rounded-xl pl-10 bg-black/20 border-white/5 text-sm focus-visible:ring-1 focus-visible:ring-primary focus-visible:border-primary/50 transition-all placeholder:text-muted-foreground/50"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="h-11 w-full sm:w-[160px] rounded-xl bg-black/20 border-white/5 text-sm focus:ring-1 focus:ring-primary">
                <SelectValue placeholder="全部分类" />
              </SelectTrigger>
              <SelectContent className="bg-background/95 backdrop-blur-xl border-white/10 rounded-xl shadow-xl">
                <SelectItem value="all" className="focus:bg-white/10 rounded-lg cursor-pointer">全部分类</SelectItem>
                {Object.entries(subscriptionCategoryLabels).map(
                  ([key, label]) => (
                    <SelectItem key={key} value={key} className="focus:bg-white/10 rounded-lg cursor-pointer">
                      {label}
                    </SelectItem>
                  )
                )}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* 订阅列表 */}
        <div className="mt-8 relative z-10">
          {subscriptions.length === 0 ? (
            <EmptyState onAction={() => setIsModalOpen(true)} />
          ) : filteredSubscriptions.length === 0 ? (
            <div className="animate-in fade-in slide-in-from-bottom-8 duration-500">
              <EmptySearchResult
                searchQuery={searchQuery}
                onClear={() => {
                  setSearchQuery("");
                  setCategoryFilter("all");
                }}
              />
            </div>
          ) : isMobile ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSubscriptions.map((sub, index) => (
                <div
                  key={sub.id}
                  className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both"
                  style={{ animationDelay: `${(index + 5) * 100}ms` }}
                >
                  <SubscriptionCard subscription={sub} />
                </div>
              ))}
            </div>
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-8 delay-500 fill-mode-both">
              <SubscriptionTable subscriptions={filteredSubscriptions} />
            </div>
          )}
        </div>
      </main>

      {/* 新增订阅模态框 */}
      <SubscriptionModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
