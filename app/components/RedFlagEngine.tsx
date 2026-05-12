import React from "react";
import {
  AlertTriangle,
  Flag,
  ChevronRight,
  Info,
  ArrowUpRight,
  ShieldAlert,
  Zap,
  Gavel,
  Hammer
} from "lucide-react";

const FLAGS = [
  {
    id: 1,
    title: "Mietverträge unvollständig",
    severity: "hoch",
    category: "Rechtlich",
    desc: "3 Mietverträge (GE 01, WE 07, WE 12) wurden trotz Aufführung in der Mieterliste nicht hochgeladen.",
    source: "Mieterliste vs. Uploads",
    next: "Nachforderung beim Verkäufer zwingend vor LOI",
    icon: Gavel
  },
  {
    id: 2,
    title: "Flächenwiderspruch erkannt",
    severity: "hoch",
    category: "Wirtschaftlich",
    desc: "Exposé gibt 1.950 m² an, Mieterliste summiert sich nur auf 1.860 m² (90 m² Differenz).",
    source: "Exposé S. 4 / Mieterliste",
    next: "Aktuelle Flächenberechnung nach DIN 277 anfordern",
    icon: ShieldAlert
  },
  {
    id: 3,
    title: "Energieeffizienzklasse E",
    severity: "mittel",
    category: "ESG",
    desc: "Potenzieller Sanierungsdruck bei Exit oder Refinanzierung durch EU-Gebäuderichtlinie.",
    source: "Energieausweis S. 1",
    next: "Kostenschätzung für energetische Sanierung (CapEx) erstellen",
    icon: Zap
  },
  {
    id: 4,
    title: "Unklare DG-Genehmigung",
    severity: "mittel",
    category: "Baurechtlich",
    desc: "Nutzungsänderung für das Dachgeschoss ist in den vorliegenden Akten nicht dokumentiert.",
    source: "Baugenehmigungsordner",
    next: "Einsicht in die Bauakte beim Bauordnungsamt",
    icon: Hammer
  },
  {
    id: 5,
    title: "Sonderkündigungsrecht GE 01",
    severity: "hoch",
    category: "Cashflow",
    desc: "Hauptmieter hat einmaliges Sonderkündigungsrecht bei Eigentümerwechsel.",
    source: "Mietvertrag GE 01, §4.3",
    next: "Verzichtserklärung oder Mietvertragsverlängerung verhandeln",
    icon: Gavel
  }
];

export default function RedFlagEngine() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Red-Flag-Analyse</h3>
          <p className="text-slate-500 mt-1">Automatisch identifizierte Risiken nach Schweregrad sortiert.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-red-50 px-4 py-2 rounded-xl border border-red-100">
            <span className="text-red-600 font-bold text-lg">3</span>
            <span className="text-red-500 text-xs font-bold uppercase ml-2">High Risk</span>
          </div>
          <div className="bg-amber-50 px-4 py-2 rounded-xl border border-amber-100">
            <span className="text-amber-600 font-bold text-lg">2</span>
            <span className="text-amber-500 text-xs font-bold uppercase ml-2">Medium Risk</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {FLAGS.map((flag) => (
          <div key={flag.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex">
              {/* Severity Bar */}
              <div className={`w-2 shrink-0 ${flag.severity === "hoch" ? "bg-red-500" : "bg-amber-400"}`} />

              <div className="flex-1 p-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl ${flag.severity === "hoch" ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"}`}>
                      <flag.icon size={22} />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-slate-900 leading-tight">{flag.title}</h4>
                      <div className="flex items-center gap-3 mt-1">
                        <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded
                          ${flag.severity === "hoch" ? "bg-red-100 text-red-700" : "bg-amber-100 text-amber-700"}`}>
                          {flag.severity}
                        </span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                          {flag.category}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg text-xs font-bold text-slate-500">
                    <Info size={14} />
                    Quelle: {flag.source}
                  </div>
                </div>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {flag.desc}
                </p>

                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 group-hover:border-primary-200 group-hover:bg-primary-50/30 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="p-1.5 bg-white rounded-lg text-primary-600 shadow-sm">
                      <ArrowUpRight size={16} />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Nächster Schritt</p>
                      <p className="text-sm font-bold text-slate-700">{flag.next}</p>
                    </div>
                  </div>
                  <button className="flex items-center gap-1 text-primary-600 text-xs font-bold hover:gap-2 transition-all">
                    Ticket erstellen
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
