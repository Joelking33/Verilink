import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Toaster } from "sonner";
import { PwaRegister } from "@/components/pwa-register";

export const metadata: Metadata = {
  title: "VERILINK — La confiance avant le clic",
  description: "Plateforme de vérification numérique assistée par intelligence artificielle.",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "VERILINK",
    statusBarStyle: "default",
  },
  icons: {
    icon: "/icon-192.svg",
    apple: "/icon-192.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#155eef",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="fr"><body>{children}<Toaster richColors position="top-right" /><PwaRegister /></body></html>;
}
