/**
 * 分类占比饼图组件
 * 
 * 展示不同服务分类的支出占比
 * 
 * Props:
 * - data: 按分类统计的支出数据
 * 
 * 特性：
 * - 响应式设计
 * - 丰富的配色方案
 * - 交互式 tooltip
 * - 图例说明
 */

import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { subscriptionCategoryLabels } from "@/types/subscription";

interface CategoryPieChartProps {
  data: Record<string, number>;
}

// Notion 风格的配色方案
const COLORS: Record<string, string> = {
  productivity: "oklch(0.55 0.15 255)", // 蓝色
  entertainment: "oklch(0.65 0.15 30)", // 橙色
  cloud: "oklch(0.6 0.15 150)", // 绿色
  developer: "oklch(0.5 0.15 285)", // 紫色
  design: "oklch(0.7 0.15 330)", // 粉色
  other: "oklch(0.65 0.05 210)", // 灰蓝色
};

export function CategoryPieChart({ data }: CategoryPieChartProps) {
  // 转换数据格式
  const chartData = Object.entries(data).map(([category, value]) => ({
    name: subscriptionCategoryLabels[category as keyof typeof subscriptionCategoryLabels] || category,
    value: Number(value.toFixed(2)),
    category,
  }));

  // 自定义 Tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0];
      const total = chartData.reduce((sum, item) => sum + item.value, 0);
      const percentage = ((data.value / total) * 100).toFixed(1);
      
      return (
        <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
          <p className="text-sm font-medium text-foreground">{data.name}</p>
          <p className="mt-1 text-lg font-semibold text-primary">
            ¥{data.value.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{percentage}%</p>
        </div>
      );
    }
    return null;
  };

  // 自定义图例
  const renderLegend = (props: any) => {
    const { payload } = props;
    return (
      <ul className="mt-4 grid gap-2 text-sm">
        {payload.map((entry: any, index: number) => (
          <li key={`legend-${index}`} className="flex items-center gap-2">
            <span
              className="h-3 w-3 rounded-sm"
              style={{ backgroundColor: entry.color }}
            />
            <span className="flex-1 text-muted-foreground">{entry.value}</span>
            <span className="font-medium text-foreground">
              ¥{chartData[index]?.value.toFixed(2)}
            </span>
          </li>
        ))}
      </ul>
    );
  };

  if (chartData.length === 0) {
    return (
      <div className="flex h-[300px] items-center justify-center text-muted-foreground">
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
