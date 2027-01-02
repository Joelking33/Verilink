"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import Link from "next/link";
import { useRouter } from "next/navigation";

const schema = z.object({ name: z.string().min(2), email: z.email(), password: z.string().min(8), confirm: z.string(), terms: z.literal(true, "Veuillez accepter les conditions") }).refine(d => d.password === d.confirm, { path: ["confirm"], message: "Les mots de passe ne correspondent pas" });

export default function RegisterPage() {
  const router = useRouter();
  const { register, handleSubmit, formState:{errors} } = useForm({ resolver: zodResolver(schema) });
  function submit() { toast.success("Compte de démonstration créé"); router.push("/dashboard"); }
  return <div><h1 className="text-3xl font-extrabold text-[#0b1f55]">Créer votre compte</h1><p className="mt-2 text-slate-500">Commencez à protéger votre confiance numérique.</p><form onSubmit={handleSubmit(submit)} className="mt-8 space-y-4">
    <div><label className="label">Nom complet</label><input className="field" {...register("name")} />{errors.name && <p className="text-sm text-red-600">Nom requis.</p>}</div>
    <div><label className="label">Adresse e-mail</label><input type="email" className="field" {...register("email")} /></div>
    <div><label className="label">Mot de passe</label><input type="password" className="field" {...register("password")} /></div>
    <div><label className="label">Confirmer le mot de passe</label><input type="password" className="field" {...register("confirm")} />{errors.confirm && <p className="text-sm text-red-600">{errors.confirm.message as string}</p>}</div>
    <label className="flex items-start gap-2 text-sm"><input type="checkbox" {...register("terms")} /><span>J&apos;accepte les conditions d&apos;utilisation et la politique de confidentialité.</span></label>
    <button className="primary-btn w-full">Créer mon compte</button>
  </form><p className="mt-6 text-center text-sm text-slate-500">Déjà inscrit ? <Link href="/login" className="font-bold text-[#155eef]">Se connecter</Link></p></div>;
}
