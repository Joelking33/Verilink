"use client";

import { motion } from "framer-motion";
import { ArrowRight, AudioLines, CheckCircle2, CircleCheck, Link as LinkIcon, Play, ScanSearch, ShieldCheck, Video } from "lucide-react";
import Link from "next/link";
import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";

const tools = [
  { icon: LinkIcon, title: "Vérification de liens", text: "Détectez les tentatives de phishing, domaines suspects et redirections dangereuses.", href: "/scan-link", color: "bg-blue-50 text-[#155eef]" },
  { icon: Video, title: "Analyse de vidéos", text: "Repérez les indices de montage, manipulation ou génération artificielle.", href: "/video-analysis", color: "bg-violet-50 text-violet-600" },
  { icon: AudioLines, title: "Analyse audio", text: "Explorez les signes possibles de synthèse vocale ou de manipulation.", href: "/audio-analysis", color: "bg-cyan-50 text-cyan-600" },
];

export default function HomePage() {
  return (
    <main>
      <PublicHeader />
      <section className="overflow-hidden bg-[linear-gradient(115deg,#fff_45%,#edf4ff_100%)]">
        <div className="container-shell grid min-h-[640px] items-center gap-12 py-16 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }}>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-bold text-[#155eef]">
              <ShieldCheck size={16} /> DIGITAL TRUST INTELLIGENCE
            </div>
            <h1 className="mt-7 max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight text-[#0b1f55] sm:text-6xl">
              La confiance<br />avant le clic.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">Vérifiez les liens, détectez les fausses vidéos et protégez-vous contre les arnaques numériques grâce à une expérience claire, rapide et accessible.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/dashboard" className="primary-btn px-6 py-3.5">Commencer une vérification <ArrowRight size={18} /></Link>
              <Link href="/#how-it-works" className="secondary-btn px-6 py-3.5"><Play size={17} /> Voir comment ça marche</Link>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm font-semibold text-slate-600">
              {["Analyse intelligente assistée", "Résultats rapides", "Protection accessible"].map(item => <span key={item} className="flex items-center gap-2"><CircleCheck size={17} className="text-[#16a36a]" />{item}</span>)}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .7 }} className="relative mx-auto aspect-square w-full max-w-[520px]">
            <div className="absolute inset-[12%] rounded-full bg-[#155eef]/10 blur-2xl" />
            <div className="absolute inset-[10%] rounded-full border border-blue-200" />
            <div className="absolute inset-[22%] grid place-items-center rounded-full border border-blue-100 bg-white shadow-[0_30px_80px_rgba(21,94,239,.22)]">
              <ShieldCheck size={150} strokeWidth={1.25} className="text-[#155eef]" />
              <span className="absolute right-[10%] top-[14%] grid h-14 w-14 place-items-center rounded-2xl bg-[#16a36a] text-white shadow-xl"><CheckCircle2 /></span>
            </div>
            <div className="absolute left-0 top-[22%] panel px-4 py-3 text-sm font-bold"><span className="text-[#16a36a]">●</span> Liens sécurisés</div>
            <div className="absolute bottom-[16%] right-0 panel px-4 py-3 text-sm font-bold"><ScanSearch className="inline mr-2 text-[#155eef]" size={18} /> Analyse en cours</div>
          </motion.div>
        </div>
      </section>

      <section id="tools" className="bg-white py-24">
        <div className="container-shell">
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-bold text-[#155eef]">NOS OUTILS</p>
            <h2 className="section-title mt-3">Une protection claire pour chaque contenu.</h2>
            <p className="mt-5 leading-7 text-slate-500">Des interfaces simples pour vous aider à prendre des décisions éclairées, sans connaissance technique.</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {tools.map(({ icon: Icon, title, text, href, color }, index) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .1 }} className="panel p-7">
                <div className={`grid h-14 w-14 place-items-center rounded-2xl ${color}`}><Icon /></div>
                <h3 className="mt-6 text-xl font-extrabold text-[#0b1f55]">{title}</h3>
                <p className="mt-3 min-h-20 leading-7 text-slate-500">{text}</p>
                <Link href={href} className="mt-5 inline-flex items-center gap-2 font-bold text-[#155eef]">Découvrir <ArrowRight size={16} /></Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="how-it-works" className="py-24">
        <div className="container-shell grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="font-bold text-[#155eef]">COMMENT ÇA MARCHE</p>
            <h2 className="section-title mt-3">De la question au rapport en trois étapes.</h2>
            <div className="mt-9 space-y-7">
              {[
                ["1", "Importez ou collez", "Ajoutez un lien, une vidéo ou un fichier audio depuis votre navigateur."],
                ["2", "Analysez", "L&apos;interface simule une analyse structurée et présente les indices observés."],
                ["3", "Décidez", "Consultez un rapport clair et des recommandations concrètes."],
              ].map(([n, title, text]) => <div key={n} className="flex gap-5"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-[#155eef] font-bold text-white">{n}</span><div><h3 className="font-extrabold text-[#0b1f55]">{title}</h3><p className="mt-1 leading-7 text-slate-500">{text}</p></div></div>)}
            </div>
          </div>
          <div className="panel relative overflow-hidden p-8">
            <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-blue-100" />
            <div className="relative">
              <div className="mb-6 flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-xl bg-blue-50 text-[#155eef]"><ShieldCheck /></div><div><p className="font-bold">Rapport de vérification</p><p className="text-sm text-slate-500">Exemple démonstratif</p></div></div>
              <div className="rounded-2xl bg-[#f5f7fb] p-5">
                <div className="flex items-center justify-between"><span className="font-bold">Niveau de risque</span><span className="rounded-full bg-emerald-100 px-3 py-1 text-sm font-bold text-emerald-700">Faible</span></div>
                <div className="mt-5 h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full w-[12%] rounded-full bg-emerald-500" /></div>
                <div className="mt-6 space-y-3">{["HTTPS détecté", "Domaine établi", "Aucune redirection suspecte"].map(v => <p key={v} className="flex items-center gap-2 text-sm text-slate-600"><CircleCheck size={16} className="text-emerald-500" />{v}</p>)}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0b1f55] py-20 text-white">
        <div className="container-shell">
          <div className="grid gap-8 text-center sm:grid-cols-3">
            {[["250K+", "Utilisateurs"], ["99.2%", "Fiabilité annoncée"], ["24/7", "Protection numérique"]].map(([value, label]) => <div key={label}><p className="text-4xl font-extrabold">{value}</p><p className="mt-2 text-blue-100/70">{label} — données fictives</p></div>)}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="container-shell max-w-3xl">
          <h2 className="section-title text-center">Questions fréquentes</h2>
          <div className="mt-12 space-y-3">
            {[
              ["VERILINK effectue-t-il de vraies analyses ?", "Cette version est une démonstration frontend. Les analyses et résultats sont simulés et clairement identifiés."],
              ["Mes fichiers sont-ils envoyés ?", "Non. Les fichiers sélectionnés restent dans le navigateur pour cet aperçu local."],
              ["Puis-je utiliser VERILINK gratuitement ?", "Oui, les interfaces de démonstration sont accessibles librement."],
            ].map(([q, a]) => <details key={q} className="panel p-5"><summary className="cursor-pointer font-bold text-[#0b1f55]">{q}</summary><p className="mt-4 leading-7 text-slate-500">{a}</p></details>)}
          </div>
        </div>
      </section>
      <PublicFooter />
    </main>
  );
}
