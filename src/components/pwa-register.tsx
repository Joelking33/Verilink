"use client";

import { useEffect, useState } from "react";
import { Download, RefreshCw, WifiOff, X } from "lucide-react";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

export function PwaRegister() {
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [offline, setOffline] = useState(false);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [showIosHelp, setShowIosHelp] = useState(false);

  useEffect(() => {
    const online = () => setOffline(false);
    const disconnected = () => setOffline(true);
    setOffline(!navigator.onLine);
    window.addEventListener("online", online);
    window.addEventListener("offline", disconnected);

    const onBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const onAppInstalled = () => {
      setInstalled(true);
      setInstallPrompt(null);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstallPrompt);
    window.addEventListener("appinstalled", onAppInstalled);

    const standalone = window.matchMedia("(display-mode: standalone)").matches;
    if (standalone) setInstalled(true);
    if (!standalone && /iPad|iPhone|iPod/.test(navigator.userAgent)) setShowIosHelp(true);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").then((registration) => {
        registration.addEventListener("updatefound", () => {
          const worker = registration.installing;
          worker?.addEventListener("statechange", () => {
            if (worker.state === "installed" && navigator.serviceWorker.controller) {
              setUpdateAvailable(true);
            }
          });
        });
      });
    }

    return () => {
      window.removeEventListener("online", online);
      window.removeEventListener("offline", disconnected);
      window.removeEventListener("beforeinstallprompt", onBeforeInstallPrompt);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  async function install() {
    if (!installPrompt) return;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    setInstallPrompt(null);
  }

  function refresh() {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.getRegistration().then((registration) => registration?.waiting?.postMessage({ type: "SKIP_WAITING" }));
    }
    window.location.reload();
  }

  if (offline) {
    return <div className="fixed bottom-4 left-4 z-[100] flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white shadow-xl"><WifiOff size={18} /> Hors connexion — les analyses nécessitent Internet.</div>;
  }

  if (updateAvailable) {
    return <div className="fixed bottom-4 left-4 z-[100] flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-xl bg-[#0b1f55] px-4 py-3 text-sm font-semibold text-white shadow-xl"><RefreshCw size={18} /><span>Une mise à jour est disponible.</span><button onClick={refresh} className="rounded-lg bg-white px-3 py-2 text-[#0b1f55]">Actualiser</button></div>;
  }

  if (installed) return null;

  if (installPrompt) {
    return <button onClick={install} className="fixed bottom-4 left-4 z-[100] flex items-center gap-2 rounded-xl bg-[#155eef] px-4 py-3 font-bold text-white shadow-xl"><Download size={18} /> Installer VERILINK</button>;
  }

  if (showIosHelp) {
    return <div className="fixed bottom-4 left-4 z-[100] flex max-w-[calc(100%-2rem)] items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-[#0b1f55] shadow-xl"><span>Dans Safari : Partager puis « Sur l’écran d’accueil ».</span><button onClick={() => setShowIosHelp(false)} aria-label="Fermer"><X size={18} /></button></div>;
  }

  return null;
}
