import { AlertsChart } from "@/components/dashboard/alert-charts";
import { SensorCard } from "@/components/dashboard/sensor-card";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { WelcomeBanner } from "@/components/dashboard/wellcome-banner";
import { Card, CardContent } from "@/components/ui/card";
import { DashboardLayout } from "@/layouts/dashboard-layout";
import { useQuery } from "@tanstack/react-query";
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
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        pm25: 35,
        pm10: 52,
        co2: 420,
        o3: 78,
        temp: 28,
        status: "Moderado",
      });
    }, 1000);
  });
};

const useSensorData = () => {
  return useQuery({
    queryKey: ["sensorData"],
    queryFn: fetchSensorData,
    refetchInterval: 2000,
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
              status={data?.status || "Moderado"}
              color={data?.status === "Bom" ? "bg-green-400" : "bg-red-400"}
            />
            <SensorCard
              label="O₃"
              value={data?.o3}
              unit="µg/m³"
              status="Ruim"
              color="bg-red-400"
            />
          </div>

          <Card className=" flex flex-1 border-none shadow-sm bg-white dark:bg-zinc-900">
            <CardContent className="flex h-full items-center justify-center p-6 text-zinc-400">
              <div className="text-center">
                <MapPin className="mx-auto h-10 w-10 mb-2 opacity-50" />
                <p>Mapa de Monitoramento (Placeholder)</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6 bg-muted p-4 rounded-2xl">
          <SummaryCards />
          <AlertsChart />
        </div>
      </div>
    </DashboardLayout>
  );
}
