import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { subscriptionCategoryLabels } from "@/types/subscription";

interface CategoryPieChartProps {
  data: Record<string, number>;
}

const COLORS: Record<string, string> = {
  productivity: "#5B4FCF",   // violet
  entertainment: "#EA580C",  // orange
  cloud: "#0891B2",          // cyan
  developer: "#7C3AED",      // purple
  design: "#DB2777",         // pink
  other: "#64748B",          // slate
};

const COLOR_LABELS: Record<string, string> = {
  productivity: "bg-[#5B4FCF]",
  entertainment: "bg-[#EA580C]",
  cloud: "bg-[#0891B2]",
  developer: "bg-[#7C3AED]",
  design: "bg-[#DB2777]",
  other: "bg-[#64748B]",
};

export function CategoryPieChart({ data }: CategoryPieChartProps) {
  const chartData = Object.entries(data).map(([category, value]) => ({
    name:
      subscriptionCategoryLabels[
        category as keyof typeof subscriptionCategoryLabels
      ] || category,
    value: Number(value.toFixed(2)),
    category,
  }));

  const total = chartData.reduce((sum, item) => sum + item.value, 0);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0];
      const percentage = ((item.value / total) * 100).toFixed(1);
      return (
        <div className="rounded-xl border border-border bg-card p-3 card-shadow-hover">
          <p className="text-xs font-medium text-muted-foreground">
            {item.name}
          </p>
          <p className="mt-1 text-lg font-bold" style={{ color: item.payload.fill }}>
            ¥{item.value.toFixed(2)}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">{percentage}% 占比</p>
        </div>
      );
    }
    return null;
  };

  if (chartData.length === 0) {
    return (
      <div className="flex h-[300px] items-center justify-center text-sm text-muted-foreground">
        暂无分类数据
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={55}
            outerRadius={85}
            paddingAngle={3}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={COLORS[entry.category] || COLORS.other}
                stroke="transparent"
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="space-y-2.5">
        {chartData.map((entry, index) => {
          const percentage = ((entry.value / total) * 100).toFixed(1);
          const color = COLORS[entry.category] || COLORS.other;
          return (
            <div key={index} className="flex items-center gap-2.5">
              <div
                className="h-2.5 w-2.5 flex-shrink-0 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="flex-1 text-sm text-muted-foreground">
                {entry.name}
              </span>
              <span className="text-xs text-muted-foreground">{percentage}%</span>
              <span className="min-w-[60px] text-right text-sm font-semibold text-foreground">
                ¥{entry.value.toFixed(2)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
