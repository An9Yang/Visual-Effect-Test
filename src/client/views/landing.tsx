import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const serif = { fontFamily: '"Noto Serif SC", Georgia, serif' };

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-transparent">
        <div className="mx-auto max-w-5xl px-6 py-6 sm:px-8">
          <div className="flex items-center justify-between">
            <span
              className="text-lg font-semibold tracking-tight text-foreground"
              style={serif}
            >
              订阅管家
            </span>
            <Link to={"/app" as any}>
              <Button
                size="sm"
                variant="ghost"
                className="h-9 px-5 text-sm font-medium text-foreground/70 hover:text-foreground hover:bg-accent/50"
              >
                进入应用
                <ArrowRight className="ml-1.5 h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-card/50">
        <div className="mx-auto max-w-3xl px-6 py-28 text-center sm:px-8 sm:py-40">
          <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground animate-in fade-in duration-500">
            订阅管理，从容不迫
          </p>

          <h1
            className="mt-8 text-5xl font-bold leading-[1.15] tracking-tight text-foreground sm:text-7xl animate-in fade-in duration-500 delay-100"
            style={serif}
          >
            每一笔订阅
            <br />
            <span className="text-success">都值得被看见</span>
          </h1>

          <p className="mx-auto mt-8 max-w-lg text-lg leading-relaxed text-muted-foreground sm:text-xl animate-in fade-in duration-500 delay-200">
            不是又一个记账工具。是一个安静的地方，帮你看清那些每月悄悄流走的支出，然后从容做出选择。
          </p>

          <div className="mt-14 flex flex-col items-center gap-5 animate-in fade-in duration-500 delay-300">
            <Link to={"/app" as any}>
              <Button
                size="lg"
                className="h-12 bg-foreground px-10 text-base font-medium text-background hover:bg-foreground/90 transition-colors rounded-lg"
              >
                开始整理
              </Button>
            </Link>
            <p className="text-sm text-muted-foreground">
              免费使用 · 无需注册 · 数据仅存本地
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-background py-28 sm:py-36">
        <div className="mx-auto max-w-3xl px-6 sm:px-8">
          <p className="text-sm font-medium tracking-widest uppercase text-muted-foreground">
            为什么选择订阅管家
          </p>
          <h2
            className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            style={serif}
          >
            三件简单的事
          </h2>

          <div className="mt-20 space-y-20">
            {/* Feature 1 */}
            <div className="grid gap-4 sm:grid-cols-[120px_1fr] sm:gap-8 items-start">
              <span
                className="text-6xl font-bold text-success/60 tabular-nums leading-none"
                style={serif}
              >
                01
              </span>
              <div>
                <h3 className="text-xl font-medium text-foreground">
                  轻松记录
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  30 秒添加一笔订阅。支持多币种，年付月付季付自动换算。不需要连接银行账户，不需要授权任何服务。
                </p>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="grid gap-4 sm:grid-cols-[120px_1fr] sm:gap-8 items-start">
              <span
                className="text-6xl font-bold text-success/60 tabular-nums leading-none"
                style={serif}
              >
                02
              </span>
              <div>
                <h3 className="text-xl font-medium text-foreground">
                  及时提醒
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  续费日前收到温和的提醒，不是焦虑的警报。你有充足的时间决定：续费，还是告别。
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="grid gap-4 sm:grid-cols-[120px_1fr] sm:gap-8 items-start">
              <span
                className="text-6xl font-bold text-success/60 tabular-nums leading-none"
                style={serif}
              >
                03
              </span>
              <div>
                <h3 className="text-xl font-medium text-foreground">
                  清晰洞察
                </h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  月度趋势、分类统计、一目了然的图表。不为了制造焦虑，只为了让你对自己的支出心中有数。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-card/50 py-28 sm:py-36">
        <div className="mx-auto max-w-3xl px-6 text-center sm:px-8">
          <h2
            className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
            style={serif}
          >
            整理一下，心里踏实
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-muted-foreground">
            花几分钟把订阅理一理。以后每次续费，都是你的主动选择。
          </p>
          <div className="mt-12">
            <Link to={"/app" as any}>
              <Button
                size="lg"
                className="h-12 bg-foreground px-10 text-base font-medium text-background hover:bg-foreground/90 transition-colors rounded-lg"
              >
                开始整理
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 py-12">
        <div className="mx-auto max-w-5xl px-6 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <span
              className="text-sm text-muted-foreground"
              style={serif}
            >
              订阅管家 © 2026
            </span>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="#" className="transition-colors hover:text-foreground">
                关于
              </a>
              <a href="#" className="transition-colors hover:text-foreground">
                隐私
              </a>
              <a href="#" className="transition-colors hover:text-foreground">
                条款
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
