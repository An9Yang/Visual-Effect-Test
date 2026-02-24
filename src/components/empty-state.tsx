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
      className="flex min-h-[480px] items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md px-6 py-20 shadow-[0_8px_30px_rgb(0,0,0,0.12)] animate-in fade-in slide-in-from-bottom-4 duration-500 relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="mx-auto max-w-md text-center relative z-10">
        {/* 图标 */}
        {showIcon && (
          <div className="mb-6 inline-flex items-center justify-center animate-in zoom-in-95 duration-500 delay-100">
            <div className="relative">
              {/* 背景光晕 */}
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl" />
              {/* 图标容器 */}
              <div className="relative rounded-2xl bg-white/10 p-5 ring-1 ring-white/20 shadow-[0_0_20px_rgba(79,70,229,0.2)]">
                <Icon className="h-12 w-12 text-primary drop-shadow-sm" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        )}

        {/* 标题 */}
        <h3
          className="text-2xl font-bold tracking-tight text-foreground animate-in fade-in slide-in-from-bottom-2 duration-500 delay-200"
        >
          {title}
        </h3>

        {/* 描述 */}
        <p
          className="mt-4 text-sm leading-relaxed text-muted-foreground/80 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-300"
        >
          {description}
        </p>

        {/* CTA 按钮 */}
        {onAction && (
          <div className="mt-10 animate-in fade-in slide-in-from-bottom-2 duration-500 delay-[400ms]">
            <Button
              onClick={onAction}
              size="lg"
              className="group relative overflow-hidden h-12 rounded-full bg-primary px-8 text-sm font-semibold text-primary-foreground shadow-lg hover:scale-105 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative flex items-center gap-2">
                <Plus className="h-4 w-4" />
                {actionLabel}
              </span>
            </Button>
          </div>
        )}

        {/* 装饰元素：小提示 */}
        <div
          className="mt-10 flex items-center justify-center gap-2 text-xs font-medium text-muted-foreground/60 animate-in fade-in duration-700 delay-[600ms]"
        >
          <div className="h-1 w-1 rounded-full bg-primary/50" />
          <span>AI 洞察 · 智能拦截 · 数据本地化</span>
          <div className="h-1 w-1 rounded-full bg-primary/50" />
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
      className="flex min-h-[320px] items-center justify-center rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md px-6 py-16 text-center animate-in fade-in duration-300 relative overflow-hidden"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-white/5 rounded-full blur-[60px] pointer-events-none" />
      <div className="max-w-md relative z-10">
        <div className="mb-6 inline-flex rounded-2xl bg-white/5 border border-white/10 p-4 shadow-sm">
          <Package className="h-8 w-8 text-muted-foreground/60" strokeWidth={1.5} />
        </div>
        <h3 className="text-lg font-bold tracking-tight text-foreground">
          未命中检索结果
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground/80">
          没有找到与 <span className="font-medium text-foreground bg-white/10 px-1.5 py-0.5 rounded-md">"{searchQuery}"</span> 匹配的资产条目。<br />请尝试其他描述或重置过滤条件。
        </p>
        {onClear && (
          <Button
            variant="outline"
            size="sm"
            onClick={onClear}
            className="mt-8 h-10 rounded-full border-white/10 bg-white/5 backdrop-blur-sm px-6 hover:bg-white/10 transition-colors"
          >
            重置过滤条件
          </Button>
        )}
      </div>
    </div>
  );
}
