"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Brand } from "./brand";

const links = [
  ["Accueil", "/"], ["Outils", "/#tools"], ["À propos", "/about"], ["Ressources", "/resources"], ["Contact", "/contact"],
];

export function PublicHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/95 backdrop-blur">
      <div className="container-shell flex h-20 items-center justify-between">
        <Brand />
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => <Link key={href} href={href} className="text-sm font-semibold text-slate-600 hover:text-[#155eef]">{label}</Link>)}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Link href="/login" className="secondary-btn">Se connecter</Link>
          <Link href="/register" className="primary-btn">S&apos;inscrire</Link>
        </div>
        <button className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-100 bg-white p-5 lg:hidden">
          <nav className="flex flex-col gap-4">
            {links.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
            <Link href="/login" className="secondary-btn" onClick={() => setOpen(false)}>Se connecter</Link>
            <Link href="/register" className="primary-btn" onClick={() => setOpen(false)}>S&apos;inscrire</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
