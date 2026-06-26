import Link from "next/link";
import { Command, Github, LayoutDashboard } from "lucide-react";
import { buttonVariants } from "@devunity/ui";
import { cn } from "@devunity/ui";

const navItems = [
  { href: "/projects", label: "Projects" },
  { href: "/events", label: "Events" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/dashboard", label: "Dashboard" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/65 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link className="flex items-center gap-3" href="/">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-300/30 bg-cyan-300/10 text-cyan-200">
            <Command className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="font-display text-base font-semibold">DevUnity</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              className="rounded-md px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 hover:text-white"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "hidden sm:inline-flex")}
            href="https://github.com"
            aria-label="Open GitHub"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link className={buttonVariants({ variant: "default", size: "sm" })} href="/dashboard">
            <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
            Launch
          </Link>
        </div>
      </div>
    </header>
  );
}
