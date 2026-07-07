"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ROUTES } from "@/lib/constants";
import {
  LayoutDashboard,
  Building2,
  FileCode2,
  Bookmark,
  TrendingUp,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", href: ROUTES.DASHBOARD, icon: LayoutDashboard },
  { name: "Companies", href: ROUTES.COMPANIES, icon: Building2 },
  { name: "Questions", href: "/questions", icon: FileCode2 },
  { name: "Bookmarks", href: "/bookmarks", icon: Bookmark },
  { name: "Progress", href: "/progress", icon: TrendingUp },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-background border-r border-border/40 flex flex-col hidden lg:flex">
      <div className="h-16 flex items-center px-6 border-b border-border/40">
        <Link href={ROUTES.DASHBOARD} className="flex items-center gap-3 transition-opacity hover:opacity-80">
          <div className="w-7 h-7 bg-primary rounded-[6px] flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.1)] dark:shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            <span className="text-primary-foreground font-bold text-[13px]">IH</span>
          </div>
          <span className="font-semibold text-lg tracking-tight">InterviewHub</span>
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto py-6 px-4">
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-[13px] font-medium transition-all duration-200 group relative",
                  isActive
                    ? "text-foreground bg-primary/5"
                    : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-primary rounded-r-full shadow-[0_0_10px_var(--primary)]" />
                )}
                <Icon className={cn("w-4 h-4 transition-colors", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
