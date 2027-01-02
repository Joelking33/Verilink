import type { Analysis } from "@/types";

export const analyses: Analysis[] = [
  { id: "VL-1048", type: "Lien", target: "https://exemple-sure.com", date: "Aujourd'hui, 14:32", status: "Terminé", risk: "Faible" },
  { id: "VL-1047", type: "Vidéo", target: "interview.mp4", date: "Aujourd'hui, 11:18", status: "Terminé", risk: "Modéré" },
  { id: "VL-1046", type: "Audio", target: "message-vocal.mp3", date: "Hier, 18:40", status: "Terminé", risk: "Faible" },
  { id: "VL-1045", type: "Lien", target: "https://paiement-verification.net", date: "Hier, 09:12", status: "Terminé", risk: "Élevé" },
];

export const activity = [
  { month: "Jan", analyses: 12 }, { month: "Fév", analyses: 18 },
  { month: "Mar", analyses: 15 }, { month: "Avr", analyses: 26 },
  { month: "Mai", analyses: 23 }, { month: "Jun", analyses: 34 },
];
