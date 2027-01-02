import { ShieldCheck } from "lucide-react";
import Link from "next/link";

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="inline-flex items-center gap-2" aria-label="VERILINK accueil">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#155eef] text-white shadow-lg shadow-blue-500/20">
        <ShieldCheck size={22} strokeWidth={2.5} />
      </span>
      <span className={`text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-[#0b1f55]"}`}>VERILINK</span>
    </Link>
  );
}
