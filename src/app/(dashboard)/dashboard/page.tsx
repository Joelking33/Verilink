"use client";

import { Activity, AlertTriangle, AudioLines, Link as LinkIcon, Video } from "lucide-react";
import Link from "next/link";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { activity, analyses } from "@/mocks/data";

const stats = [
  [LinkIcon, "12", "Liens vérifiés", "text-blue-600", "bg-blue-50"],
  [Video, "3", "Vidéos analysées", "text-violet-600", "bg-violet-50"],
  [AudioLines, "8", "Audios analysés", "text-cyan-600", "bg-cyan-50"],
  [AlertTriangle, "2", "Menaces détectées", "text-red-600", "bg-red-50"],
];

export default function DashboardPage() {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="font-bold text-[#155eef]">VUE D&apos;ENSEMBLE</p><h1 className="mt-2 text-3xl font-extrabold text-[#0b1f55]">Tableau de bord</h1><p className="mt-2 text-slate-500">Retrouvez vos analyses et votre niveau de protection.</p></div>
        <Link href="/scan-link" className="primary-btn">Nouvelle vérification</Link>
      </div>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map(([Icon, value, label, text, bg]) => <div key={label as string} className="panel p-5"><div className={`grid h-11 w-11 place-items-center rounded-xl ${bg as string} ${text as string}`}><Icon size={20} /></div><p className="mt-5 text-3xl font-extrabold text-[#0b1f55]">{value as string}</p><p className="mt-1 text-sm text-slate-500">{label as string}</p></div>)}
      </div>
      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div className="panel p-6">
          <h2 className="font-extrabold text-[#0b1f55]">Activité récente</h2>
          <div className="mt-6 h-72"><ResponsiveContainer width="100%" height="100%"><BarChart data={activity}><CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" /><XAxis dataKey="month" axisLine={false} tickLine={false} /><YAxis axisLine={false} tickLine={false} /><Tooltip /><Bar dataKey="analyses" fill="#155eef" radius={[6,6,0,0]} /></BarChart></ResponsiveContainer></div>
        </div>
        <div className="panel p-6">
          <h2 className="font-extrabold text-[#0b1f55]">Accès rapide</h2>
          <div className="mt-5 space-y-3">
            {[["Scanner un lien", "/scan-link", LinkIcon], ["Analyser une vidéo", "/video-analysis", Video], ["Analyser un audio", "/audio-analysis", AudioLines], ["Voir l'historique", "/history", Activity]].map(([label, href, Icon]) => <Link key={href as string} href={href as string} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 font-bold text-slate-700 hover:border-blue-300 hover:bg-blue-50"><Icon size={18} className="text-[#155eef]" />{label as string}</Link>)}
          </div>
        </div>
      </div>
      <div className="panel mt-6 overflow-hidden">
        <div className="flex items-center justify-between p-6"><h2 className="font-extrabold text-[#0b1f55]">Dernières analyses</h2><Link href="/history" className="text-sm font-bold text-[#155eef]">Voir tout</Link></div>
        <div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left text-sm"><thead className="bg-slate-50 text-slate-500"><tr>{["Type","Cible","Date","Niveau","Statut"].map(h => <th key={h} className="px-6 py-3">{h}</th>)}</tr></thead><tbody>{analyses.map(a => <tr key={a.id} className="border-t border-slate-100"><td className="px-6 py-4 font-bold">{a.type}</td><td className="px-6 py-4">{a.target}</td><td className="px-6 py-4 text-slate-500">{a.date}</td><td className="px-6 py-4"><span className={`rounded-full px-3 py-1 text-xs font-bold ${a.risk === "Élevé" ? "bg-red-100 text-red-700" : a.risk === "Modéré" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>{a.risk}</span></td><td className="px-6 py-4">{a.status}</td></tr>)}</tbody></table></div>
      </div>
    </div>
  );
}
