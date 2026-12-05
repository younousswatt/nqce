export function isTurnstileEnabled() {
  return Boolean(
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY &&
      process.env.TURNSTILE_SECRET_KEY
  );
}

export async function verifyTurnstile(
  token: string | undefined,
  ip?: string
): Promise<{ ok: boolean; message?: string }> {
  if (!isTurnstileEnabled()) {
    return { ok: true };
  }

  if (!token) {
    return {
      ok: false,
      message: "Vérification de sécurité manquante. Veuillez réessayer.",
    };
  }

  const secret = process.env.TURNSTILE_SECRET_KEY!;
  const body = new URLSearchParams({
    secret,
    response: token,
  });
  if (ip && ip !== "unknown") {
    body.set("remoteip", ip);
  }

  try {
    const res = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body,
        headers: { "content-type": "application/x-www-form-urlencoded" },
      }
    );
    const data = (await res.json()) as { success?: boolean };
    if (!data.success) {
      return {
        ok: false,
        message: "La vérification de sécurité a échoué. Veuillez réessayer.",
      };
    }
    return { ok: true };
  } catch {
    return {
      ok: false,
      message:
        "Impossible de vérifier la sécurité pour le moment. Réessayez dans un instant.",
    };
  }
}
