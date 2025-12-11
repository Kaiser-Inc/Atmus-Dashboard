import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SensorCardProps {
  label: string;
  value: number | string | undefined;
  unit: string;
  status: "Bom" | "Moderado" | "Ruim" | "Muito Ruim" | "Péssimo" | string;
  color: string;
}

export function SensorCard({
  label,
  value,
  unit,
  status,
  color,
}: SensorCardProps) {
  const statusColor =
    status === "Ruim" || status === "Muito Ruim" || status === "Péssimo"
      ? "text-red-500"
      : status === "Bom"
        ? "text-green-500"
        : "text-yellow-600";

  return (
    <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-zinc-900">
      <CardContent className="px-5">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-bold text-zinc-500 uppercase">
            {label}
          </span>
          <div className={cn("h-2.5 w-2.5 rounded-full", color)}></div>
        </div>
        <div className="flex items-baseline gap-1">
          <h3 className="text-3xl font-bold text-zinc-800 dark:text-zinc-100">
            {value ?? "--"}
          </h3>
          <span className="text-xs text-zinc-400 font-medium">{unit}</span>
        </div>
        <p className={cn("mt-2 text-xs font-medium", statusColor)}>{status}</p>
      </CardContent>
    </Card>
  );
}
