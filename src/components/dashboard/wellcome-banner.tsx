import { Cloud, Thermometer } from "lucide-react";
import Image from "next/image";

interface WelcomeBannerProps {
  temp: number | undefined;
}

export function WelcomeBanner({ temp }: WelcomeBannerProps) {
  return (
    <div className="relative overflow-hidden rounded-3xl bg-orange-100 dark:bg-orange-900/20 shadow-sm transition-all">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -right-10 -top-20 h-64 w-64 rounded-full bg-orange-200/60 blur-3xl dark:bg-orange-500/10"></div>
        <div className="absolute right-0 bottom-0 h-48 w-96 rounded-full bg-orange-200/40 blur-2xl dark:bg-orange-500/10 translate-y-1/4"></div>
      </div>

      <div className="relative z-10 flex flex-col justify-between p-6 md:flex-row md:items-center">
        <div className="space-y-4 max-w-lg z-20">
          <div>
            <h1 className="text-3xl font-bold text-orange-900 dark:text-orange-100 tracking-tight">
              Olá, Itapajé
            </h1>
            <p className="mt-2 w-2/3 text-md leading-relaxed text-orange-800/90 dark:text-orange-200/80 font-medium">
              Boa tarde! Qualidade do ar moderada, evite atividades intensas ao
              ar livre.
            </p>
          </div>

          <div className="flex flex-col pt-2">
            <div className="flex items-center gap-2 rounded-full py-1.5 backdrop-blur-sm">
              <Thermometer className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              <span className="text-2xl font-semibold text-orange-950 dark:text-orange-50">
                {temp ?? "--"}°C
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-full py-1.5 backdrop-blur-sm">
              <Cloud className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              <span className="text-sm font-medium text-orange-900 dark:text-orange-200">
                Céu Amarelado
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 md:mt-12 md:absolute md:right-0 md:bottom-0 flex justify-center items-end pointer-events-none">
          <Image
            src="/hero.svg"
            alt="Ilustração de qualidade do ar"
            width={400}
            height={300}
            priority
            className="w-full max-w-[280px] md:max-w-[340px] h-auto object-contain drop-shadow-sm transform transition-transform hover:scale-105 duration-700"
          />
        </div>
      </div>
    </div>
  );
}
