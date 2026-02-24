import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import {
  Plus,
  Search,
  TrendingUp,
  Package,
  AlertCircle,
  BarChart3,
  Wallet,
} from "lucide-react";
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
          <div
            className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-t-primary"
            style={{ borderColor: "rgba(91,79,207,0.15)", borderTopColor: "#5B4FCF" }}
          />
          <p className="mt-4 text-sm text-muted-foreground">加载中...</p>
        </div>
      </div>
    );
  }

  const now = new Date();
  const monthLabel = now.toLocaleDateString("zh-CN", {
    year: "numeric",
    month: "long",
  });

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 py-7 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between">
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
                  我的订阅
                </h1>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {monthLabel} · 掌控每一笔周期性支出
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-10">
        {/* Metrics */}
        <div className="grid gap-4 md:grid-cols-3">
          <MetricsCard
            title="月度支出估算"
            value={`¥${monthlyTotal.toFixed(2)}`}
            subtitle="所有活跃订阅折算月均支出"
            icon={TrendingUp}
            variant="primary"
          />
          <MetricsCard
            title="活跃订阅"
            value={activeSubscriptions.length}
            subtitle={`共 ${subscriptions.length} 个订阅（含已取消）`}
            icon={Package}
            variant="default"
          />
          <MetricsCard
            title="7 天内续费"
            value={upcomingBillings.length}
            subtitle={
              upcomingBillings.length > 0
                ? "请确保账户余额充足"
                : "近期暂无续费计划"
            }
            icon={AlertCircle}
            variant={upcomingBillings.length > 0 ? "warning" : "default"}
          />
        </div>

        {/* Toolbar */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 gap-2.5">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="搜索服务名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 border-border bg-card pl-9 text-sm focus-visible:ring-1 focus-visible:ring-ring"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="!h-9 w-[130px] border-border bg-card text-sm">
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
          <div className="flex items-center gap-2.5">
            <Button
              variant="outline"
              onClick={() => navigate({ to: "/app/dashboard" as any })}
              className="h-9 border-border bg-card px-4 text-sm font-medium hover:bg-accent hover:text-accent-foreground"
            >
              <BarChart3 className="mr-1.5 h-4 w-4" />
              支出分析
            </Button>
            <Button
              onClick={() => setIsModalOpen(true)}
              className="h-9 px-4 text-sm font-medium text-white"
              style={{
                background: "linear-gradient(135deg, #5B4FCF 0%, #7C3AED 100%)",
                boxShadow: "0 2px 8px rgba(91, 79, 207, 0.3)",
              }}
            >
              <Plus className="mr-1.5 h-4 w-4" />
              新增订阅
            </Button>
          </div>
        </div>

        {/* Subscription List */}
        <div className="mt-5">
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
