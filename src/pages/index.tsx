import { AlertsChart } from "@/components/dashboard/alert-charts";
import { SensorCard } from "@/components/dashboard/sensor-card";
import { SummaryCards } from "@/components/dashboard/summary-cards";
import { WelcomeBanner } from "@/components/dashboard/wellcome-banner";
import { Card, CardContent } from "@/components/ui/card";
import { useNotification } from "@/contexts/notification-context";
import { DashboardLayout } from "@/layouts/dashboard-layout";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { format } from "date-fns";
import { useEffect, useRef, useState } from "react";

interface SensorData {
  aqi: number;
  pm25: number;
  pm10: number;
  co2: number;
  o3: number;
  temp: number;
}

const getAqiInfo = (aqi: number | undefined) => {
    if (aqi === undefined) return { status: "Aguardando...", color: "text-zinc-400" };
    if (aqi <= 50) return { status: "Boa", color: "text-emerald-500" };
    if (aqi <= 100) return { status: "Moderada", color: "text-yellow-500" };
    if (aqi <= 150) return { status: "Não Saudável (Sensíveis)", color: "text-orange-500" };
    if (aqi <= 200) return { status: "Pouco Saudável", color: "text-red-500" };
    if (aqi <= 300) return { status: "Muito Pouco Saudável", color: "text-purple-600" };
    return { status: "Perigosa", color: "text-rose-900" };
};

const fetchSensorData = async (): Promise<SensorData> => {
  const { data } = await axios.get("/api/sensor/route");
  return data;
};

export default function Home() {
  const { addNotification } = useNotification(); 
  const [chartHistory, setChartHistory] = useState<{time: string, aqi: number}[]>([]);
  
  const prevStatusRef = useRef<string>("Aguardando...");

  const { data } = useQuery({
    queryKey: ["sensorData"],
    queryFn: fetchSensorData,
    refetchInterval: 2000,
  });

  const aqiConfig = getAqiInfo(data?.aqi);

  useEffect(() => {
    if (!data) return;

    const currentStatus = aqiConfig.status;
    const prevStatus = prevStatusRef.current;

    if (currentStatus !== prevStatus && prevStatus !== "Aguardando...") {
        let type: "info" | "warning" | "alert" | "success" = "info";
        
        if (currentStatus === "Boa") type = "success";
        else if (currentStatus === "Moderada") type = "warning";
        else type = "alert";

        addNotification(
            "Mudança na Qualidade do Ar", 
            `O nível mudou de ${prevStatus} para ${currentStatus} (AQI: ${data.aqi})`, 
            type
        );
    }
    prevStatusRef.current = currentStatus;

    setChartHistory(prev => {
        const newPoint = { 
            time: format(new Date(), "HH:mm:ss"), 
            aqi: data.aqi 
        };
        const newHistory = [...prev, newPoint];
        if (newHistory.length > 20) newHistory.shift();
        return newHistory;
    });

  }, [data, aqiConfig.status, addNotification, data?.aqi]); 

  return (
    <DashboardLayout>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <WelcomeBanner temp={data?.temp} />

           <div className="flex items-center justify-between">
             <h2 className="text-xl font-bold text-zinc-800 dark:text-zinc-100">
               Monitoramento em Tempo Real
             </h2>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <Card className="border-none shadow-md bg-white dark:bg-zinc-900 border-l-4">
               <CardContent className="p-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-zinc-500 uppercase">Índice de Qualidade do Ar (AQI)</p>
                    <h1 className={`text-5xl font-extrabold mt-2 ${aqiConfig.color}`}>
                      {data?.aqi ?? "--"}
                    </h1>
                    <p className={`mt-2 text-lg font-bold ${aqiConfig.color}`}>
                      {aqiConfig.status}
                    </p>
                  </div>
                  <div className={`h-24 w-24 rounded-full border-8 flex items-center justify-center bg-zinc-50 dark:bg-zinc-800 ${aqiConfig.color.replace("text-", "border-")}`}>
                     <span className="text-3xl font-bold">AQI</span>
                  </div>
               </CardContent>
            </Card>
          </div>
          
           <h3 className="text-md font-semibold text-zinc-500 mt-4">Poluentes Individuais</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
             <SensorCard label="PM2.5" value={data?.pm25} unit="µg/m³" status={aqiConfig.status} color={aqiConfig.color} />
             <SensorCard label="PM10" value={data?.pm10} unit="µg/m³" status={aqiConfig.status} color={aqiConfig.color} />
             <SensorCard label="CO₂" value={data?.co2} unit="ppm" status={aqiConfig.status} color={aqiConfig.color} />
             <SensorCard label="O₃" value={data?.o3} unit="µg/m³" status={aqiConfig.status} color={aqiConfig.color} />
          </div>
        </div>

        <div className="space-y-6 bg-muted/50 p-4 rounded-2xl dark:bg-zinc-900/50">
          <SummaryCards data={data ? { ...data, status: aqiConfig.status } : undefined} />
          
          <AlertsChart data={chartHistory} />
        </div>
      </div>
    </DashboardLayout>
  );
}