import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface ChartDataPoint {
    time: string;
    aqi: number;
}

interface AlertsChartProps {
    data: ChartDataPoint[];
}

export function AlertsChart({ data }: AlertsChartProps) {
  // Se não houver dados, mostramos um estado vazio ou placeholder
  const hasData = data && data.length > 0;
  const currentAQI = hasData ? data[data.length - 1].aqi : 0;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-100">
        Tendência AQI (Tempo Real)
      </h2>
      <Card className="border-none shadow-sm bg-white dark:bg-zinc-900 overflow-hidden">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/30">
                <div className="h-2.5 w-2.5 rounded-full bg-orange-500" />
              </div>
              <CardTitle className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Variação do Índice
              </CardTitle>
            </div>
            <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
              Atual: {currentAQI}
            </span>
          </div>
        </CardHeader>

        <CardContent className="p-0 pb-2">
          <div className="h-[220px] w-full p-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={data}
                margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid vertical={false} strokeDasharray="4 4" stroke="#e4e4e7" strokeOpacity={0.4} />

                <XAxis 
                    dataKey="time" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: "#a1a1aa" }}
                    interval="preserveStartEnd"
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 10, fill: "#a1a1aa" }}
                  domain={[0, 500]} // AQI Scale
                />

                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "none",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    fontSize: "12px",
                  }}
                  itemStyle={{ color: "#ea580c", fontWeight: "bold" }}
                />

                <Area
                  type="monotone"
                  dataKey="aqi"
                  stroke="#f97316"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorAqi)"
                  isAnimationActive={false} // Desativa animação para performance em real-time
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}