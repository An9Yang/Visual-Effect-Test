/**
 * 空状态引导组件 - Notion 风格
 * 
 * 当没有数据时显示友好的引导界面
 * 
 * 特性：
 * - 清晰的视觉层次
 * - 友好的文案引导
 * - 醒目的 CTA 按钮
 * - Notion 风格的简洁设计
 * - 可选的插图或图标
 * 
 * 设计原则：
 * 1. 使用柔和的颜色（浅灰背景）
 * 2. 中心对齐，留白充足
 * 3. 图标使用 Notion 蓝色提亮
 * 4. 按钮醒目但不突兀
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
      className="flex min-h-[480px] items-center justify-center rounded-lg border border-border bg-card/50 px-6 py-20 shadow-[0px_3px_9px_rgba(0,0,0,0.03)] animate-in fade-in slide-in-from-bottom-4 duration-500"
    >
      <div className="mx-auto max-w-md text-center">
        {/* 图标 */}
        {showIcon && (
          <div className="mb-6 inline-flex items-center justify-center animate-in zoom-in-95 duration-500 delay-100">
            <div className="relative">
              {/* 背景光晕 */}
              <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl" />
              {/* 图标容器 */}
              <div className="relative rounded-2xl bg-primary/5 p-5 ring-1 ring-primary/10">
                <Icon className="h-12 w-12 text-primary" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        )}

        {/* 标题 */}
        <h3
          className="text-xl font-semibold text-foreground animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200"
        >
          {title}
        </h3>

        {/* 描述 */}
        <p
          className="mt-3 text-sm leading-relaxed text-muted-foreground animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300"
        >
          {description}
        </p>

        {/* CTA 按钮 */}
        {onAction && (
          <div className="mt-8 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-[400ms]">
            <Button
              onClick={onAction}
              size="lg"
              className="h-11 bg-primary px-6 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 hover:shadow-md transition-all duration-200"
            >
              <Plus className="mr-2 h-4 w-4" />
              {actionLabel}
            </Button>
          </div>
        )}

        {/* 装饰元素：小提示 */}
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

/**
 * 针对特定场景的空状态变体
 */

// 搜索无结果
export function EmptySearchResult({
  searchQuery,
  onClear,
}: {
  searchQuery: string;
  onClear?: () => void;
}) {
  return (
    <div
      className="flex min-h-[320px] items-center justify-center rounded-lg border border-border bg-card px-6 py-16 text-center animate-in fade-in duration-300"
    >
      <div className="max-w-md">
        <div className="mb-4 inline-flex rounded-xl bg-neutral/30 p-4">
          <Package className="h-8 w-8 text-muted-foreground/60" strokeWidth={1.5} />
        </div>
        <h3 className="text-base font-medium text-foreground">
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
            className="mt-6 h-9 border-border text-sm hover:bg-accent/50"
          >
            清除筛选
          </Button>
        )}
      </div>
    </div>
  );
}
