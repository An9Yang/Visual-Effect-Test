/**
 * 空状态引导组件
 *
 * 当没有数据时显示友好的引导界面
 */

import { Package, Plus, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  title?: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: LucideIcon;
  showIcon?: boolean;
}

export function EmptyState({
  title = "还没有订阅记录",
  description = "开始添加你的第一个订阅服务，掌控每一笔周期性支出",
  actionLabel = "添加第一个订阅",
  onAction,
  icon: Icon = Package,
  showIcon = true,
}: EmptyStateProps) {
  return (
    <div
      className="flex min-h-[480px] items-center justify-center rounded-2xl border border-border/50 bg-gradient-to-br from-card via-card to-primary/3 px-6 py-20 shadow-[var(--shadow-md)] animate-in fade-in slide-in-from-bottom-4 duration-500"
    >
      <div className="mx-auto max-w-md text-center">
        {showIcon && (
          <div className="mb-8 inline-flex items-center justify-center animate-in zoom-in-95 duration-500 delay-100">
            <div className="relative animate-[float_3s_ease-in-out_infinite]">
              <div className="absolute inset-0 rounded-2xl bg-primary/15 blur-2xl" />
              <div className="relative rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 p-6 ring-1 ring-primary/15">
                <Icon className="h-14 w-14 text-primary" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        )}

        <h3
          className="text-xl font-bold text-foreground animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200"
        >
          {title}
        </h3>

        <p
          className="mt-3 text-sm leading-relaxed text-muted-foreground animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300"
        >
          {description}
        </p>

        {onAction && (
          <div className="mt-8 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-[400ms]">
            <Button
              onClick={onAction}
              size="lg"
              className="h-11 bg-gradient-to-r from-primary to-purple-500 px-6 text-sm font-semibold text-white shadow-md shadow-primary/20 hover:shadow-lg hover:brightness-110 transition-all duration-200"
            >
              <Plus className="mr-2 h-4 w-4" />
              {actionLabel}
            </Button>
          </div>
        )}

        <div
          className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground/70 animate-in fade-in duration-700 delay-[600ms]"
        >
          <div className="h-1 w-1 rounded-full bg-muted-foreground/30" />
          <span>支持多币种、多周期管理</span>
          <div className="h-1 w-1 rounded-full bg-muted-foreground/30" />
        </div>
      </div>
    </div>
  );
}

export function EmptySearchResult({
  searchQuery,
  onClear,
}: {
  searchQuery: string;
  onClear?: () => void;
}) {
  return (
    <div
      className="flex min-h-[320px] items-center justify-center rounded-2xl border border-border/50 bg-card px-6 py-16 text-center shadow-[var(--shadow-sm)] animate-in fade-in duration-300"
    >
      <div className="max-w-md">
        <div className="mb-4 inline-flex rounded-xl bg-muted/50 p-4">
          <Package className="h-8 w-8 text-muted-foreground/60" strokeWidth={1.5} />
        </div>
        <h3 className="text-base font-semibold text-foreground">
          没有找到匹配的订阅
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          尝试搜索其他关键词，或清除筛选条件查看全部订阅
        </p>
        {onClear && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClear}
            className="mt-6 h-9 rounded-xl border-border/50 text-sm hover:bg-accent/50"
          >
            清除筛选
          </Button>
        )}
      </div>
    </div>
  );
}
