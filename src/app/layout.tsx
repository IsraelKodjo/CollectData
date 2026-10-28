import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Recensement des Producteurs Maraîchers",
  description: "Portail officiel d'enregistrement des producteurs maraîchers et de leurs intrants.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-emerald-700 selection:text-white">
        {children}
      </body>
    </html>
  );
}
