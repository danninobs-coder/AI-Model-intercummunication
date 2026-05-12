import React from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  FileWarning,
  History,
  FileSearch
} from "lucide-react";

const GAPS = [
  { area: "Mietverhältnisse", status: "kritisch", missing: "3 Mietverträge fehlen (WE 07, WE 12, GE 01)", impact: "Hoch" },
  { area: "Baurecht", status: "offen", missing: "Baugenehmigung DG-Ausbau, Baulastenverzeichnis", impact: "Hoch" },
  { area: "Technik", status: "offen", missing: "Sanierungsbericht, TGA-Unterlagen (Heizung)", impact: "Mittel" },
  { area: "ESG", status: "teilweise", missing: "Nachweis energetische Maßnahmen (2018)", impact: "Mittel" },
  { area: "Recht", status: "kritisch", missing: "Grundbuchauszug (älter als 6 Monate)", impact: "Hoch" },
];

export default function DocumentGapCheck() {
  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-amber-50 border border-amber-200 rounded-3xl p-8 flex items-start gap-6">
        <div className="bg-amber-100 p-4 rounded-2xl text-amber-600">
          <AlertCircle size={32} />
        </div>
        <div>
          <h3 className="text-xl font-bold text-amber-900">Analyse der Dokumentenvollständigkeit</h3>
          <p className="text-amber-800/80 mt-1 max-w-2xl font-medium">
            Basierend auf der Assetklasse <strong>Wohnen / Mixed Use</strong> und der Phase <strong>Erstscreening</strong> fehlen 12 von 24 Standard-Dokumenten für eine belastbare Due Diligence.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100 flex items-center justify-between">
          <h4 className="font-bold text-slate-900 flex items-center gap-2">
            <FileSearch size={20} className="text-primary-600" />
            Fehlende & Kritische Unterlagen
          </h4>
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
            Automatische Prüfung vs. DD-Checkliste
          </span>
        </div>
        <div className="divide-y divide-slate-100">
          {GAPS.map((gap, i) => (
            <div key={i} className="px-8 py-6 flex items-center gap-8 hover:bg-slate-50 transition-colors">
              <div className="w-40 shrink-0">
                <span className="text-sm font-bold text-slate-900">{gap.area}</span>
              </div>
              <div className="w-32 shrink-0">
                <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider
                  ${gap.status === "kritisch" ? "bg-red-50 text-red-600" :
                    gap.status === "offen" ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"}`}>
                  {gap.status}
                </span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-bold text-slate-700">{gap.missing}</p>
              </div>
              <div className="w-24 shrink-0 flex items-center gap-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase">Impact</span>
                <span className={`text-xs font-bold ${gap.impact === "Hoch" ? "text-red-600" : "text-amber-600"}`}>
                  {gap.impact}
                </span>
              </div>
              <button className="text-primary-600 text-xs font-bold hover:underline">
                Anfordern
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
              <History size={18} />
            </div>
            <h5 className="font-bold text-slate-800">Veraltete Dokumente</h5>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span className="text-sm font-medium text-slate-600">Grundbuchauszug</span>
              <span className="text-xs font-bold text-red-500">vor 8 Monaten</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span className="text-sm font-medium text-slate-600">Nebenkostenabrechnung</span>
              <span className="text-xs font-bold text-amber-500">nur 2023 vorh.</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-emerald-50 text-emerald-600 rounded-lg">
              <CheckCircle2 size={18} />
            </div>
            <h5 className="font-bold text-slate-800">Vollständige Bereiche</h5>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span className="text-sm font-medium text-slate-600">Brandbrandschutz</span>
              <span className="text-xs font-bold text-emerald-600">Aktuell</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span className="text-sm font-medium text-slate-600">Flächenberechnung</span>
              <span className="text-xs font-bold text-emerald-600">Geprüft</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
