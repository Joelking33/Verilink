import { CircleCheck } from "lucide-react";
import Link from "next/link";
export default function VerifyPage(){return <div className="text-center"><CircleCheck size={56} className="mx-auto text-emerald-500"/><h1 className="mt-6 text-3xl font-extrabold text-[#0b1f55]">E-mail vérifié</h1><p className="mt-3 text-slate-500">Votre adresse est confirmée dans cette démonstration.</p><Link href="/dashboard" className="primary-btn mt-6">Accéder au tableau de bord</Link></div>}
