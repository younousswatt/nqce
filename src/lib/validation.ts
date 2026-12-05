import { z } from "zod";

export const CONTENT_MIN = 20;
export const CONTENT_MAX = 12000;

export const identitySchema = z.enum(["anonymous", "pseudonym", "name"]);
export const topicSchema = z.enum([
  "amour",
  "mariage",
  "separation",
  "solitude",
  "temps",
  "deuil",
  "foi",
  "espoir",
  "autre",
]);
export const formatSchema = z.enum([
  "temoignage",
  "lettre",
  "souvenir",
  "reflexion",
  "texte_libre",
]);

export const contributionSchema = z
  .object({
    identity: identitySchema,
    displayName: z
      .string()
      .trim()
      .max(80, "Le nom affiché ne peut pas dépasser 80 caractères.")
      .optional()
      .nullable(),
    topic: topicSchema,
    format: formatSchema,
    content: z
      .string()
      .trim()
      .min(CONTENT_MIN, `Votre texte doit contenir au moins ${CONTENT_MIN} caractères.`)
      .max(CONTENT_MAX, `Votre texte ne peut pas dépasser ${CONTENT_MAX} caractères.`),
    contactEmail: z
      .string()
      .trim()
      .email("Adresse e-mail invalide.")
      .max(254)
      .optional()
      .nullable()
      .or(z.literal("")),
    consent: z.literal(true, {
      error: "Le consentement est obligatoire pour envoyer votre contribution.",
    }),
    website: z.string().max(200).optional(),
    turnstileToken: z.string().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.identity === "anonymous") {
      if (data.displayName && data.displayName.trim().length > 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Aucun nom n'est attendu en mode anonyme.",
          path: ["displayName"],
        });
      }
    } else {
      const name = data.displayName?.trim() ?? "";
      if (name.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message:
            data.identity === "pseudonym"
              ? "Indiquez un pseudonyme d'au moins 2 caractères."
              : "Indiquez un nom d'au moins 2 caractères.",
          path: ["displayName"],
        });
      }
    }
  });

export type ContributionInput = z.infer<typeof contributionSchema>;

export function normalizeContribution(data: ContributionInput) {
  const email =
    data.contactEmail && data.contactEmail.trim().length > 0
      ? data.contactEmail.trim().toLowerCase()
      : null;

  return {
    identity: data.identity,
    display_name:
      data.identity === "anonymous" ? null : (data.displayName?.trim() ?? null),
    topic: data.topic,
    format: data.format,
    content: data.content.replace(/\r\n/g, "\n"),
    contact_email: email,
    consent: true as const,
  };
}
