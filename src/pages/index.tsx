import { AlertsChart } from "@/components/dashboard/alert-charts";
import { SensorCard } from "@/components/dashboard/sensor-card";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { WelcomeBanner } from "@/components/dashboard/wellcome-banner";
import { Card, CardContent } from "@/components/ui/card";
import { DashboardLayout } from "@/layouts/dashboard-layout";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { MapPin } from "lucide-react";

interface SensorData {
  pm25: number;
  pm10: number;
  co2: number;
  o3: number;
  temp: number;
  status: string;
}

const fetchSensorData = async (): Promise<SensorData> => {
  const { data } = await axios.get("/api/sensor/route");
  return data;
};

const useSensorData = () => {
  return useQuery({
    queryKey: ["sensorData"],
    queryFn: fetchSensorData,
    refetchInterval: 2000,
    initialData: {
      pm25: 0,
      pm10: 0,
      co2: 0,
      o3: 0,
      temp: 0,
      status: "Carregando...",
    },
  });
};

export default function Home() {
  const { data } = useSensorData();

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <WelcomeBanner temp={data?.temp} />

          <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">
            Indicadores
          </h2>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SensorCard
              label="PM2.5"
              value={data?.pm25}
              unit="µg/m³"
              status="Moderado"
              color="bg-yellow-400"
            />
            <SensorCard
              label="PM10"
              value={data?.pm10}
              unit="µg/m³"
              status="Moderado"
              color="bg-yellow-400"
            />
            <SensorCard
              label="CO₂"
              value={data?.co2}
              unit="ppm"
              status={data?.status || "Aguardando..."}
              color={
                data?.status === "Bom"
                  ? "bg-green-400"
                  : data?.status === "Ruim" || data?.status === "Péssimo"
                    ? "bg-red-400"
                    : "bg-yellow-400"
              }
            />
            <SensorCard
              label="O₃"
              value={data?.o3}
              unit="µg/m³"
              status="Ruim"
              color="bg-red-400"
            />
          </div>

          <Card className="flex flex-1 border-none shadow-sm bg-white dark:bg-zinc-900 min-h-[300px]">
            <CardContent className="flex h-full items-center justify-center p-6 text-zinc-400">
              <div className="text-center">
                <MapPin className="mx-auto h-10 w-10 mb-2 opacity-50" />
                <p>Mapa de Monitoramento (Placeholder)</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6 bg-muted/50 p-4 rounded-2xl dark:bg-zinc-900/50">
          <SummaryCards data={data} />
          <AlertsChart />
        </div>
      </div>
    </DashboardLayout>
  );
}
