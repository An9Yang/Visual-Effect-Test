import { Link } from "@tanstack/react-router";
import {
  CreditCard,
  Mail,
  BarChart3,
  Sparkles,
  Chrome,
  ArrowRight,
  CheckCircle2,
  Wallet,
  TrendingDown,
  Bell,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border/60 bg-card/85 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl px-6 py-4 sm:px-8 lg:px-10">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div
                className="flex h-8 w-8 items-center justify-center rounded-lg"
                style={{
                  background:
                    "linear-gradient(135deg, #5B4FCF 0%, #7C3AED 100%)",
                }}
              >
                <Wallet className="h-4 w-4 text-white" />
              </div>
              <span className="text-[15px] font-semibold tracking-tight text-foreground">
                订阅管家
              </span>
            </div>
            <Link to={"/app" as any}>
              <Button
                size="sm"
                className="h-8 bg-primary px-4 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90"
                style={{ boxShadow: "0 2px 8px rgba(91, 79, 207, 0.3)" }}
              >
                打开应用
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section - Dark gradient */}
      <section className="hero-gradient relative overflow-hidden">
        {/* Ambient glow orbs */}
        <div
          className="pointer-events-none absolute -top-32 left-[15%] h-[500px] w-[500px] rounded-full opacity-25"
          style={{
            background: "radial-gradient(circle, #7C3AED, transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute -bottom-32 right-[10%] h-[400px] w-[400px] rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, #2563EB, transparent 70%)",
          }}
        />
        <div
          className="pointer-events-none absolute left-[50%] top-[30%] h-[300px] w-[300px] -translate-x-1/2 rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, #A78BFA, transparent 70%)",
          }}
        />

        <div className="relative mx-auto max-w-5xl px-6 pb-24 pt-28 text-center sm:px-8 sm:pb-32 sm:pt-36 lg:px-10">
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/65 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-2 duration-500">
            <div className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400" />
            <span>智能订阅追踪 · 完全免费 · 无需注册</span>
          </div>

          {/* Main headline */}
          <h1 className="text-[52px] font-bold leading-none tracking-tight text-white sm:text-[72px] animate-in fade-in slide-in-from-bottom-3 duration-700 delay-100">
            订阅支出，
            <br />
            <span className="gradient-text-light">一目了然</span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-white/55 sm:text-xl animate-in fade-in slide-in-from-bottom-3 duration-700 delay-200">
            每个人每月都有被遗忘的订阅正在悄悄扣费。订阅管家通过自动追踪和智能扫描，帮你把每一笔周期性支出都清晰掌控在手中。
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row animate-in fade-in slide-in-from-bottom-3 duration-700 delay-300">
            <Link to={"/app" as any}>
              <Button
                size="lg"
                className="h-12 px-8 text-base font-medium text-white transition-all"
                style={{
                  background:
                    "linear-gradient(135deg, #5B4FCF 0%, #7C3AED 100%)",
                  boxShadow: "0 8px 32px rgba(91, 79, 207, 0.4)",
                }}
              >
                免费开始使用
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-white/15 bg-white/5 px-8 text-base font-medium text-white backdrop-blur-sm hover:border-white/25 hover:bg-white/10"
            >
              <Chrome className="mr-2 h-5 w-5" />
              安装浏览器扩展
            </Button>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex items-center justify-center gap-6 text-sm text-white/35 animate-in fade-in duration-1000 delay-500">
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-white/45" />
              <span>完全免费</span>
            </div>
            <div className="h-4 w-px bg-white/15" />
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-white/45" />
              <span>无需注册</span>
            </div>
            <div className="h-4 w-px bg-white/15" />
            <div className="flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-white/45" />
              <span>数据本地存储</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          {/* Section header */}
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-sm font-medium text-accent-foreground">
              <Sparkles className="h-3.5 w-3.5" />
              核心功能
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              让订阅管理，
              <span className="gradient-text"> 不再是负担</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              三项核心功能全面接管你的周期性支出，再也不会有意外扣费
            </p>
          </div>

          {/* Feature cards */}
          <div className="mt-16 grid gap-6 md:grid-cols-3">
            {/* Feature 1: Browser Extension */}
            <div className="group rounded-2xl border border-border bg-card p-8 card-shadow transition-all duration-300 hover:card-shadow-hover hover:-translate-y-1">
              <div
                className="mb-6 inline-flex rounded-2xl p-4"
                style={{
                  background:
                    "linear-gradient(135deg, #EEF2FF 0%, #E0E7FF 100%)",
                }}
              >
                <Chrome
                  className="h-7 w-7"
                  style={{ color: "#5B4FCF" }}
                />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                自动捕获支付
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                安装浏览器扩展后，在 Stripe、Paddle 等支付页面完成订阅时自动记录。
                零遗漏、零手动，装上即用。
              </p>
              <div className="mt-6 flex items-center gap-2 text-sm font-medium text-primary">
                <CreditCard className="h-4 w-4" />
                <span>支持主流支付平台</span>
              </div>
            </div>

            {/* Feature 2: Email Scanning */}
            <div className="group rounded-2xl border border-border bg-card p-8 card-shadow transition-all duration-300 hover:card-shadow-hover hover:-translate-y-1">
              <div
                className="mb-6 inline-flex rounded-2xl p-4"
                style={{
                  background:
                    "linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 100%)",
                }}
              >
                <Mail
                  className="h-7 w-7"
                  style={{ color: "#EA580C" }}
                />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                邮件智能扫描
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                授权后自动扫描邮箱，AI 识别订阅确认邮件和续费通知，找出那些你早已忘记的历史订阅。
              </p>
              <div
                className="mt-6 flex items-center gap-2 text-sm font-medium"
                style={{ color: "#EA580C" }}
              >
                <Sparkles className="h-4 w-4" />
                <span>AI 智能识别订阅信息</span>
              </div>
            </div>

            {/* Feature 3: Financial Dashboard */}
            <div className="group rounded-2xl border border-border bg-card p-8 card-shadow transition-all duration-300 hover:card-shadow-hover hover:-translate-y-1">
              <div
                className="mb-6 inline-flex rounded-2xl p-4"
                style={{
                  background:
                    "linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 100%)",
                }}
              >
                <BarChart3
                  className="h-7 w-7"
                  style={{ color: "#16A34A" }}
                />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                实时财务视图
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
                清晰展示月度总支出、即将续费预警和支出趋势分析，让每一笔订阅的来龙去脉都清晰透明。
              </p>
              <div
                className="mt-6 flex items-center gap-2 text-sm font-medium"
                style={{ color: "#16A34A" }}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>实时追踪，提前预警</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Value Props Strip */}
      <section className="border-y border-border bg-card py-12">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="grid gap-8 sm:grid-cols-3">
            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-accent">
                <TrendingDown className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">
                  发现被遗忘的支出
                </h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  平均用户在首次使用后发现 3-5 个被遗忘的订阅
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-accent">
                <Bell className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">
                  续费提前预警
                </h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  提前 7 天预警即将扣费，再也不会因余额不足而扣费失败
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="mt-0.5 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-accent">
                <Shield className="h-5 w-5 text-accent-foreground" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground">
                  数据完全本地
                </h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  所有订阅数据存储在本地，不上传云端，隐私安全有保障
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent px-3.5 py-1.5 text-sm font-medium text-accent-foreground">
              使用流程
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              三步完成，终身受益
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              无需繁琐配置，几分钟内完全掌控你的订阅支出
            </p>
          </div>

          <div className="relative mt-16">
            {/* Connecting line */}
            <div
              className="absolute bottom-16 left-[30px] top-16 w-px hidden sm:block"
              style={{
                background:
                  "linear-gradient(to bottom, rgba(91,79,207,0.4), rgba(91,79,207,0.1), transparent)",
              }}
            />

            <div className="space-y-10">
              {[
                {
                  step: 1,
                  title: "安装浏览器扩展",
                  description:
                    "在 Chrome 或 Edge 中一键安装扩展，后台静默运行，完全不影响你的正常浏览体验。装好即用，无需额外配置。",
                },
                {
                  step: 2,
                  title: "导入现有订阅",
                  description:
                    "授权邮箱扫描，AI 自动识别历史订阅信息；或者直接手动添加。只读权限，安全可靠，随时可撤销授权。",
                },
                {
                  step: 3,
                  title: "实时掌控，告别意外",
                  description:
                    "打开仪表盘，订阅全景一目了然。月度支出、即将续费、分类占比……所有关键信息唾手可得，再也不会意外扣费。",
                },
              ].map((item) => (
                <div key={item.step} className="flex gap-6 sm:gap-8">
                  <div className="relative z-10 flex-shrink-0">
                    <div
                      className="flex h-[62px] w-[62px] items-center justify-center rounded-2xl font-bold text-xl text-white"
                      style={{
                        background:
                          "linear-gradient(135deg, #5B4FCF 0%, #7C3AED 100%)",
                        boxShadow: "0 8px 24px rgba(91, 79, 207, 0.3)",
                      }}
                    >
                      {item.step}
                    </div>
                  </div>
                  <div className="flex-1 pt-3.5">
                    <h3 className="text-xl font-semibold text-foreground">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section - Dark gradient */}
      <section className="hero-gradient relative overflow-hidden py-24 sm:py-32">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[800px] -translate-x-1/2 opacity-20"
          style={{
            background:
              "radial-gradient(ellipse, #7C3AED, transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-3xl px-6 text-center sm:px-8 lg:px-10">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            开始掌控你的订阅支出
          </h2>
          <p className="mt-4 text-lg text-white/55">
            免费使用，无需注册，数据完全本地存储
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link to={"/app" as any}>
              <Button
                size="lg"
                className="h-12 px-8 text-base font-medium text-white transition-all"
                style={{
                  background:
                    "linear-gradient(135deg, #5B4FCF 0%, #7C3AED 100%)",
                  boxShadow: "0 8px 32px rgba(91, 79, 207, 0.4)",
                }}
              >
                立即开始使用
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-white/15 bg-white/5 px-8 text-base font-medium text-white hover:border-white/25 hover:bg-white/10"
            >
              <Chrome className="mr-2 h-5 w-5" />
              安装浏览器扩展
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-10">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2.5">
              <div
                className="flex h-6 w-6 items-center justify-center rounded-md"
                style={{
                  background:
                    "linear-gradient(135deg, #5B4FCF 0%, #7C3AED 100%)",
                }}
              >
                <Wallet className="h-3.5 w-3.5 text-white" />
              </div>
              <span className="text-sm font-medium text-foreground">
                订阅管家
              </span>
              <span className="text-border">·</span>
              <span className="text-sm text-muted-foreground">© 2026</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a
                href="#"
                className="transition-colors hover:text-foreground"
              >
                关于我们
              </a>
              <a
                href="#"
                className="transition-colors hover:text-foreground"
              >
                隐私政策
              </a>
              <a
                href="#"
                className="transition-colors hover:text-foreground"
              >
                使用条款
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
