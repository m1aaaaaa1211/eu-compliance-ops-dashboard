"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardCheck, FileText, Gauge, Home, LayoutDashboard } from "lucide-react";
import clsx from "clsx";
import { Disclaimer } from "@/components/Disclaimer";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/seller-intake", label: "Seller Intake", icon: FileText },
  { href: "/compliance-triage", label: "Compliance Triage", icon: ClipboardCheck },
  { href: "/ops-dashboard", label: "Ops Dashboard", icon: LayoutDashboard },
  { href: "/playbook", label: "Playbook", icon: Gauge }
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
          <Link href="/" className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-brand/25 bg-brand text-sm font-semibold text-white">EU</div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">EU Compliance Ops Dashboard</p>
              <p className="truncate text-xs text-muted">B2B SaaS portfolio prototype</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} className={clsx("flex items-center gap-2 rounded px-3 py-2 text-sm font-medium transition", active ? "bg-brand text-white" : "text-slate-600 hover:bg-slate-100 hover:text-ink")}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="border-t border-line bg-white lg:hidden">
          <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-5 py-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;
              return (
                <Link key={item.href} href={item.href} className={clsx("flex shrink-0 items-center gap-2 rounded px-3 py-2 text-sm font-medium", active ? "bg-brand text-white" : "text-slate-600")}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-5 py-8">{children}</main>
      <footer className="mx-auto max-w-7xl px-5 pb-8"><Disclaimer /></footer>
    </div>
  );
}
