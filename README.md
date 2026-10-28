# Portail de Recensement des Jardiniers Maraîchers Exportateurs vers l'Union Européenne
### Ministère de l'Agriculture — Direction de la Protection des Végétaux & Exportations

Application web Next.js conçue spécifiquement pour la constitution de la base de données des producteurs maraîchers exportant des légumes d'agriculture conventionnelle vers l'Union Européenne, avec traçabilité complète des pesticides (photos des boîtes) et pièces d'identité.

---

## 🚀 Fonctionnalités Clés

1. **Formulaire Dédié "Page Bloquée" (`/`)** :
   - Parcours utilisateur 100% autonome, direct et sans distraction.
   - Recensement du producteur : Nom & Prénoms, Téléphone/WhatsApp, Numéro de pièce d'identité.
   - **Téléversement de la photo de la carte d'identité** (prise de photo directe via smartphone ou galerie).
   - Localisation de l'exploitation : Région, Préfecture, Commune, Village, Coopérative, Superficie.
   - Sélection des légumes conventionnels exportés vers l'UE (Piments, Tomates, Haricots verts, Gombos, Gboma, etc.).
   - **Section Traçabilité Phytosanitaire (Pesticides)** :
     - Possibilité d'enregistrer **au moins 10 pesticides** (et jusqu'à 15).
     - Pour chaque produit : Nom commercial / matière active, ravageur ciblé, **photo obligatoire de la boîte ou de l'emballage**.
   - **Compression automatique des photos** côté client (Canvas) pour permettre un envoi ultra-rapide même avec une connexion mobile 3G/4G lente sur le terrain.
   - Déclaration sur l'honneur et émission d'un **récépissé officiel avec numéro de dossier unique**.
   - Sortie / page de confirmation empêchant l'accès aux données des autres producteurs.

2. **Espace d'Administration & Export EXCEL (`/admin`)** :
   - Sécurisé par code d'accès administrateur (Code par défaut : `AGRI2024`).
   - Moteur de recherche multicritères et filtres par région.
   - Statistiques en direct (nombre de producteurs, volume de pesticides déclarés, régions).
   - Fiche complète de chaque producteur avec visualisation agrandie (lightbox) de la pièce d'identité et de toutes les boîtes de pesticides.
   - **Exportation instantanée en fichier EXCEL (.xlsx)** avec 2 feuilles automatisées :
     - *Feuille 1* : Données des producteurs, coordonnées, superficies, cultures et liens directs vers la photo de la CNI.
     - *Feuille 2* : Inventaire exhaustif des pesticides déclarés avec liens vers la photo de chaque emballage/boîte.
   - Bouton de copie du lien d'inscription en 1 clic pour diffusion sur WhatsApp ou SMS.

---

## 🛠️ Stack Technique

- **Framework** : Next.js 14 (App Router) + React 18 + TypeScript
- **Styles & UI** : Tailwind CSS + Lucide Icons
- **Base de Données** : SQLite via Prisma ORM (`prisma/dev.db`)
- **Génération Excel** : ExcelJS
- **Traitement d'images** : Compression Canvas côté navigateur

---

## 💻 Démarrage Rapide

### 1. Démarrer le serveur de développement
```bash
npm run dev
```
Le serveur s'exécute sur `http://localhost:3000`.

### 2. Accès aux pages
- **Formulaire d'enregistrement pour les maraîchers** : `http://localhost:3000/`
- **Tableau de bord & Export Excel** : `http://localhost:3000/admin` (Code : `AGRI2024`)
- **Téléchargement direct du fichier Excel** : `http://localhost:3000/api/export`

---

## 🌐 Comment partager le lien immédiatement (ex: à M. Tino KARKA)

Pour envoyer un lien test directement accessible sur smartphone via WhatsApp à votre interlocuteur :
1. Lancez le projet : `npm run dev`
2. Ouvrez un tunnel sécurisé gratuit avec **Cloudflare Tunnel** ou **ngrok** :
   ```bash
   npx untun@latest tunnel http://localhost:3000
   # ou
   npx localtunnel --port 3000
   ```
3. Copiez le lien HTTPS généré et envoyez-le par message !
