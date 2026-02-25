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
  title = "还没有添加订阅",
  description = "添加你的第一个订阅服务，开始从容管理每一笔支出",
  actionLabel = "添加第一个订阅",
  onAction,
  icon: Icon = Package,
  showIcon = true,
}: EmptyStateProps) {
  return (
    <div className="flex min-h-[400px] items-center justify-center rounded-2xl border border-border bg-card px-6 py-20 animate-in fade-in duration-200">
      <div className="mx-auto max-w-sm text-center">
        {showIcon && (
          <div className="mb-6 inline-flex rounded-xl bg-accent/20 p-5">
            <Icon className="h-10 w-10 text-accent-foreground/60" strokeWidth={1.5} />
          </div>
        )}

        <h3 className="text-lg font-semibold text-foreground">{title}</h3>

        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>

        {onAction && (
          <div className="mt-8">
            <Button
              onClick={onAction}
              className="h-10 bg-foreground px-6 text-sm font-medium text-background hover:bg-foreground/90"
            >
              <Plus className="mr-2 h-4 w-4" />
              {actionLabel}
            </Button>
          </div>
        )}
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
    <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-border bg-card px-6 py-16 text-center animate-in fade-in duration-200">
      <div className="max-w-sm">
        <div className="mb-4 inline-flex rounded-xl bg-accent/20 p-4">
          <Package className="h-8 w-8 text-accent-foreground/60" strokeWidth={1.5} />
        </div>
        <h3 className="text-base font-medium text-foreground">
          没有找到匹配的订阅
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          尝试搜索其他关键词，或清除筛选条件查看全部订阅
        </p>
        {onClear && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="mt-6 h-9 text-sm text-muted-foreground hover:text-foreground"
          >
            清除筛选
          </Button>
        )}
      </div>
    </div>
  );
}
