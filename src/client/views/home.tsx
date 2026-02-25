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
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-muted-foreground/20 border-t-foreground"></div>
          <p className="mt-4 text-sm text-muted-foreground">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-8 sm:px-8">
          <h1 className="text-3xl font-extrabold tracking-tight text-foreground">
            订阅管家
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground">
            你的订阅，一目了然
          </p>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-6xl px-6 py-10 sm:px-8">
        {/* Metrics */}
        <div className="grid gap-5 md:grid-cols-3">
          <MetricsCard
            title="月度支出"
            value={`¥${monthlyTotal.toFixed(2)}`}
            subtitle="活跃订阅的预估月开销"
            icon={TrendingUp}
            variant="primary"
          />
          <MetricsCard
            title="订阅数量"
            value={activeSubscriptions.length}
            subtitle={`共 ${subscriptions.length} 个订阅`}
            icon={Package}
            variant="default"
          />
          <MetricsCard
            title="近期续费"
            value={upcomingBillings.length}
            subtitle="未来 7 天内即将扣费"
            icon={AlertCircle}
            variant={upcomingBillings.length > 0 ? "warning" : "default"}
          />
        </div>

        {/* Toolbar */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-1 gap-2">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="搜索服务名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 pl-9 bg-card border-border text-sm"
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
          <div className="flex gap-2">
            <Button
              variant="ghost"
              onClick={() => navigate({ to: "/app/dashboard" as any })}
              className="h-9 px-4 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <BarChart3 className="mr-1.5 h-4 w-4" />
              数据分析
            </Button>
            <Button
              onClick={() => setIsModalOpen(true)}
              className="h-9 bg-foreground text-background hover:bg-foreground/90 px-4 text-sm font-semibold"
            >
              <Plus className="mr-1.5 h-4 w-4" />
              新增订阅
            </Button>
          </div>
        </div>

        {/* Subscription List */}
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
