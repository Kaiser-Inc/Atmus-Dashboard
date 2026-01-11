import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useNotification } from "@/contexts/notification-context";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import {
  Bell,
  Menu,
  Search
} from "lucide-react";
import { useTheme } from "next-themes";
import { useState } from "react";

export function Header() {
  const { setTheme } = useTheme();
  const { notifications, unreadCount, markAllAsRead } = useNotification();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6 dark:bg-zinc-900 dark:border-zinc-800 transition-colors duration-300">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="md:hidden">
           <Menu className="h-5 w-5" />
        </Button>
         <div className="relative hidden w-64 md:block">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500" />
          <Input
            placeholder="Sua cidade..."
            className="pl-9 bg-zinc-100 border-none dark:bg-zinc-800 transition-colors placeholder:text-zinc-400 text-zinc-900 dark:text-zinc-100"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        
        <DropdownMenu open={isOpen} onOpenChange={(open) => {
            setIsOpen(open);
            if(open) markAllAsRead();
        }}>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-5 w-5 text-zinc-700 dark:text-zinc-300" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-red-500 animate-pulse" />
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="flex items-center justify-between px-2 py-1.5">
                <DropdownMenuLabel>Notificações</DropdownMenuLabel>
                {unreadCount > 0 && <span className="text-xs text-muted-foreground">{unreadCount} novas</span>}
            </div>
            <DropdownMenuSeparator />
            <div className="max-h-[300px] overflow-y-auto">
                {notifications.length === 0 ? (
                    <div className="p-4 text-center text-sm text-muted-foreground">
                        Nenhuma notificação recente.
                    </div>
                ) : (
                    notifications.map((note) => (
                        <div key={note.id} className="flex flex-col gap-1 p-3 border-b last:border-0 hover:bg-muted/50 text-sm">
                            <div className="flex justify-between items-start">
                                <span className={`font-semibold ${note.type === 'alert' ? 'text-red-500' : note.type === 'warning' ? 'text-orange-500' : 'text-zinc-700 dark:text-zinc-300'}`}>
                                    {note.title}
                                </span>
                                <span className="text-[10px] text-muted-foreground">
                                    {format(note.timestamp, "HH:mm:ss", { locale: ptBR })}
                                </span>
                            </div>
                            <p className="text-zinc-500 dark:text-zinc-400 text-xs leading-tight">
                                {note.message}
                            </p>
                        </div>
                    ))
                )}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center gap-2 pl-0 hover:bg-transparent">
                    <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center border border-purple-200 dark:bg-purple-900/50 dark:border-purple-800">
                        <span className="text-xs font-bold text-purple-700 dark:text-purple-300">KI</span>
                    </div>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end"><DropdownMenuItem>Sair</DropdownMenuItem></DropdownMenuContent>
        </DropdownMenu>

      </div>
    </header>
  );
}