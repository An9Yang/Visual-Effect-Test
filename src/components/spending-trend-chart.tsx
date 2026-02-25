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

const WARM_AMBER = "oklch(0.72 0.14 80)";

export function SpendingTrendChart({ data }: SpendingTrendChartProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="text-sm font-medium text-foreground">
            {payload[0].payload.month}
          </p>
          <p className="mt-1 text-lg font-bold text-foreground">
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
        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.915 0.006 80)" />
        <XAxis
          dataKey="month"
          stroke="oklch(0.55 0.02 60)"
          style={{ fontSize: "12px" }}
        />
        <YAxis
          stroke="oklch(0.55 0.02 60)"
          style={{ fontSize: "12px" }}
          tickFormatter={(value) => `¥${value}`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="amount"
          stroke={WARM_AMBER}
          strokeWidth={2.5}
          dot={{ fill: WARM_AMBER, r: 3.5, strokeWidth: 0 }}
          activeDot={{ r: 5.5, strokeWidth: 0, fill: WARM_AMBER }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
