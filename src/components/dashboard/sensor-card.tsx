import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SensorCardProps {
  label: string;
  value: number | string | undefined;
  unit: string;
  status: string;
  color: string;
}

const colorMap: Record<string, string> = {
  "text-emerald-500": "bg-emerald-500",
  "text-yellow-500": "bg-yellow-500",
  "text-orange-500": "bg-orange-500",
  "text-red-500": "bg-red-500",
  "text-purple-600": "bg-purple-600",
  "text-rose-900": "bg-rose-900",
  "text-zinc-400": "bg-zinc-400", 
};

export function SensorCard({
  label,
  value,
  unit,
  status,
  color,
}: SensorCardProps) {
  const dotColor = colorMap[color] || "bg-zinc-200";

  return (
    <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-zinc-900 h-full min-h-[150px]">
      <CardContent className="px-5 flex-1 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-bold text-zinc-500 uppercase">
            {label}
          </span>
          <div className={cn("h-3 w-3 rounded-full shadow-sm", dotColor)}></div>
        </div>
        
        <div className="flex items-baseline gap-1 my-2">
          <h3 className="text-3xl font-bold text-zinc-800 dark:text-zinc-100">
            {value ?? "--"}
          </h3>
          <span className="text-xs text-zinc-400 font-medium">{unit}</span>
        </div>
        
        <p className={cn("mt-auto text-xs font-bold uppercase tracking-tight", color)}>
          {status}
        </p>
      </CardContent>
    </Card>
  );
}