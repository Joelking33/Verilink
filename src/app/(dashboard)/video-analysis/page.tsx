"use client";
import { FileVideo, LoaderCircle, Play, Upload } from "lucide-react";
import { useRef, useState } from "react";
import { toast } from "sonner";

export default function VideoAnalysisPage() {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  function choose(f?: File) { if (f) { setFile(f); setUrl(URL.createObjectURL(f)); setDone(false); setProgress(0); } }
  function analyze() { if (!file) return toast.error("Sélectionnez une vidéo"); let p=0; const id=setInterval(()=>{ p+=10; setProgress(p); if(p>=100){clearInterval(id);setDone(true);toast.success("Analyse simulée terminée")} },180); }
  return <div><p className="font-bold text-[#155eef]">OUTIL MULTIMÉDIA</p><h1 className="mt-2 text-3xl font-extrabold text-[#0b1f55]">Analyse de vidéos</h1><p className="mt-2 text-slate-500">Repérez des indices possibles de manipulation. Résultats simulés.</p>
    <div className="mt-8 grid gap-6 lg:grid-cols-2">
      <div className="panel p-6"><h2 className="font-bold">Importer une vidéo</h2><input ref={input} type="file" accept="video/*" className="hidden" onChange={e=>choose(e.target.files?.[0])}/><button onClick={()=>input.current?.click()} onDragOver={e=>e.preventDefault()} onDrop={e=>{e.preventDefault();choose(e.dataTransfer.files[0])}} className="mt-5 grid min-h-56 w-full place-items-center rounded-2xl border-2 border-dashed border-blue-300 bg-blue-50 p-6 text-center">{url ? <video src={url} controls className="max-h-52 w-full rounded-xl" /> : <div><Upload className="mx-auto text-[#155eef]" /><p className="mt-3 font-bold">Glissez-déposez votre vidéo</p><p className="mt-1 text-sm text-slate-500">MP4, MOV, WebM — maximum indicatif 100 Mo</p></div>}</button>{file && <p className="mt-3 truncate text-sm text-slate-500">{file.name}</p>}<button onClick={analyze} className="primary-btn mt-5 w-full">{progress>0 && progress<100 ? <LoaderCircle className="animate-spin" /> : <Play size={18}/>} Lancer l&apos;analyse simulée</button>{progress>0 && <div className="mt-4 h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-[#155eef]" style={{width:`${progress}%`}} /></div>}</div>
      <div className="panel p-6"><h2 className="font-bold">Rapport de démonstration</h2>{done ? <div className="mt-5 space-y-4"><p className="rounded-xl bg-amber-50 p-4 text-sm text-amber-800">Indices modérés observés — aucune conclusion absolue.</p>{["Incohérences faciales potentielles","Synchronisation audio-vidéo à examiner","Provenance non disponible"].map(v=><div key={v} className="flex items-center gap-3 rounded-xl border border-slate-200 p-4"><FileVideo size={18} className="text-[#155eef]" />{v}</div>)}</div> : <div className="grid min-h-72 place-items-center text-center"><div><FileVideo size={48} className="mx-auto text-blue-200" /><p className="mt-4 text-slate-500">Importez une vidéo pour afficher un rapport.</p></div></div>}</div>
    </div>
  </div>;
}
