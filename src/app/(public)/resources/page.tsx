import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";
import { BookOpen } from "lucide-react";
export default function ResourcesPage(){return <main><PublicHeader/><section className="container-shell py-24"><h1 className="section-title">Centre de ressources</h1><p className="mt-4 max-w-2xl text-slate-500">Comprendre les risques numériques et les bonnes pratiques de vérification.</p><div className="mt-12 grid gap-6 md:grid-cols-2">{[
  ["Reconnaître une tentative de phishing","Comprendre les signaux suspects dans les URL et messages."],
  ["Évaluer une vidéo manipulée","Identifier les incohérences sans tirer de conclusion absolue."],
  ["Protéger ses données","Adopter une démarche prudente avant tout partage."],
  ["Signaler une menace","Contribuer à une communauté mieux informée."]
].map(([t,d])=><article key={t} className="panel p-7"><BookOpen className="text-[#155eef]"/><h2 className="mt-5 text-xl font-bold">{t}</h2><p className="mt-3 leading-7 text-slate-500">{d}</p></article>)}</div></section><PublicFooter/></main>}
