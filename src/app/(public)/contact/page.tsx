"use client";
import { PublicHeader } from "@/components/public-header";
import { PublicFooter } from "@/components/public-footer";
import { toast } from "sonner";
export default function ContactPage(){return <main><PublicHeader/><section className="container-shell max-w-3xl py-24"><h1 className="section-title">Contactez VERILINK</h1><p className="mt-4 text-slate-500">Une question ou une suggestion ? Envoyez-nous un message.</p><form onSubmit={e=>{e.preventDefault();toast.success("Message de démonstration envoyé")}} className="panel mt-10 p-7"><div className="grid gap-5 sm:grid-cols-2"><div><label className="label">Nom</label><input required className="field"/></div><div><label className="label">E-mail</label><input required type="email" className="field"/></div></div><div className="mt-5"><label className="label">Message</label><textarea required className="field min-h-36"/></div><button className="primary-btn mt-5">Envoyer</button></form></section><PublicFooter/></main>}
