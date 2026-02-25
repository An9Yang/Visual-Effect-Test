import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { subscriptionCategoryLabels } from "@/types/subscription";

interface CategoryPieChartProps {
  data: Record<string, number>;
}

const COLORS: Record<string, string> = {
  productivity: "oklch(0.72 0.14 80)",   // amber gold
  entertainment: "oklch(0.58 0.12 45)",  // terracotta
  cloud: "oklch(0.65 0.08 160)",         // sage green
  developer: "oklch(0.42 0.04 55)",      // warm dark brown
  design: "oklch(0.72 0.10 25)",         // warm rose
  other: "oklch(0.80 0.03 80)",          // warm light tan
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
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="text-sm font-medium text-foreground">{data.name}</p>
          <p className="mt-1 text-lg font-bold text-foreground">
            ¥{data.value.toFixed(2)}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">{percentage}%</p>
        </div>
      );
    }
    return null;
  };

  const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <ul className="mt-4 grid gap-2 text-sm">
        {payload.map((entry: any, index: number) => (
          <li key={`legend-${index}`} className="flex items-center gap-2">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="flex-1 text-muted-foreground">{entry.value}</span>
            <span className="font-medium tabular-nums text-foreground">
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
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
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
