"use client";

import { AlertTriangle, CheckCircle2, Link as LinkIcon, LoaderCircle, Search, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { analyzeLink, type DemoResult } from "@/services/analysis";
import { toast } from "sonner";

export default function ScanLinkPage() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DemoResult | null>(null);
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setResult(null);
    try { const parsed = new URL(url); if (!["http:", "https:"].includes(parsed.protocol)) throw new Error(); } catch { setError("Veuillez saisir une URL complète commençant par https://."); return; }
    setLoading(true);
    setTimeout(() => { setResult(analyzeLink(url)); setLoading(false); toast.success("Analyse de démonstration terminée"); }, 900);
  }

  return (
    <div>
      <p className="font-bold text-[#155eef]">OUTIL DE PROTECTION</p>
      <h1 className="mt-2 text-3xl font-extrabold text-[#0b1f55]">Vérification de liens</h1>
      <p className="mt-2 max-w-2xl text-slate-500">Analysez une URL suspecte et obtenez des indices compréhensibles. Résultat simulé à des fins de démonstration.</p>
      <form onSubmit={submit} className="panel mt-8 p-6">
        <label className="label" htmlFor="url">Lien à vérifier</label>
        <div className="flex flex-col gap-3 sm:flex-row"><div className="relative flex-1"><LinkIcon size={19} className="absolute left-4 top-3.5 text-slate-400" /><input id="url" value={url} onChange={e => setUrl(e.target.value)} className="field pl-12" placeholder="https://exemple.com" /></div><button disabled={loading} className="primary-btn">{loading ? <LoaderCircle className="animate-spin" /> : <Search size={18} />} Analyser le lien</button></div>
        {error && <p className="mt-3 text-sm font-semibold text-red-600">{error}</p>}
        <p className="mt-4 text-xs text-slate-500">Ne saisissez jamais de mot de passe ou de donnée sensible dans cet outil de démonstration.</p>
      </form>
      {loading && <div className="panel mt-6 grid min-h-64 place-items-center p-8 text-center"><div><LoaderCircle size={42} className="mx-auto animate-spin text-[#155eef]" /><h2 className="mt-5 font-bold text-[#0b1f55]">Analyse en cours…</h2><p className="mt-2 text-slate-500">Examen simulé du domaine et des redirections.</p></div></div>}
      {!loading && result && <div className="panel mt-6 overflow-hidden">
        <div className={`p-6 ${result.level === "Élevé" ? "bg-red-50" : "bg-emerald-50"}`}><div className="flex items-center gap-4">{result.level === "Élevé" ? <AlertTriangle className="text-red-600" /> : <CheckCircle2 className="text-emerald-600" />}<div><p className="text-sm font-bold text-slate-500">Niveau de risque : {result.level}</p><p className="text-2xl font-extrabold text-[#0b1f55]">Score de risque — {result.score}/100</p></div></div></div>
        <div className="grid gap-6 p-6 md:grid-cols-2"><div><h2 className="font-bold">Domaine analysé</h2><p className="mt-2 break-all text-slate-600">{result.domain}</p><h2 className="mt-6 font-bold">Indices observés</h2><ul className="mt-3 space-y-2">{result.indicators.map(i => <li key={i} className="flex gap-2 text-sm text-slate-600"><ShieldCheck size={16} className="shrink-0 text-[#155eef]" />{i}</li>)}</ul></div><div><h2 className="font-bold">Recommandation</h2><p className="mt-3 leading-7 text-slate-600">{result.recommendation}</p><p className="mt-6 rounded-xl bg-amber-50 p-4 text-xs leading-5 text-amber-800">Résultat fictif généré localement. Il ne constitue pas une véritable vérification de sécurité.</p></div></div>
      </div>}
      {!loading && !result && <div className="panel mt-6 grid min-h-64 place-items-center p-8 text-center"><div><ShieldCheck size={48} className="mx-auto text-blue-300" /><h2 className="mt-5 font-bold text-[#0b1f55]">Prêt à analyser</h2><p className="mt-2 text-slate-500">Collez une URL pour afficher un rapport de démonstration.</p></div></div>}
    </div>
  );
}
