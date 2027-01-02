import Link from "next/link";
import { WifiOff } from "lucide-react";

export default function OfflinePage() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f5f7fb] p-5">
      <section className="panel w-full max-w-lg p-8 text-center">
        <WifiOff className="mx-auto text-[#155eef]" size={48} />
        <h1 className="mt-6 text-3xl font-extrabold text-[#0b1f55]">Vous êtes hors connexion</h1>
        <p className="mt-4 leading-7 text-slate-500">
          Les ressources déjà mises en cache restent disponibles. Les analyses nécessitent une connexion aux services VERILINK.
        </p>
        <Link href="/" className="primary-btn mt-6">Retourner à l’accueil</Link>
      </section>
    </main>
  );
}
