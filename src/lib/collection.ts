import type { CollectionStatus } from "@/lib/types";

const DEFAULT_DURATION_DAYS = 30;

function parseDate(value: string | undefined, label: string): Date {
  if (!value) {
    throw new Error(
      `Variable d'environnement manquante : ${label}. Définissez COLLECTION_OPENS_AT (ISO 8601).`
    );
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Date invalide pour ${label} : ${value}`);
  }
  return date;
}

export function getCollectionConfig() {
  const opensAt = parseDate(process.env.COLLECTION_OPENS_AT, "COLLECTION_OPENS_AT");
  const durationDays = Number(
    process.env.COLLECTION_DURATION_DAYS || DEFAULT_DURATION_DAYS
  );
  if (!Number.isFinite(durationDays) || durationDays <= 0) {
    throw new Error("COLLECTION_DURATION_DAYS doit être un nombre positif.");
  }
  const closesAt = new Date(
    opensAt.getTime() + durationDays * 24 * 60 * 60 * 1000
  );
  return { opensAt, closesAt, durationDays };
}

export function getCollectionStatus(now = new Date()): CollectionStatus {
  const { opensAt, closesAt } = getCollectionConfig();
  const notYetOpen = now < opensAt;
  const closed = now >= closesAt;
  const isOpen = !notYetOpen && !closed;
  const msRemaining = Math.max(0, closesAt.getTime() - now.getTime());
  const daysRemaining = Math.floor(msRemaining / (24 * 60 * 60 * 1000));
  const hoursRemaining = Math.floor(
    (msRemaining % (24 * 60 * 60 * 1000)) / (60 * 60 * 1000)
  );

  return {
    opensAt,
    closesAt,
    now,
    isOpen,
    notYetOpen,
    closed,
    msRemaining,
    daysRemaining,
    hoursRemaining,
  };
}

export function assertCollectionOpen(now = new Date()) {
  const status = getCollectionStatus(now);
  if (status.notYetOpen) {
    return {
      ok: false as const,
      code: "NOT_YET_OPEN" as const,
      message:
        "La collecte n'a pas encore commencé. Merci de revenir à la date d'ouverture.",
      status,
    };
  }
  if (status.closed) {
    return {
      ok: false as const,
      code: "CLOSED" as const,
      message:
        "La première collecte est terminée. Les nouvelles contributions ne sont plus acceptées pour le moment.",
      status,
    };
  }
  return { ok: true as const, status };
}

/** Safe client-facing snapshot without throwing if env is missing during build. */
export function getPublicCollectionInfo(now = new Date()) {
  try {
    return { configured: true as const, ...getCollectionStatus(now) };
  } catch {
    return {
      configured: false as const,
      opensAt: null,
      closesAt: null,
      now,
      isOpen: false,
      notYetOpen: true,
      closed: false,
      msRemaining: 0,
      daysRemaining: 0,
      hoursRemaining: 0,
    };
  }
}
