/**
 * 支出趋势图组件
 *
 * 使用面积图展示月度支出趋势，渐变填充增强视觉效果
 */

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface SpendingTrendChartProps {
  data: Array<{
    month: string;
    amount: number;
  }>;
}

export function SpendingTrendChart({ data }: SpendingTrendChartProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-xl border border-border/50 bg-card/95 p-3 shadow-[var(--shadow-lg)] backdrop-blur-sm">
          <p className="text-sm font-medium text-foreground">
            {payload[0].payload.month}
          </p>
          <p className="mt-1 text-lg font-bold text-primary">
            ¥{payload[0].value.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <defs>
          <linearGradient id="spendGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="oklch(0.55 0.19 268)" stopOpacity={0.2} />
            <stop offset="100%" stopColor="oklch(0.55 0.19 268)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="oklch(0.92 0.005 260)"
          vertical={false}
        />
        <XAxis
          dataKey="month"
          stroke="oklch(0.5 0.015 260)"
          style={{ fontSize: "12px" }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          stroke="oklch(0.5 0.015 260)"
          style={{ fontSize: "12px" }}
          tickFormatter={(value) => `¥${value}`}
          tickLine={false}
          axisLine={false}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="amount"
          stroke="oklch(0.55 0.19 268)"
          strokeWidth={2.5}
          fill="url(#spendGradient)"
          dot={{ fill: "oklch(0.55 0.19 268)", r: 4, strokeWidth: 2, stroke: "#fff" }}
          activeDot={{ r: 6, stroke: "oklch(0.55 0.19 268)", strokeWidth: 2, fill: "#fff" }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
