import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { uploadImage } from "@/lib/storage";
import { checkRateLimit } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/jpg"];
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 Mo max
const MAX_PESTICIDES_ALLOWED = 25;

function validateImageFile(file: File | null, fieldName: string): string | null {
  if (!file || typeof file === "string") {
    return `${fieldName} : fichier manquant.`;
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return `${fieldName} : le fichier dépasse la limite de 5 Mo.`;
  }
  if (!ALLOWED_MIME_TYPES.includes(file.type.toLowerCase())) {
    return `${fieldName} : format de fichier non autorisé. Seuls JPG, PNG et WEBP sont acceptés.`;
  }
  return null;
}

export async function POST(req: NextRequest) {
  try {
    // Protection anti-spam par IP (max 30 enregistrements par heure par IP)
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(",")[0].trim() : "127.0.0.1";
    const rateCheck = checkRateLimit(`register_${ip}`, 30, 60 * 60 * 1000);

    if (!rateCheck.allowed) {
      return NextResponse.json(
        { error: "Limite d'enregistrements atteinte pour cette heure. Veuillez réessayer plus tard." },
        { status: 429 }
      );
    }

    const formData = await req.formData();

    const rawFullName = formData.get("fullName") as string;
    const rawPhone = formData.get("phone") as string;
    const rawNationalId = (formData.get("nationalId") as string) || null;
    const rawRegion = formData.get("region") as string;
    const prefecture = (formData.get("prefecture") as string)?.slice(0, 80) || null;
    const commune = (formData.get("commune") as string)?.slice(0, 80) || null;
    const canton = (formData.get("canton") as string)?.slice(0, 80) || null;
    const village = (formData.get("village") as string)?.slice(0, 100) || null;
    const cooperative = (formData.get("cooperative") as string)?.slice(0, 120) || null;
    const vegetableTypes = (formData.get("vegetableTypes") as string)?.slice(0, 500) || "";
    const farmArea = (formData.get("farmArea") as string)?.slice(0, 50) || null;
    const notes = (formData.get("notes") as string)?.slice(0, 500) || null;

    if (!rawFullName || !rawPhone || !rawRegion) {
      return NextResponse.json(
        { error: "Veuillez remplir tous les champs obligatoires (Nom, Téléphone, Région)." },
        { status: 400 }
      );
    }

    const fullName = rawFullName.trim().slice(0, 120);
    const phone = rawPhone.trim().slice(0, 30);
    const nationalId = rawNationalId ? rawNationalId.trim().slice(0, 60) : null;
    const region = rawRegion.trim().slice(0, 50);

    // Validation stricte de la photo de pièce d'identité
    const idCardFile = formData.get("idCardPhoto") as File | null;
    const idCardError = validateImageFile(idCardFile, "Pièce d'identité");
    if (idCardError) {
      return NextResponse.json({ error: idCardError }, { status: 400 });
    }

    // Upload cloud de la carte d'identité
    const idCardPhotoUrl = await uploadImage(idCardFile!, "cartes-identite");

    // Validation et upload des pesticides
    const pesticidesCount = Math.min(
      Math.max(parseInt((formData.get("pesticidesCount") as string) || "0", 10), 0),
      MAX_PESTICIDES_ALLOWED
    );

    const pesticideRecords: { name: string; photo: string; targetPest?: string; frequency?: string }[] = [];

    for (let i = 0; i < pesticidesCount; i++) {
      const name = (formData.get(`pesticide_${i}_name`) as string)?.trim().slice(0, 100);
      const photoFile = formData.get(`pesticide_${i}_photo`) as File | null;
      const targetPest = (formData.get(`pesticide_${i}_target`) as string)?.trim().slice(0, 100) || undefined;
      const frequency = (formData.get(`pesticide_${i}_frequency`) as string)?.trim().slice(0, 100) || undefined;

      if (name) {
        const photoError = validateImageFile(photoFile, `Pesticide #${i + 1} (${name})`);
        if (photoError) {
          return NextResponse.json({ error: photoError }, { status: 400 });
        }

        const photoUrl = await uploadImage(photoFile!, "boites-pesticides");
        pesticideRecords.push({
          name,
          photo: photoUrl,
          targetPest,
          frequency,
        });
      }
    }

    // Enregistrement en base de données
    let gardener;
    try {
      gardener = await prisma.gardener.create({
        data: {
          fullName,
          phone,
          nationalId,
          idCardPhoto: idCardPhotoUrl,
          region,
          prefecture,
          commune,
          canton,
          village,
          cooperative,
          vegetableTypes,
          farmArea,
          notes,
          pesticides: {
            create: pesticideRecords,
          },
        },
        include: {
          pesticides: true,
        },
      });
    } catch (dbError: any) {
      if (dbError?.message?.includes("canton") || dbError?.code === "P2009" || dbError?.code === "P2019") {
        gardener = await prisma.gardener.create({
          data: {
            fullName,
            phone,
            nationalId,
            idCardPhoto: idCardPhotoUrl,
            region,
            prefecture,
            commune: canton ? `${commune} (${canton})` : commune,
            village,
            cooperative,
            vegetableTypes,
            farmArea,
            notes,
            pesticides: {
              create: pesticideRecords,
            },
          },
          include: {
            pesticides: true,
          },
        });
      } else {
        throw dbError;
      }
    }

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
      { error: "Une erreur est survenue lors du traitement du dossier." },
      { status: 500 }
    );
  }
}
