import { Card, CardContent } from "@/components/ui/card";
import {
  LineChart,
  MapPin,
  ShieldAlert,
  Smile,
  TrendingDown,
  TrendingUp,
} from "lucide-react";

export function SummaryCards() {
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
                  Média do dia
                </p>
                <h3 className="text-3xl font-bold mt-2 text-zinc-800 dark:text-zinc-100">
                  42
                </h3>
              </div>
              <div className="h-12 w-12 shrink-0 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400">
                <LineChart className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs font-medium text-emerald-600 dark:text-emerald-400">
              <TrendingUp className="mr-1 h-3 w-3" /> Índice de Qualidade
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white dark:bg-zinc-900">
          <CardContent className="flex flex-col justify-between px-6 h-full">
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="text-xs font-medium text-zinc-500">Pior região</p>
                <h3 className="text-xl font-bold mt-2 leading-tight text-zinc-800 dark:text-zinc-100">
                  Centro
                </h3>
              </div>
              <div className="h-12 w-12 shrink-0 rounded-full bg-orange-50 flex items-center justify-center text-orange-500 dark:bg-orange-900/20 dark:text-orange-400">
                <MapPin className="h-5 w-5" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-xs font-medium text-red-500">
              <TrendingDown className="mr-1 h-3 w-3" /> AQI 70 - Moderado
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white dark:bg-zinc-900">
          <CardContent className="flex flex-col justify-between px-6 h-full">
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="text-xs font-medium text-zinc-500">Alertas</p>
                <h3 className="text-3xl font-bold mt-2 text-zinc-800 dark:text-zinc-100">
                  3
                </h3>
              </div>
              <div className="h-12 w-12 shrink-0 rounded-2xl bg-red-50 flex items-center justify-center text-red-500 dark:bg-red-900/20 dark:text-red-400">
                <ShieldAlert className="h-6 w-6" />
              </div>
            </div>
            <p className="mt-4 text-xs font-medium text-red-500">
              Precisa de atenção
            </p>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm bg-white dark:bg-zinc-900">
          <CardContent className="flex flex-col justify-between px-6 h-full">
            <div className="flex justify-between items-start gap-2">
              <div>
                <p className="text-xs font-medium text-zinc-500">
                  Sensores Online
                </p>
                <h3 className="text-3xl font-bold mt-2 text-zinc-800 dark:text-zinc-100">
                  3
                </h3>
              </div>
              <div className="h-12 w-12 shrink-0 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400">
                <Smile className="h-6 w-6" />
              </div>
            </div>
            <p className="mt-4 text-xs font-medium text-zinc-400 dark:text-zinc-500">
              Todos em funcionamento
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
