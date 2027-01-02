import { Download, FileText } from "lucide-react";
import { analyses } from "@/mocks/data";

export default function ReportsPage(){
 return <div><h1 className="text-3xl font-extrabold text-[#0b1f55]">Rapports d&apos;analyse</h1><p className="mt-2 text-slate-500">Consultez une présentation structurée des analyses de démonstration.</p><div className="mt-8 grid gap-5 md:grid-cols-2">{analyses.map(a=><div key={a.id} className="panel p-6"><div className="flex items-start justify-between"><div className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-[#155eef]"><FileText/></div><span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold">{a.risk}</span></div><h2 className="mt-5 font-extrabold text-[#0b1f55]">Rapport {a.id}</h2><p className="mt-2 break-all text-sm text-slate-500">{a.target}</p><p className="mt-4 text-xs text-slate-400">{a.date} • Données fictives</p><button className="secondary-btn mt-5 w-full"><Download size={16}/> Aperçu d&apos;export PDF</button></div>)}</div></div>
}
