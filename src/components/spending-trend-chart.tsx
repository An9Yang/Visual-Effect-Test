import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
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
        <div className="rounded-xl border border-border bg-card p-3 card-shadow-hover">
          <p className="text-xs font-medium text-muted-foreground">
            {payload[0].payload.month}
          </p>
          <p
            className="mt-1 text-lg font-bold"
            style={{ color: "#5B4FCF" }}
          >
            ¥{payload[0].value.toFixed(2)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
        <defs>
          <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#5B4FCF" stopOpacity={0.12} />
            <stop offset="95%" stopColor="#5B4FCF" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="rgba(91,79,207,0.08)"
          vertical={false}
        />
        <XAxis
          dataKey="month"
          stroke="rgba(91,79,207,0.25)"
          tick={{ fill: "#6B6891", fontSize: 12 }}
          axisLine={false}
          tickLine={false}
        />
        <YAxis
          stroke="rgba(91,79,207,0.25)"
          tick={{ fill: "#6B6891", fontSize: 12 }}
          tickFormatter={(value) => `¥${value}`}
          axisLine={false}
          tickLine={false}
          width={56}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="amount"
          stroke="#5B4FCF"
          strokeWidth={2.5}
          fill="url(#colorAmount)"
          dot={{ fill: "#5B4FCF", r: 4, strokeWidth: 2, stroke: "#fff" }}
          activeDot={{ r: 6, fill: "#5B4FCF", stroke: "#fff", strokeWidth: 2 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
