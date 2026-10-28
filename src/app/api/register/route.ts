import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { uploadImage } from "@/lib/storage";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();

    const fullName = formData.get("fullName") as string;
    const phone = formData.get("phone") as string;
    const nationalId = (formData.get("nationalId") as string) || null;
    const region = formData.get("region") as string;
    const prefecture = (formData.get("prefecture") as string) || null;
    const commune = (formData.get("commune") as string) || null;
    const village = (formData.get("village") as string) || null;
    const cooperative = (formData.get("cooperative") as string) || null;
    const vegetableTypes = (formData.get("vegetableTypes") as string) || "";
    const farmArea = (formData.get("farmArea") as string) || null;
    const notes = (formData.get("notes") as string) || null;

    if (!fullName || !phone || !region) {
      return NextResponse.json(
        { error: "Veuillez remplir tous les champs obligatoires (Nom, Téléphone, Région)." },
        { status: 400 }
      );
    }

    const idCardFile = formData.get("idCardPhoto") as File | null;
    if (!idCardFile || typeof idCardFile === "string") {
      return NextResponse.json(
        { error: "La photo de la pièce d'identité est obligatoire." },
        { status: 400 }
      );
    }

    // Upload cloud de la carte d'identité
    const idCardPhotoUrl = await uploadImage(idCardFile, "cartes-identite");

    // Upload cloud des pesticides
    const pesticidesCount = parseInt((formData.get("pesticidesCount") as string) || "0", 10);
    const pesticideRecords: { name: string; photo: string; targetPest?: string; frequency?: string }[] = [];

    for (let i = 0; i < pesticidesCount; i++) {
      const name = formData.get(`pesticide_${i}_name`) as string;
      const photoFile = formData.get(`pesticide_${i}_photo`) as File | null;
      const targetPest = (formData.get(`pesticide_${i}_target`) as string) || undefined;
      const frequency = (formData.get(`pesticide_${i}_frequency`) as string) || undefined;

      if (name && photoFile && typeof photoFile !== "string") {
        const photoUrl = await uploadImage(photoFile, "boites-pesticides");
        pesticideRecords.push({
          name: name.trim(),
          photo: photoUrl,
          targetPest,
          frequency,
        });
      }
    }

    // Sauvegarde en base de données de production
    const gardener = await prisma.gardener.create({
      data: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        nationalId: nationalId ? nationalId.trim() : null,
        idCardPhoto: idCardPhotoUrl,
        region: region.trim(),
        prefecture: prefecture ? prefecture.trim() : null,
        commune: commune ? commune.trim() : null,
        village: village ? village.trim() : null,
        cooperative: cooperative ? cooperative.trim() : null,
        vegetableTypes: vegetableTypes.trim(),
        farmArea: farmArea ? farmArea.trim() : null,
        notes: notes ? notes.trim() : null,
        pesticides: {
          create: pesticideRecords,
        },
      },
      include: {
        pesticides: true,
      },
    });

    return NextResponse.json({
      success: true,
      message: "Enregistrement effectué avec succès",
      gardener: {
        id: gardener.id,
        fullName: gardener.fullName,
        createdAt: gardener.createdAt,
        pesticidesCount: gardener.pesticides.length,
      },
    });
  } catch (error) {
    console.error("Erreur enregistrement :", error);
    return NextResponse.json(
      { error: "Une erreur est survenue lors de l'enregistrement." },
      { status: 500 }
    );
  }
}
