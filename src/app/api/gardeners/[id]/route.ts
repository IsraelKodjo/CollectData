import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthenticatedRequest } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const isAuth = await isAuthenticatedRequest(req);
    if (!isAuth) {
      return NextResponse.json(
        { error: "Non autorisé. Accès réservé aux administrateurs." },
        { status: 401 }
      );
    }

    const gardener = await prisma.gardener.findUnique({
      where: { id: params.id },
      include: { pesticides: true },
    });

    if (!gardener) {
      return NextResponse.json(
        { error: "Producteur non trouvé" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, gardener });
  } catch (error) {
    return NextResponse.json(
      { error: "Erreur lors de la récupération" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const isAuth = await isAuthenticatedRequest(req);
    if (!isAuth) {
      return NextResponse.json(
        { error: "Non autorisé. Accès réservé aux administrateurs." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const updated = await prisma.gardener.update({
      where: { id: params.id },
      data: {
        status: body.status,
        notes: body.notes,
      },
    });

    return NextResponse.json({ success: true, gardener: updated });
  } catch (error) {
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour" },
      { status: 500 }
    );
  }
}
