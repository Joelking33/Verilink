import { ShieldCheck } from "lucide-react";
import { Brand } from "@/components/brand";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="hidden bg-[#0b1f55] p-14 text-white lg:flex lg:flex-col lg:justify-between">
        <Brand light />
        <div className="max-w-lg"><ShieldCheck size={64} className="text-blue-300" /><h1 className="mt-8 text-5xl font-extrabold leading-tight">La confiance avant le clic.</h1><p className="mt-5 text-lg leading-8 text-blue-100/75">Un espace sécurisé pour mieux comprendre les risques numériques.</p></div>
        <p className="text-sm text-blue-100/60">Interface de démonstration — aucune donnée réelle n&apos;est analysée.</p>
      </section>
      <section className="grid place-items-center bg-white p-6"><div className="w-full max-w-md">{children}</div></section>
    </main>
  );
}
