import React from "react";
import {
  Building2,
  MapPin,
  Calendar,
  Ruler,
  Euro,
  Zap,
  Quote,
  ExternalLink
} from "lucide-react";

const PROFILE_DATA = [
  { label: "Objekt", value: "Musterstraße 12, München", icon: MapPin, source: "Exposé S. 1" },
  { label: "Assetklasse", value: "Wohnen / Mixed Use", icon: Building2, source: "Exposé S. 4" },
  { label: "Baujahr", value: "1978", icon: Calendar, source: "Energieausweis S. 1" },
  { label: "Einheiten", value: "24 Wohnen, 2 Gewerbe", icon: Building2, source: "Mieterliste Zeile 18" },
  { label: "Mietfläche", value: "1.860 m²", icon: Ruler, source: "Mieterliste (Summe)" },
  { label: "Kaufpreis", value: "6.200.000 €", icon: Euro, source: "Maklerunterlagen" },
  { label: "Ist-Miete (p.a.)", value: "315.000 €", icon: Euro, source: "Mieterliste (Ist-Kalt)" },
  { label: "Energieklasse", value: "E (142 kWh/m²a)", icon: Zap, source: "Energieausweis S. 1" },
];

export default function PropertyProfile() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PROFILE_DATA.map((item, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm group hover:border-primary-200 transition-colors">
            <div className="flex items-start justify-between mb-4">
              <div className="bg-slate-50 p-2.5 rounded-xl text-slate-400 group-hover:text-primary-500 group-hover:bg-primary-50 transition-colors">
                <item.icon size={20} />
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 rounded text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <Quote size={10} />
                {item.source}
              </div>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{item.label}</p>
            <p className="text-lg font-bold text-slate-900">{item.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h4 className="text-lg font-bold text-slate-900 mb-6">Wesentliche Auffälligkeiten</h4>
          <div className="space-y-4">
            {[
              { text: "Fehlende Mietverträge für 3 Einheiten", source: "Abgleich Mieterliste/Uploads" },
              { text: "Energetischer Sanierungsbedarf kurzfristig", source: "Energieausweis / Baujahr" },
              { text: "Unklare Genehmigungslage Dachgeschoss", source: "Baugenehmigungsakte unvollständig" },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-primary-600 shrink-0" />
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-700">{item.text}</p>
                  <p className="text-xs text-slate-400 mt-1 uppercase tracking-tight font-bold italic">Quelle: {item.source}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl shadow-slate-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Building2 size={120} />
          </div>
          <h4 className="text-lg font-bold mb-6">Investment Kennzahlen (Draft)</h4>
          <div className="space-y-6 relative z-10">
            <div className="flex justify-between items-end border-b border-white/10 pb-4">
              <span className="text-slate-400 text-sm font-medium">Brutto-Anfangsrendite</span>
              <span className="text-2xl font-bold text-white">5,08 %</span>
            </div>
            <div className="flex justify-between items-end border-b border-white/10 pb-4">
              <span className="text-slate-400 text-sm font-medium">Faktor</span>
              <span className="text-2xl font-bold text-white">19,7x</span>
            </div>
            <div className="flex justify-between items-end border-b border-white/10 pb-4">
              <span className="text-slate-400 text-sm font-medium">Ø Miete / m²</span>
              <span className="text-2xl font-bold text-white">14,11 €</span>
            </div>
            <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2">
              Kalkulation öffnen
              <ExternalLink size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
