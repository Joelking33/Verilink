import { BarChart3, Flag, Settings, ShieldCheck, Users } from "lucide-react";

const labels: Record<string,{title:string;icon:typeof Users;items:string[]}>={
 dashboard:{title:"Administration",icon:BarChart3,items:["Utilisateurs actifs","Signalements ouverts","Menaces détectées","Analyses simulées"]},
 users:{title:"Gestion des utilisateurs",icon:Users,items:["Jean Dupont","Marie Martin","Alex Bernard","Sophie Leroy"]},
 reports:{title:"Gestion des signalements",icon:Flag,items:["Faux recrutement","Concours fictif","Site marchand douteux","Usurpation bancaire"]},
 threats:{title:"Menaces détectées",icon:ShieldCheck,items:["Phishing bancaire","Domaine récemment créé","Redirection suspecte","Contenu généré"]},
 settings:{title:"Paramètres de plateforme",icon:Settings,items:["Mode démonstration","Notifications","Sécurité","Politiques"]}
};

export default async function AdminSectionPage({params}:{params:Promise<{section:string}>}) {
 const {section}=await params; const data=labels[section]??labels.dashboard; const Icon=data.icon;
 return <div><div className="flex items-center gap-4"><span className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-[#155eef]"><Icon/></span><div><p className="font-bold text-[#155eef]">ESPACE ADMIN</p><h1 className="text-3xl font-extrabold text-[#0b1f55]">{data.title}</h1></div></div><div className="mt-8 grid gap-5 sm:grid-cols-2">{data.items.map((v,i)=><div key={v} className="panel p-6"><p className="text-sm text-slate-500">Élément {i+1}</p><h2 className="mt-2 font-bold text-[#0b1f55]">{v}</h2><p className="mt-4 text-xs text-slate-400">Données fictives de démonstration</p></div>)}</div></div>
}
