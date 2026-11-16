import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import ExcelJS from "exceljs";
import { isAuthenticatedRequest } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const isAuth = await isAuthenticatedRequest(req);
    if (!isAuth) {
      return NextResponse.json(
        { error: "Non autorisé. Accès réservé aux administrateurs." },
        { status: 401 }
      );
    }

    const host = req.headers.get("host") || "localhost:3000";
    const protocol = req.headers.get("x-forwarded-proto") || "http";
    const baseUrl = `${protocol}://${host}`;

    let gardeners;
    try {
      gardeners = await prisma.gardener.findMany({
        include: {
          pesticides: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      });
    } catch {
      // Fallback si la colonne canton n'a pas encore été migrée sur la base distante
      gardeners = (await prisma.gardener.findMany({
        select: {
          id: true,
          fullName: true,
          phone: true,
          nationalId: true,
          idCardPhoto: true,
          region: true,
          prefecture: true,
          commune: true,
          village: true,
          cooperative: true,
          vegetableTypes: true,
          farmArea: true,
          status: true,
          notes: true,
          createdAt: true,
          pesticides: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      })) as any[];
    }

    const workbook = new ExcelJS.Workbook();
    workbook.creator = "Ministère de l'Agriculture";
    workbook.created = new Date();

    const sheetGardeners = workbook.addWorksheet("Producteurs Recensés", {
      views: [{ state: "frozen", ySplit: 3 }],
    });

    sheetGardeners.mergeCells("A1:Q1");
    const titleCell = sheetGardeners.getCell("A1");
    titleCell.value = "MINISTÈRE DE L'AGRICULTURE | RECENSEMENT DES PRODUCTEURS MARAÎCHERS";
    titleCell.font = { name: "Arial", size: 14, bold: true, color: { argb: "FFFFFFFF" } };
    titleCell.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF14532D" },
    };
    titleCell.alignment = { vertical: "middle", horizontal: "center" };
    sheetGardeners.getRow(1).height = 36;

    sheetGardeners.mergeCells("A2:Q2");
    const subtitleCell = sheetGardeners.getCell("A2");
    subtitleCell.value = `Généré le ${new Date().toLocaleDateString("fr-FR")} à ${new Date().toLocaleTimeString("fr-FR")} - Total : ${gardeners.length} producteur(s)`;
    subtitleCell.font = { name: "Arial", size: 10, italic: true, color: { argb: "FF334155" } };
    subtitleCell.alignment = { vertical: "middle", horizontal: "center" };
    sheetGardeners.getRow(2).height = 22;

    const headers = [
      "N° Récépissé",
      "Date Inscription",
      "Nom & Prénoms",
      "Téléphone",
      "N° Pièce Identité",
      "Lien Photo CNI",
      "Région",
      "Préfecture",
      "Commune",
      "Canton",
      "Village / Site",
      "Coopérative",
      "Légumes Cultivés",
      "Superficie",
      "Nb Pesticides Déclarés",
      "Détail des Pesticides Utilisés",
      "Statut Dossier",
    ];

    sheetGardeners.getRow(3).values = headers;
    sheetGardeners.getRow(3).height = 28;

    sheetGardeners.getRow(3).eachCell((cell) => {
      cell.font = { name: "Arial", size: 11, bold: true, color: { argb: "FFFFFFFF" } };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF15803D" },
      };
      cell.alignment = { vertical: "middle", horizontal: "center", wrapText: true };
      cell.border = {
        top: { style: "thin", color: { argb: "FFCBD5E1" } },
        bottom: { style: "medium", color: { argb: "FF0F172A" } },
        left: { style: "thin", color: { argb: "FFCBD5E1" } },
        right: { style: "thin", color: { argb: "FFCBD5E1" } },
      };
    });

    gardeners.forEach((g: any, idx: number) => {
      const pesticidesSummary = g.pesticides?.map((p: any, i: number) => `${i + 1}. ${p.name}`).join(" | ") || "";
      const cniFullUrl = g.idCardPhoto.startsWith("http")
        ? g.idCardPhoto
        : `${baseUrl}${g.idCardPhoto}`;

      const rowValues = [
        g.id.substring(0, 8).toUpperCase(),
        g.createdAt.toLocaleDateString("fr-FR"),
        g.fullName,
        g.phone,
        g.nationalId || "Non renseigné",
        cniFullUrl,
        g.region,
        g.prefecture || "-",
        g.commune || "-",
        (g as any).canton || "-",
        g.village || "-",
        g.cooperative || "Individuel",
        g.vegetableTypes || "-",
        g.farmArea || "-",
        g.pesticides.length,
        pesticidesSummary || "Aucun pesticide déclaré",
        g.status,
      ];

      const row = sheetGardeners.addRow(rowValues);
      row.height = 24;

      const isEven = idx % 2 === 0;
      row.eachCell((cell, colNumber) => {
        cell.font = { name: "Arial", size: 10 };
        cell.alignment = { vertical: "middle", horizontal: colNumber === 6 ? "center" : "left" };
        cell.border = {
          top: { style: "thin", color: { argb: "FFE2E8F0" } },
          bottom: { style: "thin", color: { argb: "FFE2E8F0" } },
          left: { style: "thin", color: { argb: "FFE2E8F0" } },
          right: { style: "thin", color: { argb: "FFE2E8F0" } },
        };
        if (!isEven) {
          cell.fill = {
            type: "pattern",
            pattern: "solid",
            fgColor: { argb: "FFF8FAFC" },
          };
        }
      });

      const cniCell = row.getCell(6);
      cniCell.value = {
        text: "Voir Photo CNI",
        hyperlink: cniFullUrl,
        tooltip: "Ouvrir la photo",
      };
      cniCell.font = { name: "Arial", size: 10, color: { argb: "FF0284C7" }, underline: true };
    });

    sheetGardeners.columns = [
      { width: 14 },
      { width: 16 },
      { width: 26 },
      { width: 18 },
      { width: 20 },
      { width: 18 },
      { width: 16 },
      { width: 18 },
      { width: 18 },
      { width: 18 },
      { width: 20 },
      { width: 22 },
      { width: 28 },
      { width: 14 },
      { width: 16 },
      { width: 40 },
      { width: 16 },
    ];

    const sheetPesticides = workbook.addWorksheet("Inventaire Pesticides", {
      views: [{ state: "frozen", ySplit: 2 }],
    });

    sheetPesticides.mergeCells("A1:G1");
    const pTitle = sheetPesticides.getCell("A1");
    pTitle.value = "INVENTAIRE DES PESTICIDES PAR PRODUCTEUR";
    pTitle.font = { name: "Arial", size: 12, bold: true, color: { argb: "FFFFFFFF" } };
    pTitle.fill = {
      type: "pattern",
      pattern: "solid",
      fgColor: { argb: "FF065F46" },
    };
    pTitle.alignment = { vertical: "middle", horizontal: "center" };
    sheetPesticides.getRow(1).height = 30;

    const pHeaders = [
      "N° Enregistrement",
      "Nom du Producteur",
      "Téléphone",
      "Nom Commercial du Pesticide",
      "Ravageur / Cible",
      "Fréquence / Dosage",
      "Lien Photo de la Boîte",
    ];

    sheetPesticides.getRow(2).values = pHeaders;
    sheetPesticides.getRow(2).height = 24;
    sheetPesticides.getRow(2).eachCell((cell) => {
      cell.font = { name: "Arial", size: 10, bold: true, color: { argb: "FFFFFFFF" } };
      cell.fill = {
        type: "pattern",
        pattern: "solid",
        fgColor: { argb: "FF059669" },
      };
      cell.alignment = { vertical: "middle", horizontal: "center" };
    });

    let pRowIndex = 0;
    gardeners.forEach((g: any) => {
      g.pesticides?.forEach((p: any) => {
        const photoFullUrl = p.photo.startsWith("http")
          ? p.photo
          : `${baseUrl}${p.photo}`;

        const pRow = sheetPesticides.addRow([
          g.id.substring(0, 8).toUpperCase(),
          g.fullName,
          g.phone,
          p.name,
          p.targetPest || "-",
          p.frequency || "-",
          photoFullUrl,
        ]);
        pRow.height = 22;

        pRow.eachCell((cell) => {
          cell.font = { name: "Arial", size: 10 };
          cell.border = {
            top: { style: "thin", color: { argb: "FFE2E8F0" } },
            bottom: { style: "thin", color: { argb: "FFE2E8F0" } },
            left: { style: "thin", color: { argb: "FFE2E8F0" } },
            right: { style: "thin", color: { argb: "FFE2E8F0" } },
          };
          if (pRowIndex % 2 !== 0) {
            cell.fill = {
              type: "pattern",
              pattern: "solid",
              fgColor: { argb: "FFF0FDF4" },
            };
          }
        });

        const boxCell = pRow.getCell(7);
        boxCell.value = {
          text: "Voir Photo Boîte",
          hyperlink: photoFullUrl,
          tooltip: "Ouvrir la photo",
        };
        boxCell.font = { name: "Arial", size: 10, color: { argb: "FF0284C7" }, underline: true };
        pRowIndex++;
      });
    });

    sheetPesticides.columns = [
      { width: 16 },
      { width: 28 },
      { width: 18 },
      { width: 30 },
      { width: 24 },
      { width: 22 },
      { width: 22 },
    ];

    const buffer = await workbook.xlsx.writeBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="Recensement_Producteurs_Maraichers_${new Date().toISOString().slice(0, 10)}.xlsx"`,
      },
    });
  } catch (error) {
    console.error("Erreur export Excel :", error);
    return NextResponse.json({ error: "Échec de l'export Excel" }, { status: 500 });
  }
}
