/**
 * 分类占比环形图组件
 *
 * 展示不同服务分类的支出占比，使用环形图样式
 */

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { subscriptionCategoryLabels } from "@/types/subscription";

interface CategoryPieChartProps {
  data: Record<string, number>;
}

const COLORS: Record<string, string> = {
  productivity: "oklch(0.55 0.19 268)",  // indigo
  entertainment: "oklch(0.65 0.17 30)",  // coral
  cloud: "oklch(0.62 0.17 155)",         // emerald
  developer: "oklch(0.55 0.18 290)",     // violet
  design: "oklch(0.68 0.15 340)",        // pink
  other: "oklch(0.60 0.05 250)",         // slate-blue
};

export function CategoryPieChart({ data }: CategoryPieChartProps) {
  const chartData = Object.entries(data).map(([category, value]) => ({
    name: subscriptionCategoryLabels[category as keyof typeof subscriptionCategoryLabels] || category,
    value: Number(value.toFixed(2)),
    category,
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const total = chartData.reduce((sum, item) => sum + item.value, 0);
      const percentage = ((data.value / total) * 100).toFixed(1);

      return (
        <div className="rounded-xl border border-border/50 bg-card/95 p-3 shadow-[var(--shadow-lg)] backdrop-blur-sm">
          <p className="text-sm font-medium text-foreground">{data.name}</p>
          <p className="mt-1 text-lg font-bold text-primary">
            ¥{data.value.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{percentage}%</p>
        </div>
      );
    }
    return null;
  };

  const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <ul className="mt-4 grid gap-2.5 text-sm">
        {payload.map((entry: any, index: number) => (
          <li key={`legend-${index}`} className="flex items-center gap-2.5">
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="flex-1 text-muted-foreground">{entry.value}</span>
            <span className="font-semibold tabular-nums text-foreground">
              ¥{chartData[index]?.value.toFixed(2)}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  if (chartData.length === 0) {
    return (
      <div className="flex h-[300px] items-center justify-center text-sm text-muted-foreground">
        暂无数据
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={chartData}
          cx="50%"
          cy="50%"
          labelLine={false}
          innerRadius={55}
          outerRadius={85}
          paddingAngle={3}
          fill="#8884d8"
          dataKey="value"
          strokeWidth={0}
        >
          {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[entry.category] || COLORS.other} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend content={renderLegend} />
      </PieChart>
    </ResponsiveContainer>
  );
}
