import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SensorCardProps {
  label: string;
  value: number | string | undefined;
  unit: string;
  status: string;
  color: string; 
}

export function SensorCard({
  label,
  value,
  unit,
  status,
  color,
}: SensorCardProps) {
  return (
    <Card className="border-none shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-zinc-900 h-full min-h-[150px]">
      <CardContent className="px-5 flex-1 flex flex-col justify-between">
        <div className="flex justify-between items-start mb-2">
          <span className="text-xs font-bold text-zinc-500 uppercase">
            {label}
          </span>
          <div className={cn("h-3 w-3 rounded-full shadow-sm", color.replace("text-", "bg-"))}></div>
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