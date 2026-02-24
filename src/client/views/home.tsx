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
    <div className="min-h-screen bg-background">
      {/* 页面头部 - Notion 风格 */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-10">
          <div>
            <h1 className="text-[32px] font-semibold tracking-tight text-foreground">
              订阅管家
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              清晰掌控你的软件订阅支出，避免意外扣费
            </p>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10">
        {/* 关键指标看板 - Notion 卡片风格 */}
        <div className="grid gap-6 md:grid-cols-3">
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

        {/* 操作栏 - Notion 风格 */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 gap-2">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="搜索服务名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 pl-9 bg-card border-border text-sm focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="!h-9 w-[130px] bg-card border-border text-sm">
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
          <Button 
            variant="outline"
            onClick={() => navigate({ to: "/app/dashboard" as any })}
            className="h-9 border-border bg-card px-4 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
          >
            <BarChart3 className="mr-1.5 h-4 w-4" />
            数据分析
          </Button>
          <Button 
            onClick={() => setIsModalOpen(true)}
            className="h-9 bg-primary text-primary-foreground hover:bg-primary/90 px-4 text-sm font-medium"
          >
            <Plus className="mr-1.5 h-4 w-4" />
            新增订阅
          </Button>
        </div>

        {/* 订阅列表 */}
        <div className="mt-6">
          {/* 完全空状态 - 无任何订阅 */}
          {subscriptions.length === 0 ? (
            <EmptyState onAction={() => setIsModalOpen(true)} />
          ) : filteredSubscriptions.length === 0 ? (
            // 有订阅但筛选后为空
            <EmptySearchResult
              searchQuery={searchQuery}
              onClear={() => {
                setSearchQuery("");
                setCategoryFilter("all");
              }}
            />
          ) : isMobile ? (
            // 移动端卡片视图
            <div className="space-y-3">
              {filteredSubscriptions.map((sub) => (
                <SubscriptionCard key={sub.id} subscription={sub} />
              ))}
            </div>
          ) : (
            // 桌面端表格视图
            <SubscriptionTable subscriptions={filteredSubscriptions} />
          )}
        </div>
      </main>

      {/* 新增订阅模态框 */}
      <SubscriptionModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </div>
  );
}
