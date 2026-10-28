const { PrismaClient } = require("@prisma/client");
const fs = require("fs");
const path = require("path");

const prisma = new PrismaClient();

async function main() {
  const uploadDir = path.join(process.cwd(), "public", "uploads");
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }

  // Création d'une image SVG placeholder si nécessaire
  const placeholderSvg = Buffer.from(
    `<svg width="400" height="260" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#e2e8f0"/>
      <text x="50%" y="45%" font-size="18" font-family="Arial" fill="#475569" font-weight="bold" text-anchor="middle">REPUBLIQUE - PIECE D'IDENTITE</text>
      <text x="50%" y="60%" font-size="14" font-family="Arial" fill="#64748b" text-anchor="middle">Exemple Document Officiel</text>
    </svg>`
  );

  const pesticideSvg = Buffer.from(
    `<svg width="400" height="260" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#dcfce7"/>
      <text x="50%" y="45%" font-size="18" font-family="Arial" fill="#166534" font-weight="bold" text-anchor="middle">EMBALLAGE PESTICIDE</text>
      <text x="50%" y="60%" font-size="14" font-family="Arial" fill="#15803d" text-anchor="middle">Photo Boite Produit Homologue</text>
    </svg>`
  );

  fs.writeFileSync(path.join(uploadDir, "sample_cni_1.svg"), placeholderSvg);
  fs.writeFileSync(path.join(uploadDir, "sample_cni_2.svg"), placeholderSvg);
  fs.writeFileSync(path.join(uploadDir, "sample_box_1.svg"), pesticideSvg);
  fs.writeFileSync(path.join(uploadDir, "sample_box_2.svg"), pesticideSvg);
  fs.writeFileSync(path.join(uploadDir, "sample_box_3.svg"), pesticideSvg);

  console.log("Suppression des anciennes données de test...");
  await prisma.pesticide.deleteMany({});
  await prisma.gardener.deleteMany({});

  console.log("Création des dossiers maraîchers de démonstration...");

  await prisma.gardener.create({
    data: {
      fullName: "KODJO Mensah Yao",
      phone: "+228 90 12 34 56",
      nationalId: "CNI-TG-2018-849201",
      idCardPhoto: "/uploads/sample_cni_1.svg",
      region: "Maritime",
      prefecture: "Zio",
      commune: "Zio 1",
      village: "Davié / Kpomé",
      cooperative: "Coopérative Maraîchère Espoir du Zio",
      vegetableTypes: "Piments (Habanero / Bec d'oiseau), Tomates, Gombos",
      farmArea: "2.5 Hectares",
      status: "VALIDE",
      notes: "Producteur régulier pour export Rungis / UE",
      pesticides: {
        create: [
          {
            name: "Mancozèbe 80 WP (Fongicide)",
            photo: "/uploads/sample_box_1.svg",
            targetPest: "Mildiou et Alternariose",
            frequency: "Tous les 14 jours avant floraison",
          },
          {
            name: "Lambda-Cyhalothrine 50 EC (Insecticide)",
            photo: "/uploads/sample_box_2.svg",
            targetPest: "Chenilles perforatrices et pucerons",
            frequency: "1 traitement au repiquage",
          },
          {
            name: "Diméthoate 400 EC",
            photo: "/uploads/sample_box_3.svg",
            targetPest: "Mouches des fruits et aleurodes",
            frequency: "Traitement localisé",
          },
        ],
      },
    },
  });

  await prisma.gardener.create({
    data: {
      fullName: "AMEGANVI Ayawa Sylvie",
      phone: "+228 91 88 77 66",
      nationalId: "CNI-TG-2021-432190",
      idCardPhoto: "/uploads/sample_cni_2.svg",
      region: "Maritime",
      prefecture: "Golfe",
      commune: "Golfe 7",
      village: "Ségbé / Aflao",
      cooperative: "Union des Femmes Maraîchères",
      vegetableTypes: "Aubergines / Gboma, Haricots verts, Courgettes",
      farmArea: "1.2 Hectare",
      status: "EN_ATTENTE",
      notes: "En attente de vérification certification phytosanitaire",
      pesticides: {
        create: [
          {
            name: "Azoxystrobine 250 SC",
            photo: "/uploads/sample_box_1.svg",
            targetPest: "Oïdium et anthracnose",
            frequency: "Application préventive",
          },
          {
            name: "Bacillus thuringiensis (Bio-insecticide)",
            photo: "/uploads/sample_box_2.svg",
            targetPest: "Noctuelle de la tomate",
            frequency: "Dès apparition des larves",
          },
        ],
      },
    },
  });

  console.log("Base de données initialisée avec succès !");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
