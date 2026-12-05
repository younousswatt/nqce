import type { Format, IdentityMode, Topic } from "@/lib/types";

export const identityOptions: {
  value: IdentityMode;
  label: string;
  description: string;
}[] = [
  {
    value: "anonymous",
    label: "Anonyme",
    description: "Aucun nom ne sera associé à votre contribution.",
  },
  {
    value: "pseudonym",
    label: "Sous un pseudonyme",
    description: "Choisissez comment vous souhaitez être désigné.",
  },
  {
    value: "name",
    label: "Avec mon nom",
    description: "Indiquez le nom que vous souhaitez laisser.",
  },
];

export const topicOptions: { value: Topic; label: string }[] = [
  { value: "amour", label: "Amour et relations" },
  { value: "mariage", label: "Mariage et engagement" },
  { value: "separation", label: "Séparation et divorce" },
  { value: "solitude", label: "Solitude" },
  { value: "temps", label: "Temps et regrets" },
  { value: "deuil", label: "Mort et deuil" },
  { value: "foi", label: "Foi et doute" },
  { value: "espoir", label: "Espoir et avenir" },
  { value: "autre", label: "Autre" },
];

export const formatOptions: { value: Format; label: string }[] = [
  { value: "temoignage", label: "Témoignage personnel" },
  { value: "lettre", label: "Lettre" },
  { value: "souvenir", label: "Souvenir" },
  { value: "reflexion", label: "Réflexion" },
  { value: "texte_libre", label: "Texte libre" },
];

export const topicPrompts: Partial<Record<Topic, string[]>> = {
  amour: [
    "Avez-vous déjà aimé quelqu'un avec qui vous n'avez pas pu construire une vie ?",
    "Peut-on aimer quelqu'un et devoir malgré tout partir ?",
    "À quel moment avez-vous compris que l'amour ne suffisait pas toujours ?",
  ],
  mariage: [
    "Que représente le mariage pour vous ?",
    "Avez-vous déjà fait une promesse que vous saviez impossible à tenir ?",
    "Qu'est-ce qui vous effraie dans l'engagement ?",
  ],
  separation: [
    "Peut-on se séparer sans cesser d'aimer ?",
    "Que reste-t-il d'une histoire lorsque celle-ci est terminée ?",
    "Comment apprend-on à vivre avec une absence ?",
  ],
  solitude: [
    "Vous êtes-vous déjà senti seul en étant entouré ?",
    "La solitude est-elle toujours une souffrance ?",
    "Qu'avez-vous découvert sur vous-même lorsque vous étiez seul ?",
  ],
  temps: [
    "Quelle partie de votre passé vous manque le plus ?",
    "Y a-t-il quelque chose que vous avez laissé derrière vous trop tôt ?",
    "Que changeriez-vous si vous pouviez revenir en arrière ?",
  ],
  deuil: [
    "Y a-t-il une personne que vous aimeriez revoir une dernière fois ?",
    "Que n'avez-vous jamais eu l'occasion de dire à quelqu'un qui n'est plus là ?",
    "Comment apprend-on à vivre avec l'absence définitive ?",
  ],
  foi: [
    "Avez-vous déjà prié sans savoir si vous croyiez encore ?",
    "Que devient la foi lorsque les réponses ne viennent pas ?",
    "Qu'est-ce qui vous permet de continuer à croire ?",
  ],
  espoir: [
    "Qu'est-ce qui vous pousse à avancer ?",
    "Avez-vous déjà retrouvé de l'espoir là où vous n'en attendiez plus ?",
    "À quoi ressemble la paix pour vous ?",
  ],
};

export const CONSENT_TEXT =
  "Je confirme que je partage volontairement ce texte. Je comprends qu'il sera utilisé exclusivement pour nourrir la réflexion personnelle et l'inspiration littéraire de l'auteur. Il ne sera pas publié, reproduit, cité, redistribué ou intégré au livre ou à une autre œuvre. Je reconnais conserver mes droits sur mon texte et avoir pris connaissance de la politique de confidentialité.";

/** Durée de conservation documentée (configurable). Pas de suppression automatique implémentée. */
export function getRetentionMonths() {
  const value = Number(process.env.DATA_RETENTION_MONTHS || 24);
  return Number.isFinite(value) && value > 0 ? value : 24;
}
