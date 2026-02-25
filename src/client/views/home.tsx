import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { Plus, Search } from "lucide-react";
import { trpc } from "@/client/trpc";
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
} from "@/types/subscription";

const serif = { fontFamily: '"Noto Serif SC", Georgia, serif' };

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "早上好";
  if (hour < 18) return "下午好";
  return "晚上好";
}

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
      <header className="bg-background">
        <div className="mx-auto max-w-6xl px-6 pt-10 pb-2 sm:px-8">
          <p className="text-sm text-muted-foreground">{getGreeting()}</p>
          <h1
            className="mt-1 text-2xl font-semibold tracking-tight text-foreground"
            style={serif}
          >
            我的订阅
          </h1>
        </div>
      </header>

      {/* Main */}
      <main className="mx-auto max-w-6xl px-6 py-8 sm:px-8">
        {/* Hero Metric */}
        <div className="rounded-2xl border border-border bg-card p-8">
          <p className="text-sm font-medium text-muted-foreground tracking-wide">
            本月预估支出
          </p>
          <p
            className="mt-4 text-5xl font-bold tabular-nums tracking-tight text-foreground"
            style={serif}
          >
            ¥{monthlyTotal.toFixed(2)}
          </p>
          <div className="mt-6 flex items-center gap-6 text-sm text-muted-foreground">
            <span>{activeSubscriptions.length} 个活跃订阅</span>
            <span className="h-3.5 w-px bg-border" />
            <span>
              {upcomingBillings.length > 0
                ? `${upcomingBillings.length} 个即将续费`
                : "近期无续费"}
            </span>
          </div>
        </div>

        {/* Section Header + Toolbar */}
        <div className="mt-12 mb-8">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-foreground">
              订阅列表
            </h2>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate({ to: "/app/dashboard" as any })}
                className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4 decoration-border hover:decoration-foreground/30"
              >
                查看数据分析
              </button>
              <Button
                onClick={() => setIsModalOpen(true)}
                className="h-9 bg-foreground text-background hover:bg-foreground/90 px-5 text-sm font-medium rounded-lg"
              >
                <Plus className="mr-1.5 h-4 w-4" />
                新增
              </Button>
            </div>
          </div>

          {/* Filters */}
          <div className="mt-4 flex gap-2">
            <div className="relative flex-1 sm:max-w-xs">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground/60" />
              <Input
                placeholder="搜索服务名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 pl-9 bg-card border-border/70 text-sm"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="!h-9 w-[130px] bg-card border-border/70 text-sm">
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
        </div>

        {/* Subscription List */}
        <div>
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
