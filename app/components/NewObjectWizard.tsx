"use client";

import React, { useState } from "react";
import {
  X,
  ChevronRight,
  ChevronLeft,
  Upload,
  MapPin,
  Target,
  CheckCircle2,
  FileText
} from "lucide-react";

interface WizardProps {
  onClose: () => void;
}

const STEPS = [
  { id: 1, title: "Basisdaten", icon: FileText },
  { id: 2, title: "Lage & Strategie", icon: Target },
  { id: 3, title: "Dokumente", icon: Upload },
  { id: 4, title: "Zusammenfassung", icon: CheckCircle2 }
];

export default function NewObjectWizard({ onClose }: WizardProps) {
  const [step, setStep] = useState(1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Neues Ankaufsobjekt anlegen</h2>
            <p className="text-slate-500 text-sm mt-1">Geführter Prozess zur Erstprüfung</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors shadow-sm">
            <X size={20} className="text-slate-400" />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar Steps */}
          <div className="w-64 bg-slate-50 border-r border-slate-100 p-8 space-y-8">
            {STEPS.map((s) => (
              <div key={s.id} className="flex items-center gap-4 group">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all
                  ${step >= s.id ? "bg-primary-600 text-white shadow-lg shadow-primary-200" : "bg-white text-slate-300 border border-slate-200"}`}>
                  <s.icon size={20} />
                </div>
                <div className="flex flex-col">
                  <span className={`text-xs font-bold uppercase tracking-wider ${step >= s.id ? "text-primary-600" : "text-slate-400"}`}>
                    Schritt {s.id}
                  </span>
                  <span className={`text-sm font-semibold ${step >= s.id ? "text-slate-900" : "text-slate-400"}`}>
                    {s.title}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Form Content */}
          <div className="flex-1 p-10 overflow-y-auto">
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-tight">Objektname</label>
                  <input type="text" placeholder="z.B. Musterstraße 12" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all" />
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-tight">Assetklasse</label>
                    <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all appearance-none bg-white">
                      <option>Wohnen</option>
                      <option>Büro</option>
                      <option>Retail</option>
                      <option>Logistik</option>
                      <option>Mixed Use</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-tight">Kaufpreis (€)</label>
                    <input type="text" placeholder="6.200.000" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all" />
                  </div>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center gap-2 text-slate-400 mb-2">
                  <MapPin size={18} />
                  <span className="text-sm font-medium">Standort & Strategie</span>
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-tight">Anschrift</label>
                  <input type="text" placeholder="Musterstraße 12, 80331 München" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-primary-500/10 focus:border-primary-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-tight">Zielstrategie</label>
                  <div className="grid grid-cols-2 gap-3">
                    {["Bestand halten", "Sanierung", "Aufteilung", "Entwicklung"].map((strategy) => (
                      <button key={strategy} className="p-4 border border-slate-200 rounded-xl text-left hover:border-primary-500 hover:bg-primary-50/50 transition-all group">
                        <span className="text-sm font-bold text-slate-700 group-hover:text-primary-700">{strategy}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="border-2 border-dashed border-slate-200 rounded-2xl p-12 text-center hover:border-primary-400 transition-colors bg-slate-50/50">
                  <div className="bg-white p-4 rounded-2xl shadow-sm w-fit mx-auto mb-4">
                    <Upload className="text-primary-600" size={32} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">Dokumente hochladen</h3>
                  <p className="text-slate-500 text-sm mb-6">Exposé, Mieterliste, Pläne, Energieausweis...</p>
                  <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-slate-800 transition-colors">
                    Dateien auswählen
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {["Commercial", "Technical", "Legal", "Financial"].map((cat) => (
                    <div key={cat} className="flex items-center justify-between p-4 bg-white border border-slate-100 rounded-xl shadow-sm">
                      <span className="text-sm font-bold text-slate-700">{cat}</span>
                      <span className="text-xs text-slate-400 italic">0 Dateien</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="text-center space-y-4 animate-in fade-in zoom-in duration-500 py-10">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900">Bereit zur Analyse</h3>
                <p className="text-slate-500 max-w-sm mx-auto">Alle Basisdaten wurden erfasst. Der Botter kann nun mit der Red-Flag-Prüfung und Dokumentenanalyse beginnen.</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-8 py-6 border-t border-slate-100 flex justify-between items-center bg-slate-50/50">
          <button
            disabled={step === 1}
            onClick={() => setStep(step - 1)}
            className="flex items-center gap-2 text-slate-500 font-bold disabled:opacity-0 transition-opacity"
          >
            <ChevronLeft size={20} />
            Zurück
          </button>

          {step < 4 ? (
            <button
              onClick={() => setStep(step + 1)}
              className="flex items-center gap-2 bg-slate-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
            >
              Weiter
              <ChevronRight size={20} />
            </button>
          ) : (
            <button
              onClick={onClose}
              className="bg-primary-600 text-white px-10 py-3 rounded-xl font-bold hover:bg-primary-700 transition-all shadow-lg shadow-primary-200"
            >
              Objekt anlegen
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
