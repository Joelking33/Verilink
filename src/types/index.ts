export type RiskLevel = "Faible" | "Modéré" | "Élevé";

export type Analysis = {
  id: string;
  type: "Lien" | "Vidéo" | "Audio";
  target: string;
  date: string;
  status: "Terminé" | "En cours";
  risk: RiskLevel;
};
