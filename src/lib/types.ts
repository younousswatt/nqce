export type BookText = {
  slug: string;
  title: string;
  order: number;
  themeHint: string;
  paragraphs: string[];
  featured?: boolean;
};

export type IdentityMode = "anonymous" | "pseudonym" | "name";

export type Topic =
  | "amour"
  | "mariage"
  | "separation"
  | "solitude"
  | "temps"
  | "deuil"
  | "foi"
  | "espoir"
  | "autre";

export type Format =
  | "temoignage"
  | "lettre"
  | "souvenir"
  | "reflexion"
  | "texte_libre";

export type ContributionPayload = {
  identity: IdentityMode;
  displayName?: string | null;
  topic: Topic;
  format: Format;
  content: string;
  contactEmail?: string | null;
  consent: boolean;
  website?: string; // honeypot
  turnstileToken?: string;
};

export type CollectionStatus = {
  opensAt: Date;
  closesAt: Date;
  now: Date;
  isOpen: boolean;
  notYetOpen: boolean;
  closed: boolean;
  msRemaining: number;
  daysRemaining: number;
  hoursRemaining: number;
};
