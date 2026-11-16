"use client";

import React, { useState, useRef } from "react";
import {
  Camera,
  Trash2,
  Plus,
  Check,
  AlertCircle,
  FileCheck2,
  Printer,
  ChevronDown,
  RotateCcw,
} from "lucide-react";
import { compressImage } from "@/lib/imageCompression";
import {
  REGIONS,
  getPrefecturesByRegion,
  getCommunesByPrefecture,
  getCantonsByCommune,
} from "@/data/togoLocations";

interface PesticideItem {
  id: string;
  name: string;
  targetPest: string;
  photoFile: File | null;
  photoPreview: string | null;
}

const VEGETABLES = [
  "Piment (Habanero / Bec d'oiseau)",
  "Tomate",
  "Haricot vert",
  "Gombo",
  "Aubergine / Gboma",
  "Courgette / Concombre",
  "Oignon / Échalote",
  "Poivron",
  "Légumes-feuilles (Adémè)",
];

export default function RegistrationPage() {
  // Déclarant
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [idType, setIdType] = useState("CNI");
  const [nationalId, setNationalId] = useState("");
  const [idCardFile, setIdCardFile] = useState<File | null>(null);
  const [idCardPreview, setIdCardPreview] = useState<string | null>(null);

  // Exploitation
  const [regionId, setRegionId] = useState("");
  const [prefectureId, setPrefectureId] = useState("");
  const [communeId, setCommuneId] = useState("");
  const [cantonId, setCantonId] = useState("");
  const [village, setVillage] = useState("");
  const [farmArea, setFarmArea] = useState("");
  const [cooperative, setCooperative] = useState("");
  const [selectedVegs, setSelectedVegs] = useState<string[]>(["Piment (Habanero / Bec d'oiseau)"]);
  const [customVeg, setCustomVeg] = useState("");

  const availablePrefectures = regionId ? getPrefecturesByRegion(regionId) : [];
  const availableCommunes = prefectureId ? getCommunesByPrefecture(prefectureId) : [];
  const availableCantons = communeId ? getCantonsByCommune(communeId) : [];

  // Pesticides
  const [pesticides, setPesticides] = useState<PesticideItem[]>([
    { id: "1", name: "", targetPest: "", photoFile: null, photoPreview: null },
    { id: "2", name: "", targetPest: "", photoFile: null, photoPreview: null },
  ]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    id: string;
    fullName: string;
    phone: string;
    region: string;
    prefecture?: string;
    commune?: string;
    canton?: string;
    village?: string;
    createdAt: string;
    pesticidesCount: number;
    vegetables: string;
  } | null>(null);

  const idInputRef = useRef<HTMLInputElement>(null);

  const handleIdUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = await compressImage(e.target.files[0]);
      setIdCardFile(file);
      setIdCardPreview(URL.createObjectURL(file));
      setErrorMessage(null);
    }
  };

  const handlePesticidePhoto = async (index: number, e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = await compressImage(e.target.files[0]);
      const preview = URL.createObjectURL(file);
      const updated = [...pesticides];
      updated[index].photoFile = file;
      updated[index].photoPreview = preview;
      setPesticides(updated);
      setErrorMessage(null);
    }
  };

  const addPesticide = () => {
    if (pesticides.length >= 20) return;
    setPesticides([
      ...pesticides,
      {
        id: Date.now().toString(),
        name: "",
        targetPest: "",
        photoFile: null,
        photoPreview: null,
      },
    ]);
  };

  const removePesticide = (index: number) => {
    if (pesticides.length <= 1) {
      setPesticides([
        { id: Date.now().toString(), name: "", targetPest: "", photoFile: null, photoPreview: null },
      ]);
      return;
    }
    const updated = [...pesticides];
    updated.splice(index, 1);
    setPesticides(updated);
  };

  const updatePesticide = (index: number, field: keyof PesticideItem, value: string) => {
    const updated = [...pesticides];
    updated[index] = { ...updated[index], [field]: value };
    setPesticides(updated);
  };

  const toggleVegetable = (v: string) => {
    if (selectedVegs.includes(v)) {
      setSelectedVegs(selectedVegs.filter((item) => item !== v));
    } else {
      setSelectedVegs([...selectedVegs, v]);
    }
  };

  const addCustomVegetable = () => {
    const val = customVeg.trim();
    if (val && !selectedVegs.includes(val)) {
      setSelectedVegs([...selectedVegs, val]);
      setCustomVeg("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim()) {
      setErrorMessage("Veuillez renseigner votre nom complet.");
      return;
    }
    if (!phone.trim()) {
      setErrorMessage("Veuillez renseigner votre numéro de téléphone.");
      return;
    }
    if (!idCardFile) {
      setErrorMessage("La photo de votre pièce d'identité est obligatoire.");
      return;
    }
    if (!regionId) {
      setErrorMessage("Veuillez sélectionner votre région.");
      return;
    }
    if (!prefectureId) {
      setErrorMessage("Veuillez sélectionner votre préfecture.");
      return;
    }
    if (!communeId) {
      setErrorMessage("Veuillez sélectionner votre commune.");
      return;
    }
    if (!cantonId) {
      setErrorMessage("Veuillez sélectionner votre canton.");
      return;
    }

    const filledPesticides = pesticides.filter((p) => p.name.trim() !== "");
    if (filledPesticides.length === 0) {
      setErrorMessage("Veuillez déclarer au moins un pesticide utilisé.");
      return;
    }

    for (let i = 0; i < filledPesticides.length; i++) {
      if (!filledPesticides[i].photoFile) {
        setErrorMessage(
          `Veuillez ajouter la photo de la boîte pour : ${filledPesticides[i].name}`
        );
        return;
      }
    }

    setIsSubmitting(true);

    try {
      const regionLabel = REGIONS.find((r) => r.id === regionId)?.label || regionId;
      const prefectureLabel = availablePrefectures.find((p) => p.id === prefectureId)?.label || prefectureId;
      const communeLabel = availableCommunes.find((c) => c.id === communeId)?.label || communeId;
      const cantonLabel = availableCantons.find((c) => c.id === cantonId)?.label || cantonId;

      const fd = new FormData();
      fd.append("fullName", fullName.trim());
      fd.append("phone", phone.trim());
      fd.append("nationalId", `${idType}: ${nationalId.trim()}`);
      fd.append("region", regionLabel);
      fd.append("prefecture", prefectureLabel);
      fd.append("commune", communeLabel);
      fd.append("canton", cantonLabel);
      fd.append("village", village.trim());
      fd.append("cooperative", cooperative.trim());
      fd.append("farmArea", farmArea.trim());
      fd.append("vegetableTypes", selectedVegs.join(", "));
      fd.append("idCardPhoto", idCardFile);

      fd.append("pesticidesCount", filledPesticides.length.toString());
      filledPesticides.forEach((p, idx) => {
        fd.append(`pesticide_${idx}_name`, p.name.trim());
        if (p.photoFile) fd.append(`pesticide_${idx}_photo`, p.photoFile);
        if (p.targetPest) fd.append(`pesticide_${idx}_target`, p.targetPest.trim());
      });

      const res = await fetch("/api/register", {
        method: "POST",
        body: fd,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Erreur lors de l'enregistrement.");
      }

      setReceipt({
        id: data.gardener.id,
        fullName,
        phone,
        region: regionLabel,
        prefecture: prefectureLabel,
        commune: communeLabel,
        canton: cantonLabel,
        village: village.trim(),
        createdAt: data.gardener.createdAt,
        pesticidesCount: filledPesticides.length,
        vegetables: selectedVegs.join(", "),
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      setErrorMessage(err.message || "Erreur de connexion.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ---------------------------------------------------------------------------
  // ÉCRAN DE CONFIRMATION / RÉCÉPISSÉ
  // ---------------------------------------------------------------------------
  if (receipt) {
    const code = `REC-${receipt.id.slice(-6).toUpperCase()}`;
    return (
      <div className="min-h-screen bg-slate-50 py-12 px-4 flex items-center justify-center font-sans antialiased text-slate-800">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm text-center">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
            <Check className="w-6 h-6 stroke-[2.5]" />
          </div>

          <h1 className="text-xl font-bold text-slate-900">Enregistrement confirmé</h1>
          <p className="text-xs text-slate-500 mt-1 mb-6">
            Votre déclaration a été enregistrée avec succès.
          </p>

          <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 text-left space-y-2.5 text-xs mb-6">
            <div className="flex justify-between pb-2 border-b border-slate-200">
              <span className="text-slate-500">N° Dossier</span>
              <span className="font-mono font-bold text-emerald-700">{code}</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-slate-200">
              <span className="text-slate-500">Nom</span>
              <span className="font-medium text-slate-800">{receipt.fullName}</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-slate-200">
              <span className="text-slate-500">Téléphone</span>
              <span className="text-slate-800">{receipt.phone}</span>
            </div>
            <div className="flex justify-between pb-2 border-b border-slate-200">
              <span className="text-slate-500">Localisation</span>
              <span className="text-slate-800 text-right font-medium">
                {receipt.region} - {receipt.prefecture}
                <br />
                <span className="text-[11px] text-slate-600">
                  {receipt.commune} ({receipt.canton})
                  {receipt.village ? ` - ${receipt.village}` : ""}
                </span>
              </span>
            </div>
            <div className="flex justify-between pt-1">
              <span className="text-slate-500">Pesticides avec photo</span>
              <span className="font-semibold text-emerald-700">{receipt.pesticidesCount} produit(s)</span>
            </div>
          </div>

          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex-1 py-2.5 px-4 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-xs transition flex items-center justify-center gap-1.5"
            >
              <Printer className="w-4 h-4" /> Imprimer
            </button>
            <button
              type="button"
              onClick={() => {
                setReceipt(null);
                setFullName("");
                setPhone("");
                setNationalId("");
                setIdCardFile(null);
                setIdCardPreview(null);
                setRegionId("");
                setPrefectureId("");
                setCommuneId("");
                setCantonId("");
                setVillage("");
                setFarmArea("");
                setCooperative("");
                setPesticides([
                  { id: "1", name: "", targetPest: "", photoFile: null, photoPreview: null },
                  { id: "2", name: "", targetPest: "", photoFile: null, photoPreview: null },
                ]);
              }}
              className="flex-1 py-2.5 px-4 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold rounded-xl text-xs transition"
            >
              Nouveau
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // INTERFACE PRINCIPALE (ÉLÉGANTE, CLAIRE, HUMAINE ET HAUTE LISIBILITÉ)
  // ---------------------------------------------------------------------------
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans antialiased py-6 sm:py-10 px-4">
      <div className="max-w-xl mx-auto">
        {/* EN-TÊTE ÉPURÉ */}
        <div className="mb-6 text-center sm:text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-slate-200">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
              Direction de la Protection des Végétaux
            </span>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mt-0.5">
              Recensement des Producteurs Maraîchers
            </h1>
          </div>
          <span className="self-center sm:self-auto px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-medium border border-slate-200">
            Formulaire Officiel
          </span>
        </div>

        {/* ERREUR */}
        {errorMessage && (
          <div className="mb-6 p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* ===================================================================
              BLOC 1 : IDENTITÉ
              =================================================================== */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100">
              1. Informations du Producteur
            </h2>

            <div className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Nom et Prénoms <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="ex: KODJO Koffi Mensah"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Numéro de Téléphone <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="ex: 90 12 34 56"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Pièce d&apos;Identité
                </label>
                <div className="flex gap-2">
                  <div className="relative">
                    <select
                      value={idType}
                      onChange={(e) => setIdType(e.target.value)}
                      className="h-11 pl-3 pr-8 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none appearance-none cursor-pointer"
                    >
                      <option value="CNI">CNI</option>
                      <option value="PASSEPORT">Passeport</option>
                      <option value="ELECTEUR">Carte Électeur</option>
                      <option value="AUTRE">Autre</option>
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                  <input
                    type="text"
                    placeholder="Numéro de pièce (optionnel)"
                    value={nationalId}
                    onChange={(e) => setNationalId(e.target.value)}
                    className="flex-1 h-11 px-3.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 transition"
                  />
                </div>
              </div>

              {/* PHOTO DE LA PIÈCE D'IDENTITÉ */}
              <div className="pt-1">
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Photo de la Pièce d&apos;Identité <span className="text-red-500">*</span>
                </label>

                <input
                  ref={idInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleIdUpload}
                  className="hidden"
                />

                {!idCardPreview ? (
                  <button
                    type="button"
                    onClick={() => idInputRef.current?.click()}
                    className="w-full py-4 border-2 border-dashed border-slate-300 hover:border-emerald-600 bg-slate-50/50 hover:bg-emerald-50/30 rounded-xl transition flex flex-col items-center justify-center gap-1.5"
                  >
                    <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center">
                      <Camera className="w-4 h-4 stroke-[2]" />
                    </div>
                    <span className="text-xs font-semibold text-slate-800">
                      Prendre la photo de la carte d&apos;identité
                    </span>
                    <span className="text-[11px] text-slate-500">
                      Depuis votre smartphone ou fichier
                    </span>
                  </button>
                ) : (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center gap-3">
                    <img
                      src={idCardPreview}
                      alt="Pièce"
                      className="w-16 h-12 object-cover rounded-lg border border-slate-200"
                    />
                    <div className="flex-1 min-w-0 text-xs">
                      <span className="font-semibold text-emerald-700 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" /> Photo enregistrée
                      </span>
                      <p className="text-[11px] text-slate-500 truncate">{idCardFile?.name}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => idInputRef.current?.click()}
                      className="px-2.5 py-1 bg-white border border-slate-300 hover:bg-slate-100 rounded-lg text-xs font-medium text-slate-700"
                    >
                      Changer
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* ===================================================================
              BLOC 2 : LOCALISATION & CULTURES
              =================================================================== */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <h2 className="text-sm font-bold text-slate-900 pb-2 border-b border-slate-100">
              2. Localisation & Cultures
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Région <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={regionId}
                    onChange={(e) => {
                      setRegionId(e.target.value);
                      setPrefectureId("");
                      setCommuneId("");
                      setCantonId("");
                    }}
                    className="w-full h-11 pl-3 pr-8 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:border-emerald-600 appearance-none cursor-pointer"
                  >
                    <option value="">Sélectionnez la région...</option>
                    {REGIONS.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Préfecture <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={prefectureId}
                    disabled={!regionId}
                    onChange={(e) => {
                      setPrefectureId(e.target.value);
                      setCommuneId("");
                      setCantonId("");
                    }}
                    className="w-full h-11 pl-3 pr-8 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:border-emerald-600 appearance-none cursor-pointer disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed"
                  >
                    <option value="">
                      {!regionId ? "Choisissez d'abord la région" : "Sélectionnez la préfecture..."}
                    </option>
                    {availablePrefectures.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Commune <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={communeId}
                    disabled={!prefectureId}
                    onChange={(e) => {
                      setCommuneId(e.target.value);
                      setCantonId("");
                    }}
                    className="w-full h-11 pl-3 pr-8 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:border-emerald-600 appearance-none cursor-pointer disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed"
                  >
                    <option value="">
                      {!prefectureId ? "Choisissez d'abord la préfecture" : "Sélectionnez la commune..."}
                    </option>
                    {availableCommunes.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Canton <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    value={cantonId}
                    disabled={!communeId}
                    onChange={(e) => setCantonId(e.target.value)}
                    className="w-full h-11 pl-3 pr-8 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800 focus:outline-none focus:border-emerald-600 appearance-none cursor-pointer disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed"
                  >
                    <option value="">
                      {!communeId ? "Choisissez d'abord la commune" : "Sélectionnez le canton..."}
                    </option>
                    {availableCantons.map((ct) => (
                      <option key={ct.id} value={ct.id}>
                        {ct.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Village / Site
                </label>
                <input
                  type="text"
                  placeholder="ex: Kpomé, Djagblé..."
                  value={village}
                  onChange={(e) => setVillage(e.target.value)}
                  className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 transition"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Superficie Cultivée
                </label>
                <input
                  type="text"
                  placeholder="ex: 1.5 Hectare"
                  value={farmArea}
                  onChange={(e) => setFarmArea(e.target.value)}
                  className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 transition"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Coopérative / Groupement
                </label>
                <input
                  type="text"
                  placeholder="Nom de la coopérative ou 'Individuel'"
                  value={cooperative}
                  onChange={(e) => setCooperative(e.target.value)}
                  className="w-full h-11 px-3.5 bg-white border border-slate-300 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600 transition"
                />
              </div>
            </div>

            {/* CHOIX DES LÉGUMES */}
            <div className="pt-2">
              <label className="block text-xs font-semibold text-slate-700 mb-2">
                Légumes cultivés
              </label>

              <div className="flex flex-wrap gap-1.5">
                {VEGETABLES.map((v) => {
                  const active = selectedVegs.includes(v);
                  return (
                    <button
                      type="button"
                      key={v}
                      onClick={() => toggleVegetable(v)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition border ${
                        active
                          ? "bg-emerald-700 border-emerald-700 text-white"
                          : "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100"
                      }`}
                    >
                      {active ? "✓ " : "+ "}
                      {v}
                    </button>
                  );
                })}
              </div>

              <div className="flex gap-2 mt-2.5 max-w-sm">
                <input
                  type="text"
                  placeholder="Autre légume..."
                  value={customVeg}
                  onChange={(e) => setCustomVeg(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addCustomVegetable();
                    }
                  }}
                  className="flex-1 h-9 px-3 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600"
                />
                <button
                  type="button"
                  onClick={addCustomVegetable}
                  className="px-3 h-9 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-lg border border-slate-300 transition"
                >
                  Ajouter
                </button>
              </div>
            </div>
          </div>

          {/* ===================================================================
              BLOC 3 : PESTICIDES UTILISÉS (AVEC PHOTO DE CHAQUE BOÎTE)
              =================================================================== */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h2 className="text-sm font-bold text-slate-900">
                3. Pesticides Utilisés
              </h2>
              <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                {pesticides.length} produit(s)
              </span>
            </div>

            <div className="space-y-3">
              {pesticides.map((pest, index) => {
                const inputId = `pest-file-${pest.id}`;
                return (
                  <div
                    key={pest.id}
                    className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-700">
                        Produit #{index + 1}
                      </span>
                      {pesticides.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removePesticide(index)}
                          className="text-red-600 hover:text-red-700 text-xs font-medium flex items-center gap-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" /> Retirer
                        </button>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <input
                          type="text"
                          placeholder="Nom du pesticide *"
                          value={pest.name}
                          onChange={(e) => updatePesticide(index, "name", e.target.value)}
                          className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600"
                        />
                      </div>

                      <div>
                        <input
                          type="text"
                          placeholder="Cible ou maladie (optionnel)"
                          value={pest.targetPest}
                          onChange={(e) => updatePesticide(index, "targetPest", e.target.value)}
                          className="w-full h-10 px-3 bg-white border border-slate-300 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-emerald-600"
                        />
                      </div>

                      {/* PHOTO BOÎTE PESTICIDE */}
                      <div className="sm:col-span-2">
                        <input
                          id={inputId}
                          type="file"
                          accept="image/*"
                          capture="environment"
                          onChange={(e) => handlePesticidePhoto(index, e)}
                          className="hidden"
                        />

                        {!pest.photoPreview ? (
                          <button
                            type="button"
                            onClick={() => document.getElementById(inputId)?.click()}
                            className="w-full py-2.5 bg-white border border-dashed border-slate-300 hover:border-emerald-600 rounded-lg text-xs font-medium text-slate-700 flex items-center justify-center gap-1.5 transition"
                          >
                            <Camera className="w-3.5 h-3.5 text-emerald-700" />
                            Prendre la photo de la boîte
                          </button>
                        ) : (
                          <div className="bg-white border border-slate-200 rounded-lg p-2 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <img
                                src={pest.photoPreview}
                                alt="Boîte"
                                className="w-10 h-10 object-cover rounded border border-slate-200"
                              />
                              <div className="text-xs">
                                <span className="font-semibold text-emerald-700 flex items-center gap-1">
                                  <Check className="w-3 h-3 stroke-[2.5]" /> Photo boîte prête
                                </span>
                                <p className="text-[11px] text-slate-400 truncate max-w-[180px]">
                                  {pest.photoFile?.name}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => document.getElementById(inputId)?.click()}
                              className="px-2 py-1 bg-slate-50 border border-slate-300 hover:bg-slate-100 rounded text-[11px] text-slate-700"
                            >
                              Changer
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div>
              <button
                type="button"
                onClick={addPesticide}
                className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 flex items-center justify-center gap-1.5 transition"
              >
                <Plus className="w-4 h-4 text-emerald-700" />
                Ajouter un autre pesticide ({pesticides.length}/10+)
              </button>
            </div>
          </div>

          {/* ===================================================================
              BLOC 4 : ENGAGEMENT & VALIDATION
              =================================================================== */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer select-none">
              <input
                type="checkbox"
                required
                className="mt-0.5 rounded text-emerald-700 focus:ring-0"
              />
              <span>Je certifie sur l&apos;honneur l&apos;exactitude des informations fournies.</span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold rounded-xl text-sm transition shadow-sm flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Enregistrement en cours...
                </>
              ) : (
                <>
                  <FileCheck2 className="w-4 h-4" />
                  Enregistrer mon dossier
                </>
              )}
            </button>
          </div>
        </form>

        <footer className="mt-8 text-center text-xs text-slate-400">
          <p>Direction de la Protection des Végétaux</p>
        </footer>
      </div>
    </div>
  );
}
