import { LayoutDashboard } from "lucide-react";
import { Logo } from "../logo";
import { Button } from "../ui/button";

export function Sidebar() {
  return (
    <aside className="hidden w-64 flex-col border-r bg-sky-100 dark:bg-zinc-900 dark:border-zinc-800 md:flex">
      <div className="flex h-16 items-center px-6">
        <Logo />
      </div>
      <nav className="flex-1 space-y-2 px-4 py-4">
        <Button
          variant="ghost"
          className="w-full justify-start bg-sky-200 text-sky-900 hover:bg-sky-300 dark:bg-zinc-800 dark:text-zinc-100"
        >
          <LayoutDashboard className="mr-2 h-4 w-4" />
          Dashboard
        </Button>
      </nav>
    </aside>
  );
}
