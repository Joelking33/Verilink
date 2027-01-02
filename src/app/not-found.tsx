import Link from "next/link";
import { SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f5f7fb] p-6">
      <div className="panel max-w-md p-10 text-center">
        <SearchX className="mx-auto text-[#155eef]" size={48} />
        <h1 className="mt-5 text-3xl font-bold text-[#0b1f55]">Page introuvable</h1>
        <p className="mt-3 text-slate-500">Cette ressource n&apos;existe pas ou a été déplacée.</p>
        <Link href="/" className="primary-btn mt-6">Retour à l&apos;accueil</Link>
      </div>
    </main>
  );
}
