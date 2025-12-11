import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis, // Importando YAxis
} from "recharts";

// Dados para os 12 meses
const chartData = [
  { month: "Jan", value: 25 },
  { month: "Feb", value: 35 },
  { month: "Mar", value: 30 },
  { month: "Apr", value: 45 },
  { month: "May", value: 55 },
  { month: "Jun", value: 60 },
  { month: "Jul", value: 85 }, // Pico simulado
  { month: "Aug", value: 55 },
  { month: "Sep", value: 45 },
  { month: "Oct", value: 40 },
  { month: "Nov", value: 35 },
  { month: "Dec", value: 30 },
];

export function AlertsChart() {
  return (
    <div className="space-y-4">
      <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-100">
        Alertas
      </h2>
      <Card className="border-none shadow-sm bg-white dark:bg-zinc-900 overflow-hidden">
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-5 w-5 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900/30">
                <div className="h-2.5 w-2.5 rounded-full bg-orange-500" />
              </div>
              <CardTitle className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Frequência de Alerta
              </CardTitle>
            </div>
            <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400">
              73% Total
            </span>
          </div>
        </CardHeader>

        <CardContent className="p-0 pb-2">
          <div className="h-[220px] w-full p-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  vertical={false}
                  strokeDasharray="4 4"
                  stroke="#e4e4e7"
                  strokeOpacity={0.4}
                />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#a1a1aa" }}
                  tickMargin={10}
                  interval="preserveStartEnd"
                />

                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: "#a1a1aa" }}
                  tickFormatter={(value) => `${value}%`}
                  domain={[0, 100]}
                  width={35}
                />

                <Tooltip
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    fontSize: "12px",
                    padding: "8px 12px",
                  }}
                  itemStyle={{ color: "#ea580c", fontWeight: "bold" }}
                  formatter={(value) => [`${value}%`, "Frequência"]}
                  cursor={{
                    stroke: "#f97316",
                    strokeWidth: 1,
                    strokeDasharray: "4 4",
                  }}
                />

                <ReferenceLine
                  x="Jul"
                  stroke="#f97316"
                  strokeDasharray="3 3"
                  strokeOpacity={0.5}
                />

                <ReferenceDot
                  x="Jul"
                  y={85}
                  r={5}
                  fill="#f97316"
                  stroke="white"
                  strokeWidth={3}
                />

                <Area
                  type="natural"
                  dataKey="value"
                  stroke="#f97316"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorValue)"
                  activeDot={{
                    r: 6,
                    fill: "#f97316",
                    stroke: "white",
                    strokeWidth: 4,
                  }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
