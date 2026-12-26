"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bell, Menu, Plus, X } from "lucide-react";
import { Avatar } from "@/components/ui";
import { cn } from "@/lib/utils";
import { navItems } from "./nav";

function Logo() {
  return (
    <Link href="/" className="flex items-baseline gap-2">
      <span className="font-serif text-3xl leading-none text-espresso">Stay</span>
      <span className="text-[10px] tracking-[0.25em] text-taupe uppercase">Hotel CRM</span>
    </Link>
  );
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-1">
      {navItems.map(({ href, label, icon: Icon }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors",
              active ? "bg-espresso text-white" : "text-cocoa hover:bg-cream",
            )}
          >
            <Icon className="size-[18px]" strokeWidth={1.75} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}

function SidebarBody({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <div className="flex h-full flex-col gap-8 px-5 py-6">
      <Logo />
      <Link
        href="/reservations"
        onClick={onNavigate}
        className="flex h-10 items-center justify-center gap-2 rounded-full bg-taupe text-sm font-medium text-white transition-colors hover:bg-cocoa"
      >
        <Plus className="size-4" /> New booking
      </Link>
      <NavLinks onNavigate={onNavigate} />
      <div className="mt-auto flex items-center gap-3 rounded-2xl bg-cream p-3">
        <Avatar name="Myke Ruiz" size="sm" />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-espresso">Myke Ruiz</p>
          <p className="text-xs text-muted">Front Office Manager</p>
        </div>
      </div>
    </div>
  );
}

export function Sidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Desktop */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-line bg-white lg:block">
        <SidebarBody />
      </aside>

      {/* Mobile top bar + drawer */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
        <Logo />
        <div className="flex items-center gap-1">
          <button aria-label="Notifications" className="rounded-full p-2 text-cocoa hover:bg-cream">
            <Bell className="size-5" strokeWidth={1.75} />
          </button>
          <button aria-label="Open menu" onClick={() => setOpen(true)} className="rounded-full p-2 text-cocoa hover:bg-cream">
            <Menu className="size-5" />
          </button>
        </div>
      </header>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-espresso/30" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-white shadow-xl">
            <button
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute top-5 right-4 rounded-full p-2 text-cocoa hover:bg-cream"
            >
              <X className="size-5" />
            </button>
            <SidebarBody onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
