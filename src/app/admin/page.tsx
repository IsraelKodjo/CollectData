"use client";

import React, { useState, useEffect } from "react";
import {
  FileSpreadsheet,
  Search,
  Users,
  FlaskConical,
  MapPin,
  RefreshCw,
  Eye,
  CheckCircle,
  Copy,
  Lock,
  X,
  LogOut,
  Loader2,
} from "lucide-react";
import { REGIONS } from "@/data/togoLocations";

interface Pesticide {
  id: string;
  name: string;
  photo: string;
  targetPest?: string;
  frequency?: string;
}

interface Gardener {
  id: string;
  fullName: string;
  phone: string;
  nationalId?: string;
  idCardPhoto: string;
  region: string;
  prefecture?: string;
  commune?: string;
  canton?: string;
  village?: string;
  cooperative?: string;
  vegetableTypes: string;
  farmArea?: string;
  status: string;
  notes?: string;
  createdAt: string;
  pesticides: Pesticide[];
}

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [passwordInput, setPasswordInput] = useState("");
  const [authError, setAuthError] = useState("");
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [gardeners, setGardeners] = useState<Gardener[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [regionFilter, setRegionFilter] = useState("ALL");
  const [selectedGardener, setSelectedGardener] = useState<Gardener | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{ url: string; title: string } | null>(null);

  // Vérifier la session auprès du serveur au chargement
  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/me");
        const data = await res.json();
        setIsAuthenticated(Boolean(data.authenticated));
      } catch {
        setIsAuthenticated(false);
      }
    }
    checkAuth();
  }, []);

  // Connexion via API sécurisée (mot de passe vérifié côté serveur uniquement)
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setAuthError("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passwordInput }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Échec de connexion.");
      }

      setIsAuthenticated(true);
      setPasswordInput("");
    } catch (err: any) {
      setAuthError(err.message || "Erreur de connexion.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } finally {
      setIsAuthenticated(false);
      setGardeners([]);
    }
  };

  const fetchGardeners = async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `/api/gardeners?search=${encodeURIComponent(search)}&region=${regionFilter}`
      );
      if (res.status === 401) {
        setIsAuthenticated(false);
        return;
      }
      const data = await res.json();
      if (data.success) {
        setGardeners(data.gardeners);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchGardeners();
    }
  }, [isAuthenticated, regionFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchGardeners();
  };

  const copyShareLink = () => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    navigator.clipboard.writeText(`${origin}/`);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  // Chargement initial de la vérification de session
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-slate-400 animate-spin" />
      </div>
    );
  }

  // Écran d'authentification
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-6 sm:p-8">
          <div className="w-12 h-12 bg-emerald-100 text-emerald-800 rounded-xl flex items-center justify-center mx-auto mb-3">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-center text-slate-800">
            Espace d&apos;Administration
          </h1>
          <p className="text-center text-xs text-slate-500 mb-6">
            Ministère de l&apos;Agriculture
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-700 mb-1">
                Mot de passe administrateur
              </label>
              <input
                type="password"
                required
                placeholder="Entrez le mot de passe"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                className="w-full h-11 px-3.5 bg-slate-50 border border-slate-300 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
              />
            </div>

            {authError && (
              <p className="text-xs text-red-600 bg-red-50 p-2.5 rounded-lg border border-red-200">
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full h-11 bg-emerald-800 hover:bg-emerald-900 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Vérification...
                </>
              ) : (
                "Connexion Sécurisée"
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const totalPesticides = gardeners.reduce((acc, g) => acc + g.pesticides.length, 0);
  const uniqueRegions = Array.from(new Set(gardeners.map((g) => g.region)));

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      <header className="bg-slate-900 text-white sticky top-0 z-30 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-emerald-700 rounded-lg flex items-center justify-center font-bold text-white text-xs">
            AG
          </div>
          <div>
            <h1 className="text-sm font-bold">
              Administration - Recensement Maraîchers
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={copyShareLink}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium flex items-center gap-1.5 transition"
          >
            {copySuccess ? (
              <>
                <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                Lien copié
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                Copier le lien
              </>
            )}
          </button>

          <a
            href="/api/export"
            download
            className="px-3 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white rounded-lg text-xs font-bold flex items-center gap-1.5 shadow transition"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            Exporter EXCEL (.xlsx)
          </a>

          <button
            onClick={handleLogout}
            className="px-2.5 py-1.5 bg-red-950/70 hover:bg-red-900 text-red-200 rounded-lg text-xs transition flex items-center gap-1"
          >
            <LogOut className="w-3.5 h-3.5" /> Déconnexion
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 sm:p-6 max-w-7xl w-full mx-auto space-y-4">
        {/* STATS */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 text-emerald-800 rounded-lg flex items-center justify-center shrink-0">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500 uppercase font-semibold">Producteurs Inscrits</p>
              <h3 className="text-xl font-bold text-slate-800">{gardeners.length}</h3>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 bg-teal-100 text-teal-800 rounded-lg flex items-center justify-center shrink-0">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500 uppercase font-semibold">Pesticides Répertoriés</p>
              <h3 className="text-xl font-bold text-slate-800">{totalPesticides}</h3>
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 bg-sky-100 text-sky-800 rounded-lg flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-[11px] text-slate-500 uppercase font-semibold">Régions Couvertes</p>
              <h3 className="text-xl font-bold text-slate-800">{uniqueRegions.length}</h3>
            </div>
          </div>
        </div>

        {/* FILTRES & RECHERCHE */}
        <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <form onSubmit={handleSearchSubmit} className="flex-1 w-full flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Recherche par nom, téléphone, CNI, village..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-700"
              />
            </div>
            <button
              type="submit"
              className="px-3 py-1.5 bg-slate-800 text-white text-xs font-semibold rounded-lg hover:bg-slate-900 transition"
            >
              Rechercher
            </button>
          </form>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="px-2.5 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-800 focus:outline-none"
            >
              <option value="ALL">Toutes les régions</option>
              {REGIONS.map((r) => (
                <option key={r.id} value={r.label}>
                  {r.label}
                </option>
              ))}
            </select>

            <button
              onClick={fetchGardeners}
              title="Rafraîchir"
              className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition"
            >
              <RefreshCw className={`w-4 h-4 ${loading ? "animate-spin" : ""}`} />
            </button>
          </div>
        </div>

        {/* TABLEAU */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 uppercase font-bold border-b border-slate-200">
                <tr>
                  <th className="py-2.5 px-3">Récépissé</th>
                  <th className="py-2.5 px-3">Producteur</th>
                  <th className="py-2.5 px-3">Localisation</th>
                  <th className="py-2.5 px-3">Légumes</th>
                  <th className="py-2.5 px-3">Pesticides</th>
                  <th className="py-2.5 px-3 text-center">Photo CNI</th>
                  <th className="py-2.5 px-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {gardeners.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-400">
                      {loading ? "Chargement..." : "Aucun dossier trouvé."}
                    </td>
                  </tr>
                ) : (
                  gardeners.map((g) => (
                    <tr key={g.id} className="hover:bg-slate-50 transition">
                      <td className="py-2.5 px-3 font-mono font-bold text-emerald-800">
                        {g.id.substring(0, 8).toUpperCase()}
                        <p className="text-[10px] text-slate-400 font-sans font-normal">
                          {new Date(g.createdAt).toLocaleDateString("fr-FR")}
                        </p>
                      </td>
                      <td className="py-2.5 px-3">
                        <p className="font-bold text-slate-800">{g.fullName}</p>
                        <p className="text-slate-500">{g.phone}</p>
                        {g.nationalId && (
                          <p className="text-[10px] text-slate-400">{g.nationalId}</p>
                        )}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="font-semibold text-slate-700">{g.region}</span>
                        <p className="text-slate-500">
                          {[g.prefecture, g.commune].filter(Boolean).join(" - ") || "-"}
                        </p>
                        {(g.canton || g.village) && (
                          <p className="text-[11px] text-slate-400">
                            {[g.canton ? `Canton: ${g.canton}` : null, g.village].filter(Boolean).join(" | ")}
                          </p>
                        )}
                        {g.cooperative && (
                          <p className="text-[10px] text-emerald-700">{g.cooperative}</p>
                        )}
                      </td>
                      <td className="py-2.5 px-3 max-w-xs">
                        <p className="text-slate-700 truncate">{g.vegetableTypes || "-"}</p>
                        {g.farmArea && (
                          <span className="text-[10px] text-slate-500">{g.farmArea}</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3">
                        <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 font-semibold">
                          {g.pesticides.length} produit(s)
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxImage({
                              url: g.idCardPhoto,
                              title: `Pièce d'Identité : ${g.fullName}`,
                            })
                          }
                          className="inline-block w-10 h-7 rounded border border-slate-300 overflow-hidden"
                        >
                          <img
                            src={g.idCardPhoto}
                            alt="CNI"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        <button
                          onClick={() => setSelectedGardener(g)}
                          className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded font-medium text-xs transition inline-flex items-center gap-1"
                        >
                          <Eye className="w-3 h-3" /> Fiche
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* MODALE DÉTAIL */}
      {selectedGardener && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3 overflow-y-auto">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-xl">
            <div className="sticky top-0 bg-[#14261f] text-white p-4 flex items-center justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-300">
                  Dossier N° {selectedGardener.id.substring(0, 8).toUpperCase()}
                </span>
                <h2 className="text-base font-bold">{selectedGardener.fullName}</h2>
              </div>
              <button
                onClick={() => setSelectedGardener(null)}
                className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            <div className="p-5 space-y-5 text-xs">
              <div className="grid grid-cols-2 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200">
                <div>
                  <span className="text-slate-400 font-semibold">Téléphone :</span>
                  <p className="font-bold text-slate-800">{selectedGardener.phone}</p>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold">Pièce d&apos;Identité :</span>
                  <p className="font-bold text-slate-800">{selectedGardener.nationalId || "-"}</p>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold">Localisation :</span>
                  <p className="text-slate-800 font-medium">
                    {selectedGardener.region}
                    {selectedGardener.prefecture ? ` - ${selectedGardener.prefecture}` : ""}
                    {selectedGardener.commune ? ` - ${selectedGardener.commune}` : ""}
                    {selectedGardener.canton ? ` (${selectedGardener.canton})` : ""}
                    {selectedGardener.village ? ` - ${selectedGardener.village}` : ""}
                  </p>
                </div>
                <div>
                  <span className="text-slate-400 font-semibold">Coopérative :</span>
                  <p className="text-slate-800 font-medium">{selectedGardener.cooperative || "Individuel"}</p>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-400 font-semibold">Légumes cultivés :</span>
                  <p className="font-bold text-[#1e3a2f]">{selectedGardener.vegetableTypes}</p>
                </div>
              </div>

              <div>
                <h3 className="font-bold uppercase text-slate-600 mb-2">Photo de la Pièce d&apos;Identité</h3>
                <div
                  onClick={() =>
                    setLightboxImage({
                      url: selectedGardener.idCardPhoto,
                      title: `Pièce d'Identité : ${selectedGardener.fullName}`,
                    })
                  }
                  className="max-w-xs h-36 rounded border border-slate-300 overflow-hidden cursor-pointer"
                >
                  <img
                    src={selectedGardener.idCardPhoto}
                    alt="CNI"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div>
                <h3 className="font-bold uppercase text-slate-600 mb-2">
                  Pesticides Déclarés ({selectedGardener.pesticides.length})
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedGardener.pesticides.map((p, idx) => (
                    <div
                      key={p.id}
                      className="bg-slate-50 border border-slate-200 p-3 rounded space-y-2"
                    >
                      <div>
                        <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 bg-slate-200 rounded">
                          #{idx + 1}
                        </span>
                        <p className="font-bold text-slate-900 mt-1">{p.name}</p>
                        {p.targetPest && (
                          <p className="text-[11px] text-slate-600">Cible : {p.targetPest}</p>
                        )}
                      </div>

                      <div
                        onClick={() =>
                          setLightboxImage({
                            url: p.photo,
                            title: `Boîte : ${p.name} (${selectedGardener.fullName})`,
                          })
                        }
                        className="h-28 rounded border border-slate-300 overflow-hidden cursor-pointer"
                      >
                        <img
                          src={p.photo}
                          alt={p.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setSelectedGardener(null)}
                className="px-4 py-1.5 bg-slate-800 text-white rounded text-xs font-semibold"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* LIGHTBOX */}
      {lightboxImage && (
        <div
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-[60] bg-black/85 flex items-center justify-center p-3 cursor-pointer"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl max-h-[90vh] bg-slate-950 rounded-lg overflow-hidden border border-slate-800 flex flex-col"
          >
            <div className="p-2.5 bg-slate-900 flex items-center justify-between text-white border-b border-slate-800">
              <p className="text-xs font-bold truncate">{lightboxImage.title}</p>
              <button
                onClick={() => setLightboxImage(null)}
                className="w-6 h-6 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="p-2 flex items-center justify-center">
              <img
                src={lightboxImage.url}
                alt={lightboxImage.title}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
