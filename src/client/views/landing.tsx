/**
 * Landing Page
 *
 * 订阅管家的营销落地页，基于真实产品功能的价值传达
 */

import { Link } from "@tanstack/react-router";
import {
  PlusCircle,
  Layers,
  TrendingUp,
  BarChart3,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Eye,
  Search,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation - Glass floating nav */}
      <nav className="sticky top-0 z-50 border-b border-border/30 glass">
        <div className="mx-auto max-w-7xl px-6 py-3 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-purple-500 shadow-md shadow-primary/20">
                <BarChart3 className="h-5 w-5 text-white" />
              </div>
              <span className="text-lg font-bold text-foreground tracking-tight">
                订阅管家
              </span>
            </div>
            <Link to={"/app" as any}>
              <Button className="h-9 bg-gradient-to-r from-primary to-purple-500 px-5 text-sm font-semibold text-white shadow-md shadow-primary/20 hover:shadow-lg hover:brightness-110 transition-all duration-200">
                打开应用
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Gradient mesh background */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-emerald-500/3" />
        <div className="absolute top-20 left-1/4 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-10 right-1/4 h-64 w-64 rounded-full bg-purple-400/8 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:px-8 sm:py-32 lg:px-10">
          <div className="mx-auto max-w-3xl text-center">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary animate-in fade-in slide-in-from-bottom-2 duration-500">
              <Sparkles className="h-4 w-4" />
              简洁高效的订阅管理工具
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-6xl lg:text-7xl animate-in fade-in slide-in-from-bottom-3 duration-700 delay-100">
              清晰掌控每一笔
              <br />
              <span className="gradient-text">订阅支出</span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl animate-in fade-in slide-in-from-bottom-3 duration-700 delay-200">
              轻松记录所有订阅服务，支持多币种、多周期管理。
              <br className="hidden sm:block" />
              财务仪表盘一目了然，再也不会遗忘任何一笔周期扣费。
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row animate-in fade-in slide-in-from-bottom-3 duration-700 delay-300">
              <Link to={"/app" as any}>
                <Button
                  size="lg"
                  className="h-13 bg-gradient-to-r from-primary to-purple-500 px-8 text-base font-semibold text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:brightness-110 transition-all duration-300"
                >
                  立即开始记录
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to={"/app" as any}>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-13 border-border/50 px-8 text-base font-medium hover:bg-accent/50"
                >
                  <Eye className="mr-2 h-5 w-5" />
                  查看仪表盘
                </Button>
              </Link>
            </div>

            {/* Social Proof */}
            <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground animate-in fade-in duration-1000 delay-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                <span>完全免费</span>
              </div>
              <div className="h-1 w-1 rounded-full bg-border" />
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                <span>无需注册</span>
              </div>
              <div className="h-1 w-1 rounded-full bg-border" />
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                <span>数据本地存储</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Bento Grid */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              为什么选择订阅管家？
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              三大核心能力，让订阅管理变得简单透明
            </p>
          </div>

          <div className="mt-16 grid gap-4 md:grid-cols-5">
            {/* Feature 1: Quick Entry -- large card, spans 3 cols */}
            <div className="md:col-span-3 group relative rounded-2xl border border-border/50 bg-card p-8 shadow-[var(--shadow-md)] transition-all duration-300 hover:shadow-[var(--shadow-lg)] hover:-translate-y-0.5 overflow-hidden">
              <div className="absolute top-0 right-0 h-32 w-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full" />
              <div className="relative">
                <div className="mb-6 inline-flex rounded-xl bg-gradient-to-br from-primary/10 to-purple-500/10 p-4">
                  <PlusCircle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground">
                  快速录入，轻松管理
                </h3>
                <p className="mt-3 max-w-md leading-relaxed text-muted-foreground">
                  几秒钟添加一笔订阅。填写名称、金额、周期即可开始追踪，支持编辑、分类和备注。告别繁琐的电子表格。
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary">
                  <Zap className="h-4 w-4" />
                  <span>极简录入，零学习成本</span>
                </div>
              </div>
            </div>

            {/* Feature 2 + 3 -- stacked, spans 2 cols */}
            <div className="md:col-span-2 flex flex-col gap-4">
              <div className="group relative flex-1 rounded-2xl border border-border/50 bg-card p-8 shadow-[var(--shadow-md)] transition-all duration-300 hover:shadow-[var(--shadow-lg)] hover:-translate-y-0.5 overflow-hidden">
                <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-br from-purple-500/10 to-transparent rounded-bl-full" />
                <div className="relative">
                  <div className="mb-5 inline-flex rounded-xl bg-gradient-to-br from-purple-500/10 to-primary/10 p-3.5">
                    <Layers className="h-7 w-7 text-purple-600" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    多币种、多周期
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    支持人民币、美元、欧元等多种货币，月付、季付、年付自动折算为月度开销。
                  </p>
                </div>
              </div>
              <div className="group relative flex-1 rounded-2xl border border-border/50 bg-card p-8 shadow-[var(--shadow-md)] transition-all duration-300 hover:shadow-[var(--shadow-lg)] hover:-translate-y-0.5 overflow-hidden">
                <div className="absolute top-0 right-0 h-24 w-24 bg-gradient-to-br from-emerald-500/10 to-transparent rounded-bl-full" />
                <div className="relative">
                  <div className="mb-5 inline-flex rounded-xl bg-gradient-to-br from-emerald-500/10 to-primary/10 p-3.5">
                    <TrendingUp className="h-7 w-7 text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground">
                    数据洞察仪表盘
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    月度总览、分类占比分析、续费时间轴一目了然，帮你发现隐藏的支出模式。
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="border-t border-border/50 bg-card py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-10">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              三步开始，轻松管理
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              无需繁琐设置，立刻掌控你的订阅
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="relative text-center">
              {/* Connecting line */}
              <div className="absolute top-8 left-[55%] hidden h-0.5 w-[calc(100%-10%)] bg-gradient-to-r from-primary/30 to-primary/5 md:block" />
              <div className="relative z-10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-purple-500 text-2xl font-bold text-white shadow-lg shadow-primary/25">
                1
              </div>
              <h3 className="text-lg font-bold text-foreground">添加你的订阅</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                点击「新增订阅」，填写服务名称、金额和扣费周期。支持多币种，几秒钟搞定。
              </p>
            </div>

            {/* Step 2 */}
            <div className="relative text-center">
              <div className="absolute top-8 left-[55%] hidden h-0.5 w-[calc(100%-10%)] bg-gradient-to-r from-primary/30 to-primary/5 md:block" />
              <div className="relative z-10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-purple-500 text-2xl font-bold text-white shadow-lg shadow-primary/25">
                2
              </div>
              <h3 className="text-lg font-bold text-foreground">分类整理，一目了然</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                按生产力、娱乐、云服务等分类管理。搜索和筛选帮你快速找到任何订阅。
              </p>
            </div>

            {/* Step 3 */}
            <div className="relative text-center">
              <div className="relative z-10 mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-purple-500 text-2xl font-bold text-white shadow-lg shadow-primary/25">
                3
              </div>
              <h3 className="text-lg font-bold text-foreground">查看仪表盘，掌控全局</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                财务仪表盘展示月度总支出、分类占比和续费时间轴，帮你做出明智的订阅决策。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative overflow-hidden py-24 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 to-transparent" />
        <div className="absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-primary/8 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-6 text-center sm:px-8 lg:px-10">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            准备好掌控你的订阅了吗？
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            免费开始使用，无需注册，数据安全存储在本地
          </p>
          <div className="mt-10">
            <Link to={"/app" as any}>
              <Button
                size="lg"
                className="h-13 bg-gradient-to-r from-primary to-purple-500 px-10 text-base font-semibold text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:brightness-110 transition-all duration-300"
              >
                立即开始使用
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2.5 text-sm text-muted-foreground">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-purple-500">
                <BarChart3 className="h-4 w-4 text-white" />
              </div>
              <span className="font-medium">订阅管家 © 2026</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">
                关于我们
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                隐私政策
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                使用条款
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
