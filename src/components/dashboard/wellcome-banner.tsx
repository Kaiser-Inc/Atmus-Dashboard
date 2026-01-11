import { Cloud, Thermometer, Wind } from "lucide-react";
import Image from "next/image";
import { useMemo } from "react";

interface WelcomeBannerProps {
  temp: number | undefined;
  status: string | undefined; // Nova prop
}

export function WelcomeBanner({ temp, status = "Aguardando..." }: WelcomeBannerProps) {
  
  // Lógica para determinar cores e mensagens baseadas no status
  const theme = useMemo(() => {
    switch (status) {
      case "Boa":
        return {
          wrapper: "bg-emerald-100 dark:bg-emerald-900/20",
          blob: "bg-emerald-200/60 dark:bg-emerald-500/10",
          title: "text-emerald-900 dark:text-emerald-100",
          text: "text-emerald-800/90 dark:text-emerald-200/80",
          iconColor: "text-emerald-600 dark:text-emerald-400",
          valueColor: "text-emerald-950 dark:text-emerald-50",
          message: "O ar está limpo! Ótimo momento para atividades ao ar livre.",
          cloudText: "Céu Limpo"
        };
      case "Moderada":
        return {
          wrapper: "bg-yellow-100 dark:bg-yellow-900/20",
          blob: "bg-yellow-200/60 dark:bg-yellow-500/10",
          title: "text-yellow-900 dark:text-yellow-100",
          text: "text-yellow-800/90 dark:text-yellow-200/80",
          iconColor: "text-yellow-600 dark:text-yellow-400",
          valueColor: "text-yellow-950 dark:text-yellow-50",
          message: "Qualidade aceitável. Pessoas sensíveis devem observar sintomas.",
          cloudText: "Céu Nublado"
        };
      case "Não Saudável (Sensíveis)":
        return {
          wrapper: "bg-orange-100 dark:bg-orange-900/20",
          blob: "bg-orange-200/60 dark:bg-orange-500/10",
          title: "text-orange-900 dark:text-orange-100",
          text: "text-orange-800/90 dark:text-orange-200/80",
          iconColor: "text-orange-600 dark:text-orange-400",
          valueColor: "text-orange-950 dark:text-orange-50",
          message: "Grupos sensíveis devem reduzir atividades intensas ao ar livre.",
          cloudText: "Céu Amarelado"
        };
      case "Pouco Saudável":
        return {
          wrapper: "bg-red-100 dark:bg-red-900/20",
          blob: "bg-red-200/60 dark:bg-red-500/10",
          title: "text-red-900 dark:text-red-100",
          text: "text-red-800/90 dark:text-red-200/80",
          iconColor: "text-red-600 dark:text-red-400",
          valueColor: "text-red-950 dark:text-red-50",
          message: "Evite atividades físicas prolongadas ao ar livre.",
          cloudText: "Céu Avermelhado"
        };
      case "Muito Pouco Saudável":
      case "Perigosa":
        return {
          wrapper: "bg-purple-100 dark:bg-purple-900/20",
          blob: "bg-purple-200/60 dark:bg-purple-500/10",
          title: "text-purple-900 dark:text-purple-100",
          text: "text-purple-800/90 dark:text-purple-200/80",
          iconColor: "text-purple-600 dark:text-purple-400",
          valueColor: "text-purple-950 dark:text-purple-50",
          message: "Alerta de saúde: Risco alto. Evite sair de casa.",
          cloudText: "Céu Denso"
        };
      default: // Aguardando...
        return {
          wrapper: "bg-zinc-100 dark:bg-zinc-800/50",
          blob: "bg-zinc-200/60 dark:bg-zinc-500/10",
          title: "text-zinc-900 dark:text-zinc-100",
          text: "text-zinc-600 dark:text-zinc-400",
          iconColor: "text-zinc-500",
          valueColor: "text-zinc-700 dark:text-zinc-300",
          message: "Aguardando dados dos sensores...",
          cloudText: "--"
        };
    }
  }, [status]);

  return (
    <div className={`relative overflow-hidden rounded-3xl shadow-sm transition-all duration-500 ${theme.wrapper}`}>
      <div className="absolute inset-0 pointer-events-none">
        <div className={`absolute -right-10 -top-20 h-64 w-64 rounded-full blur-3xl transition-colors duration-500 ${theme.blob}`}></div>
        <div className={`absolute right-0 bottom-0 h-48 w-96 rounded-full blur-2xl translate-y-1/4 transition-colors duration-500 ${theme.blob}`}></div>
      </div>

      <div className="relative z-10 flex flex-col justify-between p-6 md:flex-row md:items-center">
        <div className="space-y-4 max-w-lg z-20">
          <div>
            <h1 className={`text-3xl font-bold tracking-tight transition-colors duration-500 ${theme.title}`}>
              Olá, Itapajé
            </h1>
            <p className={`mt-2 w-2/3 text-md leading-relaxed font-medium transition-colors duration-500 ${theme.text}`}>
              {theme.message}
            </p>
          </div>

          <div className="flex flex-col pt-2 gap-2 sm:flex-row sm:gap-6">
            <div className="flex items-center gap-2 rounded-full py-1.5 backdrop-blur-sm">
              <Thermometer className={`h-6 w-6 transition-colors duration-500 ${theme.iconColor}`} />
              <span className={`text-2xl font-semibold transition-colors duration-500 ${theme.valueColor}`}>
                {temp ?? "--"}°C
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-full py-1.5 backdrop-blur-sm">
              <Cloud className={`h-6 w-6 transition-colors duration-500 ${theme.iconColor}`} />
              <span className={`text-sm font-medium transition-colors duration-500 ${theme.title}`}>
                {theme.cloudText}
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-full py-1.5 backdrop-blur-sm">
              <Wind className={`h-6 w-6 transition-colors duration-500 ${theme.iconColor}`} />
              <span className={`text-sm font-medium transition-colors duration-500 ${theme.title}`}>
                 Status: {status}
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