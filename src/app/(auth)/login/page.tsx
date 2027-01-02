"use client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { toast } from "sonner";
import { Brand } from "@/components/brand";

const schema = z.object({ email: z.email("Adresse e-mail invalide"), password: z.string().min(6, "Au moins 6 caractères"), remember: z.boolean() });
type Form = z.infer<typeof schema>;

export default function LoginPage() {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm<Form>({ resolver: zodResolver(schema), defaultValues: { remember: false } });
  function submit() { setLoading(true); setTimeout(() => { setLoading(false); toast.success("Connexion de démonstration réussie"); router.push("/dashboard"); }, 700); }
  return (
    <div>
      <div className="lg:hidden"><Brand /></div>
      <h1 className="mt-8 text-3xl font-extrabold text-[#0b1f55]">Bon retour</h1><p className="mt-2 text-slate-500">Connectez-vous à votre espace VERILINK.</p>
      <form onSubmit={handleSubmit(submit)} className="mt-8 space-y-5">
        <div><label className="label" htmlFor="email">Adresse e-mail</label><input id="email" type="email" className="field" placeholder="vous@exemple.com" {...register("email")} />{errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}</div>
        <div><label className="label" htmlFor="password">Mot de passe</label><div className="relative"><input id="password" type={show ? "text" : "password"} className="field pr-12" {...register("password")} /><button type="button" onClick={() => setShow(!show)} className="absolute right-4 top-3 text-slate-500" aria-label="Afficher le mot de passe">{show ? <EyeOff size={19} /> : <Eye size={19} />}</button></div>{errors.password && <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>}</div>
        <div className="flex items-center justify-between text-sm"><label className="flex items-center gap-2"><input type="checkbox" {...register("remember")} /> Se souvenir de moi</label><Link href="/forgot-password" className="font-bold text-[#155eef]">Mot de passe oublié ?</Link></div>
        <button className="primary-btn w-full" disabled={loading}>{loading ? <LoaderCircle className="animate-spin" /> : "Se connecter"}</button>
      </form>
      <p className="mt-7 text-center text-sm text-slate-500">Nouveau sur VERILINK ? <Link href="/register" className="font-bold text-[#155eef]">Créer un compte</Link></p>
    </div>
  );
}
