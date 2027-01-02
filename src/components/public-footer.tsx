import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Brand } from "./brand";

export function PublicFooter() {
  return (
    <footer className="bg-[#081b48] text-white">
      <div className="container-shell grid gap-10 py-16 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Brand light />
          <p className="mt-5 max-w-sm text-sm leading-7 text-blue-100/75">Digital Trust Intelligence. Vérifiez les liens, contenus vidéo et audio avant de leur faire confiance.</p>
          <div className="mt-5 flex items-center gap-2 text-xs text-blue-100/60"><ShieldCheck size={16} /> Protection numérique responsable</div>
        </div>
        {[
          ["Produit", [["Outils", "/#tools"], ["Tableau de bord", "/dashboard"], ["Signalements", "/community"]]],
          ["Ressources", [["À propos", "/about"], ["FAQ", "/faq"], ["Documentation", "/resources"]]],
          ["Légal", [["Confidentialité", "/privacy"], ["Conditions", "/terms"], ["Contact", "/contact"]]],
        ].map(([title, items]) => (
          <div key={title as string}>
            <h3 className="font-bold">{title as string}</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-blue-100/75">
              {(items as [string, string][]).map(([label, href]) => <Link key={href} href={href} className="hover:text-white">{label}</Link>)}
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-shell py-5 text-xs text-blue-100/60">© 2027 VERILINK. Interface de démonstration — analyses simulées.</div>
      </div>
    </footer>
  );
}
