import { Button } from "@/components/ui/button";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" disabled>
        <Sun className="h-5 w-5 text-muted-foreground" />
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      title="Alternar tema"
    >
      {theme === "dark" ? (
        <Moon className="h-5 w-5 text-blue-400 transition-all hover:text-blue-300" />
      ) : (
        <Sun className="h-5 w-5 text-orange-500 transition-all hover:text-orange-600" />
      )}
      <span className="sr-only">Alternar tema</span>
    </Button>
  );
}
