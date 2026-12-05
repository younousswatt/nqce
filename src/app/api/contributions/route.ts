import { NextResponse } from "next/server";
import { assertCollectionOpen } from "@/lib/collection";
import {
  checkRateLimit,
  getClientIp,
  pruneRateLimitStore,
} from "@/lib/rate-limit";
import { getSupabaseAdmin } from "@/lib/supabase";
import { verifyTurnstile } from "@/lib/turnstile";
import {
  contributionSchema,
  normalizeContribution,
} from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    pruneRateLimitStore();

    const ip = getClientIp(request);
    const rate = checkRateLimit(`contrib:${ip}`);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Trop de tentatives. Merci de patienter avant de renvoyer une contribution.",
          code: "RATE_LIMITED",
        },
        {
          status: 429,
          headers: { "Retry-After": String(rate.retryAfterSec || 60) },
        }
      );
    }

    const collection = assertCollectionOpen();
    if (!collection.ok) {
      return NextResponse.json(
        { error: collection.message, code: collection.code },
        { status: 403 }
      );
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Requête invalide.", code: "INVALID_JSON" },
        { status: 400 }
      );
    }

    const parsed = contributionSchema.safeParse(body);
    if (!parsed.success) {
      const message =
        parsed.error.issues[0]?.message ||
        "Les données envoyées sont invalides.";
      return NextResponse.json(
        { error: message, code: "VALIDATION_ERROR" },
        { status: 400 }
      );
    }

    // Honeypot: bots filling hidden field
    if (parsed.data.website && parsed.data.website.length > 0) {
      return NextResponse.json({ ok: true }, { status: 201 });
    }

    const turnstile = await verifyTurnstile(
      parsed.data.turnstileToken,
      ip
    );
    if (!turnstile.ok) {
      return NextResponse.json(
        {
          error: turnstile.message || "Vérification de sécurité échouée.",
          code: "TURNSTILE_FAILED",
        },
        { status: 400 }
      );
    }

    const row = normalizeContribution(parsed.data);
    const supabase = getSupabaseAdmin();

    const { error } = await supabase.from("contributions").insert({
      identity: row.identity,
      display_name: row.display_name,
      topic: row.topic,
      format: row.format,
      content: row.content,
      contact_email: row.contact_email,
      consent: row.consent,
    });

    if (error) {
      console.error("Supabase insert error:", error.message);
      return NextResponse.json(
        {
          error:
            "L'enregistrement a échoué. Votre texte n'a pas pu être sauvegardé. Réessayez plus tard.",
          code: "DB_ERROR",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Contribution API error:", error);
    return NextResponse.json(
      {
        error:
          "Une erreur serveur est survenue. Votre contribution n'a pas été enregistrée.",
        code: "SERVER_ERROR",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json(
    {
      error:
        "La lecture des contributions n'est pas disponible via cette API.",
      code: "METHOD_NOT_ALLOWED",
    },
    { status: 405 }
  );
}
