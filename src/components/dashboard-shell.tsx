"use client";

import { BarChart3, Bell, Flag, History, LayoutDashboard, Link as LinkIcon, Menu, ShieldCheck, Video, AudioLines, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Brand } from "./brand";

const nav = [
  ["/dashboard", LayoutDashboard, "Tableau de bord"],
  ["/scan-link", LinkIcon, "Vérification de liens"],
  ["/video-analysis", Video, "Analyse de vidéos"],
  ["/audio-analysis", AudioLines, "Analyse audio"],
  ["/history", History, "Historique"],
  ["/reports", BarChart3, "Rapports"],
  ["/community", Flag, "Signalements"],
];

export function DashboardShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-slate-200 bg-white p-5 transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between"><Brand /><button onClick={() => setOpen(false)} className="lg:hidden"><X /></button></div>
        <nav className="mt-10 space-y-1">
          {nav.map(([href, Icon, label]) => {
            const active = pathname === href;
            return <Link key={href as string} href={href as string} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold ${active ? "bg-blue-50 text-[#155eef]" : "text-slate-600 hover:bg-slate-50"}`}><Icon size={19} />{label as string}</Link>;
          })}
        </nav>
        <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-[#0b1f55] p-5 text-white">
          <ShieldCheck size={24} />
          <p className="mt-3 font-bold">Mode démonstration</p>
          <p className="mt-1 text-xs leading-5 text-blue-100/70">Les analyses sont simulées localement.</p>
        </div>
      </aside>
      {open && <button aria-label="Fermer le menu" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-slate-900/30 lg:hidden" />}
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-8">
          <button onClick={() => setOpen(true)} className="lg:hidden" aria-label="Ouvrir le menu"><Menu /></button>
          <div className="hidden sm:block"><p className="text-sm text-slate-500">Bienvenue sur VERILINK</p><p className="font-bold text-[#0b1f55]">Votre espace de confiance numérique</p></div>
          <div className="flex items-center gap-3">
            <Link href="/notifications" className="relative grid h-10 w-10 place-items-center rounded-xl border border-slate-200"><Bell size={18} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" /></Link>
            <Link href="/settings" className="grid h-10 w-10 place-items-center rounded-full bg-[#155eef] font-bold text-white">JD</Link>
          </div>
        </header>
        <main className="p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
