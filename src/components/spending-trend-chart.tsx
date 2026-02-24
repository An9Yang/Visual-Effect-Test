/**
 * 支出趋势图组件
 * 
 * 使用折线图展示月度支出趋势
 * 
 * Props:
 * - data: 月度支出数据数组
 * 
 * 特性：
 * - 响应式设计
 * - Notion 风格配色
 * - 平滑曲线
 * - 交互式 tooltip
 */

import {
  LineChart,
  Line,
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
  // 自定义 Tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground">
            {payload[0].payload.month}
          </p>
          <p className="mt-1 text-lg font-semibold text-primary">
            ¥{payload[0].value.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.9 0 0)" />
        <XAxis
          dataKey="month"
          stroke="oklch(0.5 0 0)"
          style={{ fontSize: "12px" }}
        />
        <YAxis
          stroke="oklch(0.5 0 0)"
          style={{ fontSize: "12px" }}
          tickFormatter={(value) => `¥${value}`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="amount"
          stroke="oklch(0.55 0.15 255)"
          strokeWidth={3}
          dot={{ fill: "oklch(0.55 0.15 255)", r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
