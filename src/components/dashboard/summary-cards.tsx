import { Card, CardContent } from "@/components/ui/card";
import type { SensorData } from "@/lib/mqtt";
import {
  LineChart,
  MapPin,
  ShieldAlert,
  Smile,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

interface SummaryCardsProps {
  data?: SensorData;
}

export function SummaryCards({ data }: SummaryCardsProps) {
  const qualityIndex = data?.aqi ?? 0;

  const criticalStatuses = [
    "Não Saudável (Sensíveis)",
    "Pouco Saudável",
    "Muito Pouco Saudável",
    "Perigosa"
  ];

  const isCritical = data?.status ? criticalStatuses.includes(data.status) : false;
  const alertsCount = isCritical ? 1 : 0;
  const onlineCount = data ? 1 : 0;

  const getStatusColor = (status: string | undefined) => {
    if (status === "Boa") return "text-emerald-600";
    if (status === "Moderada") return "text-yellow-600";
    if (status === "Não Saudável (Sensíveis)") return "text-orange-600";
    return "text-red-600"; 
  };

  const statusColor = getStatusColor(data?.status);

  return (
    <div className="space-y-6">
      <h2 className="text-lg font-bold text-zinc-800 dark:text-zinc-100">
        Resumo
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <Card className="border-none shadow-sm bg-white dark:bg-zinc-900">
          <CardContent className="flex flex-col justify-between px-6 h-full">
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="text-xs font-medium text-zinc-500">
                  Índice AQI
                </p>
                <h3 className="text-3xl font-bold mt-2 text-zinc-800 dark:text-zinc-100">
                  {qualityIndex}
                </h3>
              </div>
              <div className="h-12 w-12 shrink-0 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400">
                <LineChart className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="mr-1 h-3 w-3" /> Qualidade do Ar
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white dark:bg-zinc-900">
          <CardContent className="flex flex-col justify-between px-6 h-full">
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="text-xs font-medium text-zinc-500">
                  Monitoramento
                </p>
                <h3 className="text-xl font-bold mt-2 leading-tight text-zinc-800 dark:text-zinc-100">
                  Lab. Wokwi
                </h3>
              </div>
              <div className="h-12 w-12 shrink-0 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 dark:bg-orange-900/20 dark:text-orange-400">
                <MapPin className="h-5 w-5" />
              </div>
            </div>
            <div
              className={`mt-4 flex items-center text-xs font-medium ${statusColor}`}
            >
              <TrendingDown className="mr-1 h-3 w-3" /> Status:{" "}
              {data?.status || "--"}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white dark:bg-zinc-900">
          <CardContent className="flex flex-col justify-between px-6 h-full">
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="text-xs font-medium text-zinc-500">Alertas</p>
                <h3 className="text-3xl font-bold mt-2 text-zinc-800 dark:text-zinc-100">
                  {alertsCount}
                </h3>
              </div>
              <div
                className={`h-12 w-12 shrink-0 rounded-2xl flex items-center justify-center ${alertsCount > 0 ? "bg-red-50 text-red-500 dark:bg-red-900/20 dark:text-red-400" : "bg-zinc-100 text-zinc-400 dark:bg-zinc-800"}`}
              >
                <ShieldAlert className="h-6 w-6" />
              </div>
            </div>
            <p
              className={`mt-4 text-xs font-medium ${alertsCount > 0 ? "text-red-500" : "text-zinc-400"}`}
            >
              {alertsCount > 0 ? "Atenção necessária" : "Sistema estável"}
            </p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white dark:bg-zinc-900">
          <CardContent className="flex flex-col justify-between px-6 h-full">
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="text-xs font-medium text-zinc-500">Online</p>
                <h3 className="text-3xl font-bold mt-2 text-zinc-800 dark:text-zinc-100">
                  {onlineCount}
                </h3>
              </div>
              <div className="h-12 w-12 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400">
                <Smile className="h-6 w-6" />
              </div>
            </div>
            <p className="mt-4 text-xs font-medium text-zinc-400 dark:text-zinc-500">
              Conexão ativa
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}