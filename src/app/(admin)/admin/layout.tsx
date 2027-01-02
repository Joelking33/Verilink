import { BarChart3, Flag, Settings, ShieldCheck, Users } from "lucide-react";
import Link from "next/link";
import { Brand } from "@/components/brand";

export default function AdminLayout({children}:{children:React.ReactNode}){return <div className="min-h-screen bg-[#f5f7fb]"><aside className="fixed inset-y-0 left-0 hidden w-64 border-r border-slate-200 bg-white p-5 md:block"><Brand/><nav className="mt-10 space-y-2">{[["Tableau de bord","/admin/dashboard",BarChart3],["Utilisateurs","/admin/users",Users],["Signalements","/admin/reports",Flag],["Menaces","/admin/threats",ShieldCheck],["Paramètres","/admin/settings",Settings]].map(([label,href,Icon])=><Link key={href as string} href={href as string} className="flex items-center gap-3 rounded-xl px-4 py-3 font-bold text-slate-600 hover:bg-blue-50 hover:text-[#155eef]"><Icon size={18}/>{label as string}</Link>)}</nav></aside><main className="p-5 md:ml-64 md:p-8">{children}</main></div>}
