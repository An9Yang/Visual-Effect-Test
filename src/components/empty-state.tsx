import { Package, Plus, Search } from "lucide-react";
import { type LucideIcon } from "lucide-react";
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
  description = "添加你的第一个订阅服务，开始掌控每一笔周期性支出",
  actionLabel = "添加第一个订阅",
  onAction,
  icon: Icon = Package,
  showIcon = true,
}: EmptyStateProps) {
  return (
    <div className="flex min-h-[440px] items-center justify-center rounded-xl border border-border bg-card px-6 py-16 card-shadow animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mx-auto max-w-sm text-center">
        {showIcon && (
          <div className="mb-8 inline-flex items-center justify-center animate-in zoom-in-95 duration-500 delay-100">
            <div
              className="flex h-20 w-20 items-center justify-center rounded-2xl"
              style={{
                background:
                  "linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)",
              }}
            >
              <Icon className="h-10 w-10" style={{ color: "#5B4FCF" }} strokeWidth={1.5} />
            </div>
          </div>
        )}

        <h3 className="text-xl font-bold text-foreground animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200">
          {title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300">
          {description}
        </p>

        {onAction && (
          <div className="mt-8 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-[400ms]">
            <Button
              onClick={onAction}
              size="lg"
              className="h-11 px-6 text-sm font-medium text-white transition-all"
              style={{
                background:
                  "linear-gradient(135deg, #5B4FCF 0%, #7C3AED 100%)",
                boxShadow: "0 4px 16px rgba(91, 79, 207, 0.3)",
              }}
            >
              <Plus className="mr-2 h-4 w-4" />
              {actionLabel}
            </Button>
          </div>
        )}

        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-muted-foreground/50 animate-in fade-in duration-700 delay-[600ms]">
          <div className="h-1 w-1 rounded-full bg-muted-foreground/30" />
          <span>支持多币种 · 多付费周期管理</span>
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
    <div className="flex min-h-[320px] items-center justify-center rounded-xl border border-border bg-card px-6 py-12 text-center animate-in fade-in duration-300 card-shadow">
      <div className="max-w-sm">
        <div
          className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl"
          style={{
            background: "linear-gradient(135deg, #F8F7FF 0%, #EEF2FF 100%)",
          }}
        >
          <Search
            className="h-8 w-8"
            style={{ color: "#9E99C0" }}
            strokeWidth={1.5}
          />
        </div>
        <h3 className="text-base font-semibold text-foreground">
          未找到匹配的订阅
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          尝试搜索其他关键词，或清除筛选条件查看全部订阅
        </p>
        {onClear && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClear}
            className="mt-6 h-9 border-border text-sm hover:bg-accent/50"
          >
            清除筛选
          </Button>
        )}
      </div>
    </div>
  );
}
