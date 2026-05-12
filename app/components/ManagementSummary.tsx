import React from "react";
import {
  FileCheck,
  ThumbsUp,
  ThumbsDown,
  AlertCircle,
  ChevronRight,
  ArrowRight,
  FileDown,
  Mail,
  CheckCircle2
} from "lucide-react";

export default function ManagementSummary() {
  return (
    <div className="space-y-8 animate-in fade-in zoom-in duration-500 max-w-5xl mx-auto pb-12">
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        {/* Memo Header */}
        <div className="p-10 border-b border-slate-100 flex justify-between items-start">
          <div>
            <h3 className="text-3xl font-bold text-slate-900">Investment Memo (Draft)</h3>
            <p className="text-slate-500 mt-2 text-lg">Automatisch generierte Entscheidungsvorlage</p>
          </div>
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors">
              <FileDown size={18} />
              PDF Export
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors">
              Freigabe anfordern
            </button>
          </div>
        </div>

        {/* Executive Summary */}
        <div className="p-10 space-y-10">
          <div className="bg-amber-50 rounded-3xl p-8 border border-amber-100 flex gap-6">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-amber-600 shadow-sm shrink-0">
              <AlertCircle size={32} />
            </div>
            <div>
              <h4 className="text-xl font-bold text-amber-900">Vorläufige Einschätzung: HOLD</h4>
              <p className="text-amber-800/80 mt-2 leading-relaxed font-medium">
                Interessantes Objekt in sehr guter Lage, aber vor einem verbindlichen LOI nicht belastbar bewertbar.
                Kritische Dokumentenlücken (Mietverträge) und Flächenwidersprüche müssen zwingend vor dem nächsten Entscheidungsschritt geklärt werden.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-6">
              <h5 className="flex items-center gap-2 text-emerald-600 font-bold uppercase tracking-widest text-xs">
                <ThumbsUp size={16} /> Positive Punkte
              </h5>
              <ul className="space-y-4">
                {[
                  "Vollvermietung laut Mieterliste (8,5% techn. Leerstand)",
                  "Langfristiger Gewerbemieter (Bäckerei) vorhanden",
                  "Mietniveau teilweise >15% unter Marktniveau",
                  "Potenzial durch Dachgeschossausbau (laut Exposé)",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span className="text-slate-700 font-medium leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6">
              <h5 className="flex items-center gap-2 text-red-500 font-bold uppercase tracking-widest text-xs">
                <ThumbsDown size={16} /> Kritische Punkte
              </h5>
              <ul className="space-y-4">
                {[
                  "Mietvertragslage unvollständig (3 Verträge fehlen)",
                  "Flächenangaben widersprüchlich (90 m² Differenz)",
                  "Energetischer Zustand kritisch (Baujahr 1978, Klasse E)",
                  "Baugenehmigung für DG-Ausbau fehlt",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="mt-1.5 w-2 h-2 rounded-full bg-red-400 shrink-0" />
                    <span className="text-slate-700 font-medium leading-snug">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-10 border-t border-slate-100">
            <h5 className="flex items-center gap-2 text-primary-600 font-bold uppercase tracking-widest text-xs mb-8">
              <CheckCircle2 size={16} /> Empfohlene nächste Schritte
            </h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Fehlende Mietverträge anfordern & prüfen",
                "Flächenberechnung plausibilisieren (DIN 277)",
                "Technische Kurzbegehung (Fokus TGA & Energetik)",
                "Baurecht Dachgeschoss (Bauvoranfrage)",
                "CapEx-Schätzung für Sanierung aktualisieren",
                "Kaufpreisannahme nach Klärung final bewerten",
              ].map((step, i) => (
                <div key={i} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 group cursor-pointer hover:bg-white hover:border-primary-200 transition-all">
                  <span className="text-sm font-bold text-slate-700">{step}</span>
                  <ArrowRight size={16} className="text-slate-300 group-hover:text-primary-600 transition-colors" />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-50 p-10 flex justify-between items-center border-t border-slate-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-200 border-2 border-white" />
            <div>
              <p className="text-sm font-bold text-slate-900">Analysiert durch DD-Botter v1.2</p>
              <p className="text-xs text-slate-500">Zeitstempel: 12.05.2026, 11:35 Uhr</p>
            </div>
          </div>
          <div className="flex gap-4">
            <button className="p-3 text-slate-400 hover:text-slate-600 transition-colors">
              <Mail size={20} />
            </button>
            <button className="flex items-center gap-2 bg-primary-600 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-primary-700 transition-colors shadow-lg shadow-primary-200">
              Prüfbericht senden
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
