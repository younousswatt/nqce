import { getPublicCollectionInfo } from "@/lib/collection";

function formatDate(date: Date) {
  return new Intl.DateTimeFormat("fr-FR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Dakar",
  }).format(date);
}

export function CollectionStatusBanner({ compact = false }: { compact?: boolean }) {
  const info = getPublicCollectionInfo();

  if (!info.configured || !info.opensAt || !info.closesAt) {
    return (
      <div
        role="status"
        className="border border-[color:var(--line)] bg-[color-mix(in_srgb,var(--ivory)_70%,white)] px-4 py-3 text-sm text-stone"
      >
        La période de collecte n&apos;est pas encore configurée. Renseignez{" "}
        <code>COLLECTION_OPENS_AT</code> avant la mise en ligne.
      </div>
    );
  }

  if (info.notYetOpen) {
    return (
      <div
        role="status"
        className="border border-[color:var(--line)] px-4 py-3 text-sm"
      >
        La collecte ouvrira le {formatDate(info.opensAt)}.
      </div>
    );
  }

  if (info.closed) {
    return (
      <div
        role="status"
        className="border border-[color:var(--line)] px-4 py-3 text-sm"
      >
        La première collecte est terminée depuis le {formatDate(info.closesAt)}.
        Les nouvelles contributions ne sont plus acceptées pour le moment.
      </div>
    );
  }

  if (compact) {
    return (
      <p className="text-sm text-stone" role="status">
        Collecte ouverte jusqu&apos;au {formatDate(info.closesAt)}
        {info.daysRemaining > 0
          ? ` — ${info.daysRemaining} jour${info.daysRemaining > 1 ? "s" : ""} restant${info.daysRemaining > 1 ? "s" : ""}`
          : info.hoursRemaining > 0
            ? ` — ${info.hoursRemaining} heure${info.hoursRemaining > 1 ? "s" : ""} restante${info.hoursRemaining > 1 ? "s" : ""}`
            : " — dernières heures"}
        .
      </p>
    );
  }

  return (
    <div
      role="status"
      className="border border-[color:var(--line)] px-4 py-4"
    >
      <p className="eyebrow mb-2">Collecte en cours</p>
      <p className="text-[0.98rem]">
        Ouverte jusqu&apos;au {formatDate(info.closesAt)}. Il reste{" "}
        {info.daysRemaining > 0 ? (
          <>
            <strong>{info.daysRemaining}</strong> jour
            {info.daysRemaining > 1 ? "s" : ""}
            {info.hoursRemaining > 0
              ? ` et ${info.hoursRemaining} heure${info.hoursRemaining > 1 ? "s" : ""}`
              : ""}
          </>
        ) : (
          <>
            <strong>{info.hoursRemaining}</strong> heure
            {info.hoursRemaining > 1 ? "s" : ""}
          </>
        )}
        .
      </p>
    </div>
  );
}
