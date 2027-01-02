"use client";
import { toast } from "sonner";
import Link from "next/link";
export default function ForgotPage(){return <div><h1 className="text-3xl font-extrabold text-[#0b1f55]">Mot de passe oublié</h1><p className="mt-2 text-slate-500">Recevez un lien de réinitialisation simulé.</p><form onSubmit={e=>{e.preventDefault();toast.success("Lien de démonstration envoyé")}} className="mt-8"><label className="label">Adresse e-mail</label><input type="email" required className="field"/><button className="primary-btn mt-5 w-full">Envoyer le lien</button></form><Link href="/login" className="mt-6 block text-center font-bold text-[#155eef]">Retour à la connexion</Link></div>}
