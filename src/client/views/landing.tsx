import { Link } from "@tanstack/react-router";
import { BarChart3, ArrowRight, ArrowDown, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-4 sm:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground">
                <BarChart3 className="h-4.5 w-4.5 text-background" />
              </div>
              <span className="text-base font-extrabold tracking-tight text-foreground">
                订阅管家
              </span>
            </div>
            <Link to={"/app" as any}>
              <Button
                size="sm"
                className="h-9 bg-foreground px-5 text-sm font-semibold text-background hover:bg-foreground/90"
              >
                打开应用
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section — Editorial Typography */}
      <section className="bg-card">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center sm:px-8 sm:py-36">
          <h1 className="text-6xl font-extrabold leading-[1.08] tracking-tight text-foreground sm:text-8xl animate-in fade-in duration-300">
            30 秒看清
            <br />
            <span className="text-success">全部订阅支出</span>
          </h1>

          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl animate-in fade-in duration-300 delay-100">
            一个清单管理所有订阅服务。自动汇总月度开销，提前提醒续费日期，让每笔支出一目了然。
          </p>

          {/* CTA */}
          <div className="mt-12 flex flex-col items-center gap-5 animate-in fade-in duration-300 delay-150">
            <Link to={"/app" as any}>
              <Button
                size="lg"
                className="h-13 bg-foreground px-10 text-base font-semibold text-background hover:bg-foreground/90 transition-colors"
              >
                开始使用
                <ArrowRight className="ml-2 h-4.5 w-4.5" />
              </Button>
            </Link>
            <a
              href="#features"
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              了解更多
              <ArrowDown className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Social Proof */}
          <div className="mt-16 flex items-center justify-center gap-6 text-sm text-muted-foreground animate-in fade-in duration-300 delay-200">
            <div className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" />
              <span>免费使用</span>
            </div>
            <div className="h-3 w-px bg-border" />
            <div className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" />
              <span>无需注册</span>
            </div>
            <div className="h-3 w-px bg-border" />
            <div className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-success" />
              <span>本地存储</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section — Pure Text, Editorial */}
      <section id="features" className="border-t border-border bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            简单三件事，订阅全掌握
          </h2>

          <div className="mt-16 grid gap-12 sm:gap-16 md:grid-cols-3">
            {/* Feature 1 */}
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="h-2.5 w-2.5 rounded-full bg-success" />
                <h3 className="text-lg font-extrabold text-foreground">快速录入</h3>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                30 秒添加一笔订阅，支持多币种和年付、月付、季付自动换算。
              </p>
            </div>

            {/* Feature 2 */}
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="h-2.5 w-2.5 rounded-full bg-success" />
                <h3 className="text-lg font-extrabold text-foreground">到期提醒</h3>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                提前 7 天收到续费提醒，再也不会错过取消窗口。
              </p>
            </div>

            {/* Feature 3 */}
            <div>
              <div className="mb-4 flex items-center gap-3">
                <div className="h-2.5 w-2.5 rounded-full bg-success" />
                <h3 className="text-lg font-extrabold text-foreground">支出洞察</h3>
              </div>
              <p className="leading-relaxed text-muted-foreground">
                自动生成月度趋势和分类报告，花了多少一眼可见。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works — Minimal Steps */}
      <section className="border-t border-border bg-card py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            三步上手
          </h2>

          <div className="mt-16 grid gap-12 md:grid-cols-3">
            <div>
              <span className="text-5xl font-extrabold text-success">1</span>
              <h3 className="mt-4 text-lg font-extrabold text-foreground">添加订阅</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                手动录入或从模板选择，几秒完成。
              </p>
            </div>
            <div>
              <span className="text-5xl font-extrabold text-success">2</span>
              <h3 className="mt-4 text-lg font-extrabold text-foreground">自动计算</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                月度汇总、分类统计、到期提醒自动生成。
              </p>
            </div>
            <div>
              <span className="text-5xl font-extrabold text-success">3</span>
              <h3 className="mt-4 text-lg font-extrabold text-foreground">清晰掌握</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                打开仪表盘，所有支出一目了然。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="border-t border-border bg-background py-24 sm:py-32">
        <div className="mx-auto max-w-4xl px-6 text-center sm:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            你的订阅，一目了然
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            免费、轻量、即刻可用
          </p>
          <div className="mt-10">
            <Link to={"/app" as any}>
              <Button
                size="lg"
                className="h-13 bg-foreground px-10 text-base font-semibold text-background hover:bg-foreground/90 transition-colors"
              >
                开始使用
                <ArrowRight className="ml-2 h-4.5 w-4.5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-10">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="flex h-5 w-5 items-center justify-center rounded bg-foreground">
                <BarChart3 className="h-3 w-3 text-background" />
              </div>
              <span>订阅管家 © 2026</span>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="transition-colors hover:text-foreground">
                关于我们
              </a>
              <a href="#" className="transition-colors hover:text-foreground">
                隐私政策
              </a>
              <a href="#" className="transition-colors hover:text-foreground">
                使用条款
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
