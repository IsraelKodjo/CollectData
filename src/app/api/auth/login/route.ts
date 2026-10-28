import { NextRequest, NextResponse } from "next/server";
import { createSessionToken, verifyAdminPassword, getAuthCookieName } from "@/lib/auth";
import { checkRateLimit, resetRateLimit } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    // Récupération de l'adresse IP du client
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";

    // Vérification du Rate Limit (5 tentatives par tranche de 15 minutes)
    const rateCheck = checkRateLimit(`login_${ip}`, 5, 15 * 60 * 1000);
    if (!rateCheck.allowed) {
      const minutes = Math.ceil(rateCheck.retryAfterSeconds / 60);
      return NextResponse.json(
        {
          error: `Trop de tentatives de connexion infructueuses. Compte temporairement verrouillé pour ${minutes} minute(s).`,
        },
        {
          status: 429,
          headers: {
            "Retry-After": rateCheck.retryAfterSeconds.toString(),
          },
        }
      );
    }

    const body = await req.json();
    const { password } = body;

    if (!password || typeof password !== "string") {
      return NextResponse.json({ error: "Mot de passe requis" }, { status: 400 });
    }

    const isValid = verifyAdminPassword(password);
    if (!isValid) {
      return NextResponse.json(
        {
          error: `Mot de passe incorrect. (${rateCheck.remaining} essai(s) restant(s))`,
        },
        { status: 401 }
      );
    }

    // Réinitialiser le compteur de tentatives en cas de succès
    resetRateLimit(`login_${ip}`);

    const token = await createSessionToken();
    const response = NextResponse.json({ success: true, message: "Authentification réussie" });

    response.cookies.set({
      name: getAuthCookieName(),
      value: token,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return response;
  } catch (error) {
    console.error("Erreur login :", error);
    return NextResponse.json({ error: "Erreur serveur" }, { status: 500 });
  }
}
