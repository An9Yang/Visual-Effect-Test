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

const EMERALD = "oklch(0.62 0.20 145)";

export function SpendingTrendChart({ data }: SpendingTrendChartProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border border-border bg-card p-3">
          <p className="text-sm font-medium text-foreground">
            {payload[0].payload.month}
          </p>
          <p className="mt-1 text-lg font-extrabold text-foreground">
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
        <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.93 0 0)" />
        <XAxis
          dataKey="month"
          stroke="oklch(0.55 0 0)"
          style={{ fontSize: "12px" }}
        />
        <YAxis
          stroke="oklch(0.55 0 0)"
          style={{ fontSize: "12px" }}
          tickFormatter={(value) => `¥${value}`}
        />
        <Tooltip content={<CustomTooltip />} />
        <Line
          type="monotone"
          dataKey="amount"
          stroke={EMERALD}
          strokeWidth={2.5}
          dot={{ fill: EMERALD, r: 3.5, strokeWidth: 0 }}
          activeDot={{ r: 5.5, strokeWidth: 0 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
