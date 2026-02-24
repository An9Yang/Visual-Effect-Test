/**
 * Landing Page - Notion 风格
 * 
 * 订阅管家的营销落地页，突出核心价值主张和产品特色
 * 
 * 页面结构：
 * 1. Hero Section - 主标题 + 核心价值 + CTA
 * 2. Features Section - 三大核心功能
 * 3. How It Works - 使用流程
 * 4. CTA Section - 最终行动号召
 * 
 * 设计特点：
 * - Notion 风格的简洁设计
 * - 浅色背景配合白色卡片
 * - 清晰的信息层次
 * - 流畅的视觉引导
 */

import { Link } from "@tanstack/react-router";
import {
  CreditCard,
  Mail,
  BarChart3,
  Sparkles,
  Chrome,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-6 py-4 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                <BarChart3 className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-lg font-semibold text-foreground">
                订阅管家
              </span>
            </div>
            <Link to={"/app" as any}>
              <Button
                size="sm"
                className="h-9 bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              >
                打开应用
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center sm:px-8 sm:py-28 lg:px-10">
          <div className="mx-auto max-w-3xl">
            {/* Badge */}
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground animate-in fade-in slide-in-from-bottom-2 duration-500">
              <Sparkles className="h-4 w-4" />
              智能订阅管理工具
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl font-semibold leading-tight tracking-tight text-foreground sm:text-6xl animate-in fade-in slide-in-from-bottom-3 duration-700 delay-100">
              自动追踪订阅，
              <br />
              <span className="text-primary">告别意外扣费</span>
            </h1>

            {/* Subheadline */}
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl animate-in fade-in slide-in-from-bottom-3 duration-700 delay-200">
              通过浏览器插件自动检测 Stripe 支付、智能扫描邮箱订阅信息，
              <br className="hidden sm:block" />
              让你清晰掌控每一笔周期性支出
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row animate-in fade-in slide-in-from-bottom-3 duration-700 delay-300">
              <Link to={"/app" as any}>
                <Button
                  size="lg"
                  className="h-12 bg-primary px-8 text-base font-medium text-primary-foreground shadow-md hover:bg-primary/90 hover:shadow-lg transition-all"
                >
                  立即开始使用
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="h-12 border-border px-8 text-base font-medium hover:bg-accent/50"
              >
                <Chrome className="mr-2 h-5 w-5" />
                安装浏览器插件
              </Button>
            </div>

            {/* Social Proof */}
            <div className="mt-12 flex items-center justify-center gap-6 text-sm text-muted-foreground animate-in fade-in duration-1000 delay-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                <span>完全免费</span>
              </div>
              <div className="h-1 w-1 rounded-full bg-muted-foreground/30" />
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                <span>无需注册</span>
              </div>
              <div className="h-1 w-1 rounded-full bg-muted-foreground/30" />
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-success" />
                <span>数据本地存储</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              为什么选择订阅管家？
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              三大核心功能，让订阅管理变得前所未有的简单
            </p>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {/* Feature 1: Browser Extension */}
            <div className="group rounded-xl border border-border bg-card p-8 shadow-[0px_3px_9px_rgba(0,0,0,0.03)] transition-all hover:shadow-[0px_20px_50px_rgba(0,0,0,0.08),0px_6px_16px_rgba(0,0,0,0.04)]">
              <div className="mb-6 inline-flex rounded-xl bg-info p-4">
                <Chrome className="h-8 w-8 text-info-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                浏览器插件自动检测
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                安装浏览器插件后，当你在 Stripe 支付页面完成订阅时，自动捕获订阅信息并添加到管家中。无需手动输入，零遗漏。
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary">
                <CreditCard className="h-4 w-4" />
                <span>支持 Stripe、Paddle 等主流支付</span>
              </div>
            </div>

            {/* Feature 2: Email Scanning */}
            <div className="group rounded-xl border border-border bg-card p-8 shadow-[0px_3px_9px_rgba(0,0,0,0.03)] transition-all hover:shadow-[0px_20px_50px_rgba(0,0,0,0.08),0px_6px_16px_rgba(0,0,0,0.04)]">
              <div className="mb-6 inline-flex rounded-xl bg-warning p-4">
                <Mail className="h-8 w-8 text-warning-foreground" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                智能邮箱扫描
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                授权后自动扫描你的邮箱，识别订阅确认邮件、续费通知等，帮你找出可能被遗忘的订阅服务。一键导入，省时省心。
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-warning-foreground">
                <Sparkles className="h-4 w-4" />
                <span>AI 智能识别订阅信息</span>
              </div>
            </div>

            {/* Feature 3: Financial Dashboard */}
            <div className="group rounded-xl border border-border bg-card p-8 shadow-[0px_3px_9px_rgba(0,0,0,0.03)] transition-all hover:shadow-[0px_20px_50px_rgba(0,0,0,0.08),0px_6px_16px_rgba(0,0,0,0.04)]">
              <div className="mb-6 inline-flex rounded-xl bg-success/20 p-4">
                <BarChart3 className="h-8 w-8 text-success" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                财务仪表盘
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                清晰展示月度支出总览、订阅资产盘点和近期续费预警。支持多币种、多周期管理，让你对每笔支出了如指掌。
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-success">
                <CheckCircle2 className="h-4 w-4" />
                <span>实时追踪，避免意外扣费</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="border-t border-border bg-card py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-10">
          <div className="text-center">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              三步开始，轻松管理
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              无需繁琐设置，几分钟即可完全掌控你的订阅
            </p>
          </div>

          <div className="mt-16 space-y-12">
            {/* Step 1 */}
            <div className="flex flex-col items-center gap-8 sm:flex-row">
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-primary-foreground shadow-md">
                1
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-xl font-semibold text-foreground">
                  安装浏览器插件
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  在 Chrome 或 Edge 浏览器中一键安装订阅管家插件，插件会在后台静默运行，不影响你的正常浏览体验。
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col items-center gap-8 sm:flex-row">
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-primary-foreground shadow-md">
                2
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-xl font-semibold text-foreground">
                  授权邮箱扫描（可选）
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  允许订阅管家扫描你的邮箱，自动识别历史订阅。只读权限，安全可靠。也可以跳过此步骤，手动添加订阅。
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col items-center gap-8 sm:flex-row">
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-primary text-2xl font-bold text-primary-foreground shadow-md">
                3
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h3 className="text-xl font-semibold text-foreground">
                  查看仪表盘，掌控支出
                </h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">
                  打开订阅管家，财务仪表盘会清晰展示你的订阅全貌。从此每一笔订阅都在你的掌控之中，再也不会意外扣费。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="bg-background py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-8 lg:px-10">
          <h2 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            准备好掌控你的订阅了吗？
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            立即开始使用订阅管家，让每一笔支出都清晰透明
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to={"/app" as any}>
              <Button
                size="lg"
                className="h-12 bg-primary px-8 text-base font-medium text-primary-foreground shadow-md hover:bg-primary/90 hover:shadow-lg transition-all"
              >
                立即开始使用
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-border px-8 text-base font-medium hover:bg-accent/50"
            >
              <Chrome className="mr-2 h-5 w-5" />
              安装浏览器插件
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="flex h-6 w-6 items-center justify-center rounded bg-primary">
                <BarChart3 className="h-4 w-4 text-primary-foreground" />
              </div>
              <span>订阅管家 © 2026</span>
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
