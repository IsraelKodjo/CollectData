import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticatedRequest } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const isAuth = await isAuthenticatedRequest(req);
    if (!isAuth) {
      return NextResponse.json(
        { error: "Non autorisé. Veuillez vous connecter." },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || "";
    const region = searchParams.get("region") || "";

    const where: any = {};

    if (search) {
      where.OR = [
        { fullName: { contains: search } },
        { phone: { contains: search } },
        { nationalId: { contains: search } },
        { village: { contains: search } },
        { cooperative: { contains: search } },
      ];
    }

    if (region && region !== "ALL") {
      where.region = region;
    }

    const gardeners = await prisma.gardener.findMany({
      where,
      include: {
        pesticides: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const totalPesticides = gardeners.reduce(
      (acc, g) => acc + g.pesticides.length,
      0
    );

    return NextResponse.json({
      success: true,
      count: gardeners.length,
      totalPesticides,
      gardeners,
    });
  } catch (error) {
    console.error("Erreur récupération jardiniers :", error);
    return NextResponse.json(
      { error: "Impossible de récupérer les enregistrements." },
      { status: 500 }
    );
  }
}
