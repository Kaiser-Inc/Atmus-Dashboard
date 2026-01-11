import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface AqiCardProps {
  aqi: number | undefined;
  status: string;
  color: string;
}

const borderMap: Record<string, string> = {
  "text-emerald-500": "border-emerald-500",
  "text-yellow-500": "border-yellow-500",
  "text-orange-500": "border-orange-500",
  "text-red-500": "border-red-500",
  "text-purple-600": "border-purple-600",
  "text-rose-900": "border-rose-900",
  "text-zinc-400": "border-zinc-400",
};

export function AqiCard({ aqi, status, color }: AqiCardProps) {
  const borderColor = borderMap[color] || "border-zinc-200";

  return (
    <Card className="border-none shadow-md bg-white dark:bg-zinc-900 border-l-4">
      <CardContent className="p-6 flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-zinc-500 uppercase">
            Índice de Qualidade do Ar (AQI)
          </p>
          <h1 className={cn("text-5xl font-extrabold mt-2", color)}>
            {aqi ?? "--"}
          </h1>
          <p className={cn("mt-2 text-lg font-bold", color)}>
            {status}
          </p>
        </div>
        
        <div
          className={cn(
            "h-24 w-24 rounded-full border-8 flex items-center justify-center bg-zinc-50 dark:bg-zinc-800 transition-colors",
            borderColor
          )}
        >
          <span className="text-3xl font-bold text-zinc-700 dark:text-zinc-300">AQI</span>
        </div>
      </CardContent>
    </Card>
  );
}