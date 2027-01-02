"use client";
import { AudioLines, LoaderCircle, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

export default function AudioAnalysisPage() {
  const input = useRef<HTMLInputElement>(null);
  const [file,setFile]=useState<File|null>(null);
  const [url,setUrl]=useState("");
  const [loading,setLoading]=useState(false);
  const [done,setDone]=useState(false);
  function choose(f?:File){if(f){setFile(f);setUrl(URL.createObjectURL(f));setDone(false)}}
  function analyze(){if(!file)return toast.error("Sélectionnez un fichier audio");setLoading(true);setTimeout(()=>{setLoading(false);setDone(true);toast.success("Analyse simulée terminée")},900)}
  return <div><p className="font-bold text-[#155eef]">OUTIL AUDIO</p><h1 className="mt-2 text-3xl font-extrabold text-[#0b1f55]">Analyse audio</h1><p className="mt-2 text-slate-500">Explorez des indices possibles de synthèse vocale ou de manipulation.</p><div className="mt-8 grid gap-6 lg:grid-cols-2"><div className="panel p-6"><h2 className="font-bold">Importer un fichier</h2><input ref={input} type="file" accept="audio/*" className="hidden" onChange={e=>choose(e.target.files?.[0])}/><button onClick={()=>input.current?.click()} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();choose(e.dataTransfer.files[0])}} className="mt-5 grid min-h-56 w-full place-items-center rounded-2xl border-2 border-dashed border-blue-300 bg-blue-50 p-6 text-center"><div><Upload className="mx-auto text-[#155eef]"/><p className="mt-3 font-bold">{file ? file.name : "Glissez-déposez un audio"}</p><p className="mt-1 text-sm text-slate-500">MP3, WAV, M4A — 50 Mo maximum indicatif</p></div></button>{url && <audio controls src={url} className="mt-5 w-full"/>}<button onClick={analyze} disabled={loading} className="primary-btn mt-5 w-full">{loading ? <LoaderCircle className="animate-spin"/> : <AudioLines size={18}/>} Lancer l&apos;analyse simulée</button></div><div className="panel p-6"><h2 className="font-bold">Rapport de démonstration</h2>{done ? <div className="mt-5 space-y-4"><p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">Indices modérés — la conclusion reste nuancée.</p>{["Indices potentiels de synthèse vocale","Incohérences de prosodie","Recommandation : vérifier la provenance"].map(v=><div key={v} className="rounded-xl border border-slate-200 p-4 text-sm">{v}</div>)}</div> : <div className="grid min-h-72 place-items-center text-center text-slate-500"><div><AudioLines size={48} className="mx-auto text-blue-200"/><p className="mt-4">Importez un fichier pour afficher un rapport.</p></div></div>}</div></div></div>;
}
