export const SITE = {
  name: "Nous qui cherchons encore",
  author: "Younouss Watt",
  email: "wattyounouss6@gmail.com",
  locale: "fr_FR",
  description:
    "Espace littéraire pour lire des extraits de Nous qui cherchons encore et déposer, en privé, une expérience, un souvenir ou une histoire personnelle.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000",
} as const;

export const COPYRIGHT_NOTICE =
  "Extrait de Nous qui cherchons encore, de Younouss Watt. Tous droits réservés.";
