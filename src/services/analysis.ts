export type DemoResult = {
  score: number;
  level: "Faible" | "Modéré" | "Élevé";
  domain: string;
  indicators: string[];
  recommendation: string;
};

export function analyzeLink(url: string): DemoResult {
  const lower = url.toLowerCase();
  const dangerous = /(login|verify|secure|payment|wallet|bitcoin|free).*(\.net|\.xyz|\.top)/i.test(lower);
  const domain = (() => {
    try { return new URL(url).hostname; } catch { return url; }
  })();
  if (dangerous) return {
    score: 87,
    level: "Élevé",
    domain,
    indicators: ["Redirection inhabituelle", "Domaine récemment créé", "Termes associés à l'usurpation"],
    recommendation: "Ne communiquez aucune donnée personnelle. Vérifiez le domaine officiel séparément.",
  };
  return {
    score: 12,
    level: "Faible",
    domain,
    indicators: ["Certificat HTTPS présent", "Domaine établi", "Aucune redirection suspecte détectée"],
    recommendation: "Les indices observés sont rassurants, mais restez vigilant lors du partage de données.",
  };
}
