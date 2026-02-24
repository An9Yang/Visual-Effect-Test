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
      <section className="relative overflow-hidden border-b border-white/5 bg-background">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/20 rounded-full blur-[120px] opacity-50 pointer-events-none" />
        <div className="absolute top-1/4 -left-64 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px] opacity-30 pointer-events-none" />
        <div className="absolute bottom-0 -right-64 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] opacity-40 pointer-events-none" />

        <div className="relative mx-auto max-w-5xl px-6 py-24 text-center sm:px-8 sm:py-32 lg:px-10">
          <div className="mx-auto max-w-4xl z-10 relative">
            {/* Premium Badge */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 backdrop-blur-md px-4 py-1.5 text-sm font-medium text-primary animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Sparkles className="h-4 w-4" />
              <span>AI 驱动的智能资产管家</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-5xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-7xl animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-150">
              重新定义订阅管理。
              <br />
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent drop-shadow-sm">
                精准掌控每一笔数字投资
              </span>
            </h1>

            {/* Subheadline */}
            <p className="mt-8 text-xl leading-relaxed text-muted-foreground sm:text-2xl max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-300">
              通过智能洞察与全栈拦截技术，你的每一次订阅都清晰可见。<br className="hidden sm:block" />
              释放财务潜力，拒绝无感扣费。
            </p>

            {/* CTA Buttons */}
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500">
              <Link to={"/app" as any}>
                <Button
                  size="lg"
                  className="group relative h-14 overflow-hidden rounded-full bg-primary px-8 text-base font-semibold text-primary-foreground shadow-[0_0_40px_-10px_rgba(79,70,229,0.5)] transition-all hover:scale-105 hover:shadow-[0_0_60px_-15px_rgba(79,70,229,0.7)]"
                >
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                  <span className="relative flex items-center gap-2">
                    立即开启洞察之旅
                    <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="h-14 rounded-full border-white/10 bg-white/5 backdrop-blur-sm px-8 text-base font-medium hover:bg-white/10 transition-colors"
              >
                <Chrome className="mr-2 h-5 w-5 text-muted-foreground" />
                安装智能拦截插件
              </Button>
            </div>

            {/* Social Proof */}
            <div className="mt-16 flex items-center justify-center gap-8 text-sm text-muted-foreground animate-in fade-in duration-1000 delay-700">
              <div className="flex items-center gap-2.5">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-success/20">
                  <CheckCircle2 className="h-3 w-3 text-success" />
                </div>
                <span className="font-medium">无缝集成</span>
              </div>
              <div className="h-1 w-1 rounded-full bg-white/20" />
              <div className="flex items-center gap-2.5">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-success/20">
                  <CheckCircle2 className="h-3 w-3 text-success" />
                </div>
                <span className="font-medium">极客级隐私保护</span>
              </div>
              <div className="h-1 w-1 rounded-full bg-white/20" />
              <div className="flex items-center gap-2.5">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-success/20">
                  <CheckCircle2 className="h-3 w-3 text-success" />
                </div>
                <span className="font-medium">全数据本地化</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Bento Box Layout */}
      <section className="relative bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl animate-in fade-in slide-in-from-bottom-4">
              全景视角的<span className="text-primary text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">增值体验</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 delay-100">
              打破传统记账的繁琐，用自动化与 AI 为你构建无形的资产防护墙。
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {/* Feature 1: Main Large Card (Browser Extension) */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8 shadow-2xl transition-all hover:-translate-y-1 hover:border-primary/50 hover:bg-white/10 md:col-span-2 lg:col-span-2 animate-in fade-in slide-in-from-bottom-6 delay-200">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-info/20 blur-[80px] group-hover:bg-info/30 transition-colors" />
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-info/20 border border-info/30 shadow-[0_0_15px_rgba(14,165,233,0.3)]">
                    <Chrome className="h-6 w-6 text-info" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">
                    主动拦截：浏览器智能捕获
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground text-lg max-w-md">
                    无感驻留于浏览器，当你在 Stripe 等支付网关完成订阅动作的一瞬间，插件已通过底层拦截技术自动解析并建档。
                  </p>
                </div>
                <div className="mt-8 flex items-center gap-2 text-sm font-medium text-info">
                  <CreditCard className="h-4 w-4" />
                  <span>支持全球 50+ 主流支付渠道及发卡行</span>
                </div>
              </div>
            </div>

            {/* Feature 2: Tall Vertical Card (Email Scanning) */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8 shadow-2xl transition-all hover:-translate-y-1 hover:border-warning/50 hover:bg-white/10 md:col-span-2 lg:col-span-1 animate-in fade-in slide-in-from-bottom-6 delay-300">
              <div className="absolute -left-20 -bottom-20 h-64 w-64 rounded-full bg-warning/20 blur-[80px] group-hover:bg-warning/30 transition-colors" />
              <div className="relative z-10">
                <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-warning/20 border border-warning/30 shadow-[0_0_15px_rgba(245,158,11,0.3)]">
                  <Mail className="h-6 w-6 text-warning" />
                </div>
                <h3 className="text-2xl font-bold text-foreground">
                  深度溯源：AI 邮箱解析
                </h3>
                <p className="mt-4 leading-relaxed text-muted-foreground text-lg">
                  授权只读访问，AI 引擎将穿透复杂的账单账单邮件，精准提取沉睡的历史订阅。
                </p>
                <div className="mt-8 flex items-center gap-2 text-sm font-medium text-warning group-hover:translate-x-1 transition-transform">
                  <Sparkles className="h-4 w-4" />
                  <span>毫秒级自然语言账单抽取</span>
                </div>
              </div>
            </div>

            {/* Feature 3: Wide Bottom Card (Financial Dashboard) */}
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md p-8 shadow-2xl transition-all hover:-translate-y-1 hover:border-success/50 hover:bg-white/10 md:col-span-2 lg:col-span-3 animate-in fade-in slide-in-from-bottom-6 delay-400">
              <div className="absolute left-1/2 top-1/2 h-[300px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-success/10 blur-[100px] group-hover:bg-success/20 transition-colors pointer-events-none" />
              <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
                <div className="max-w-xl">
                  <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-success/20 border border-success/30 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                    <BarChart3 className="h-6 w-6 text-success" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground">
                    全局掌控：专业级驾驶舱
                  </h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground text-lg">
                    不仅仅是列表展示。我们将离散的订阅数据转换为可视化的财务模型，提前 7 天预警资金流出，让你的每一分钱都在计划之内。
                  </p>
                </div>
                <div className="shrink-0 rounded-2xl border border-white/10 bg-black/20 p-4 backdrop-blur-md hidden sm:block">
                  {/* Abstract UI representation */}
                  <div className="flex flex-col gap-3">
                    <div className="h-2 w-32 rounded-full bg-white/20"></div>
                    <div className="flex gap-2">
                      <div className="h-12 w-12 rounded-lg bg-success/20"></div>
                      <div className="h-12 w-24 rounded-lg bg-white/5"></div>
                      <div className="h-12 w-24 rounded-lg bg-white/5"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="relative border-t border-white/5 bg-background py-24 sm:py-32 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] -translate-y-1/2 -ml-64 pointer-events-none" />

        <div className="mx-auto max-w-5xl px-6 sm:px-8 lg:px-10">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl animate-in fade-in slide-in-from-bottom-4">
              极简接入，<span className="text-primary">无缝运转</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 delay-100">
              采用前沿底座架构，即插即用，将你的数字资产接入智慧管理的快车道。
            </p>
          </div>

          <div className="mt-20 space-y-8 relative before:absolute before:inset-0 before:ml-8 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
            {/* Step 1 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group animate-in fade-in slide-in-from-bottom-6 delay-200">
              <div className="flex items-center justify-center w-16 h-16 rounded-full border-4 border-background bg-card shadow-[0_0_20px_rgba(79,70,229,0.2)] md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-110 group-hover:border-primary/30">
                <span className="text-xl font-bold text-primary">01</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2rem)] p-6 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm transition-colors group-hover:bg-white/10 group-hover:border-white/10">
                <h3 className="text-xl font-bold text-foreground">
                  部署轻量级探针 (插件)
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  在 Chrome/Edge 一键安装，采用极低内存占用的沙盒架构运行，专注捕获支付动作，不干涉日常冲浪。
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group animate-in fade-in slide-in-from-bottom-6 delay-300">
              <div className="flex items-center justify-center w-16 h-16 rounded-full border-4 border-background bg-card shadow-[0_0_20px_rgba(79,70,229,0.2)] md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-110 group-hover:border-primary/30">
                <span className="text-xl font-bold text-primary">02</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2rem)] p-6 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm transition-colors group-hover:bg-white/10 group-hover:border-white/10">
                <h3 className="text-xl font-bold text-foreground">
                  唤醒 AI 历史扫描 (可选)
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  一键授权只读接口，AI 引擎将回溯历史邮件，智能提炼过往的数字资产并构建初始模型。
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group animate-in fade-in slide-in-from-bottom-6 delay-400">
              <div className="flex items-center justify-center w-16 h-16 rounded-full border-4 border-background bg-card shadow-[0_0_20px_rgba(79,70,229,0.2)] md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-transform group-hover:scale-110 group-hover:border-primary/30">
                <span className="text-xl font-bold text-primary">03</span>
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2rem)] p-6 rounded-2xl border border-white/5 bg-white/5 backdrop-blur-sm transition-colors group-hover:bg-white/10 group-hover:border-white/10">
                <h3 className="text-xl font-bold text-foreground">
                  进入智控驾驶舱
                </h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">
                  所有繁杂数据自动转化为清晰看板，未来的每一笔支出、每一个续费周期，都尽在掌握。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="relative overflow-hidden bg-background py-24 sm:py-32">
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative mx-auto max-w-4xl px-6 text-center sm:px-8 lg:px-10 z-10">
          <h2 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl animate-in zoom-in-95 duration-700">
            开启数字消费的新纪元
          </h2>
          <p className="mt-6 text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 delay-100">
            不再被动买单。用智能洞察，主动驾驭你的每一份数字投资。
          </p>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row animate-in fade-in slide-in-from-bottom-6 delay-200">
            <Link to={"/app" as any}>
              <Button
                size="lg"
                className="group relative h-14 overflow-hidden rounded-full bg-foreground px-10 text-base font-semibold text-background shadow-lg transition-all hover:scale-105"
              >
                <div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative flex items-center gap-2">
                  进入控制台
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 bg-background py-16">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <div className="flex items-center gap-3 text-muted-foreground">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 border border-white/10 shadow-sm">
                <BarChart3 className="h-4 w-4 text-primary" />
              </div>
              <span className="font-medium text-sm">订阅管家 © 2026. Data local, Privacy first.</span>
            </div>
            <div className="flex gap-8 text-sm font-medium text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">
                关于产品
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                极客隐私保护
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                服务条款
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
