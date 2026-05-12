"use client";

import React, { useState } from "react";
import {
  Building2,
  Plus,
  Search,
  Filter,
  ChevronRight,
  Clock,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  MapPin
} from "lucide-react";
import NewObjectWizard from "./components/NewObjectWizard";
import Link from "next/link";

const OBJECTS = [
  {
    id: 1,
    name: "Musterstraße 12",
    city: "München",
    type: "Wohnen / Mixed Use",
    price: "6.200.000 €",
    status: "Erstscreening",
    progress: 35,
    risks: 3,
    lastModified: "Vor 2 Stunden",
  },
  {
    id: 2,
    name: "Büropark West",
    city: "Frankfurt",
    type: "Büro",
    price: "12.500.000 €",
    status: "LOI Phase",
    progress: 65,
    risks: 1,
    lastModified: "Gestern",
  },
  {
    id: 3,
    name: "Handelshof am Ring",
    city: "Berlin",
    type: "Retail",
    price: "4.800.000 €",
    status: "Ankaufs-DD",
    progress: 80,
    risks: 5,
    lastModified: "Vor 3 Tagen",
  }
];

export default function Dashboard() {
  const [showWizard, setShowWizard] = useState(false);

  return (
    <div className="flex-1 overflow-y-auto p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">Ankaufs-Dashboard</h1>
            <p className="text-slate-500">Willkommen zurück. Hier ist die Übersicht Ihrer aktuellen Prüfprozesse.</p>
          </div>
          <button
            onClick={() => setShowWizard(true)}
            className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-4 py-2.5 rounded-xl font-semibold transition-all shadow-sm shadow-primary-200"
          >
            <Plus size={20} />
            Neues Objekt prüfen
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Aktive Prüfungen", value: "8", icon: Search, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Kritische Red Flags", value: "12", icon: AlertTriangle, color: "text-amber-600", bg: "bg-amber-50" },
            { label: "Abgeschlossen (Monat)", value: "3", icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-50" },
            { label: "Pipeline Volumen", value: "42,5M", icon: TrendingUp, color: "text-indigo-600", bg: "bg-indigo-50" },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm">
              <div className="flex items-start justify-between mb-4">
                <div className={`${stat.bg} ${stat.color} p-2 rounded-lg`}>
                  <stat.icon size={22} />
                </div>
              </div>
              <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Object List */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
            <h2 className="font-bold text-slate-900">Aktuelle Ankaufsobjekte</h2>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input
                  type="text"
                  placeholder="Suchen..."
                  className="pl-9 pr-4 py-1.5 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
                />
              </div>
              <button className="p-1.5 border border-slate-200 rounded-lg hover:bg-white transition-colors">
                <Filter size={18} className="text-slate-600" />
              </button>
            </div>
          </div>

          <div className="divide-y divide-slate-100">
            {OBJECTS.map((obj) => (
              <Link
                key={obj.id}
                href={`/objects/${obj.id}`}
                className="flex items-center p-6 hover:bg-slate-50 transition-colors group"
              >
                <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-500 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                  <Building2 size={24} />
                </div>

                <div className="ml-4 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900">{obj.name}</h3>
                    <span className="text-xs font-semibold px-2 py-0.5 bg-slate-100 text-slate-600 rounded uppercase tracking-wider">
                      {obj.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-1 text-sm text-slate-500">
                    <span className="flex items-center gap-1"><MapPin size={14} /> {obj.city}</span>
                    <span>•</span>
                    <span>{obj.type}</span>
                    <span>•</span>
                    <span className="font-medium text-slate-700">{obj.price}</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3 mr-8 w-48">
                  <div className="w-full">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-slate-500 font-medium">Fortschritt</span>
                      <span className="text-slate-900 font-bold">{obj.progress}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary-500 rounded-full"
                        style={{ width: `${obj.progress}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6 text-sm">
                  {obj.risks > 0 && (
                    <div className="flex items-center gap-1.5 text-amber-600 font-semibold bg-amber-50 px-3 py-1 rounded-full">
                      <AlertTriangle size={14} />
                      {obj.risks} Flags
                    </div>
                  )}
                  <div className="text-slate-400 flex items-center gap-1 w-32 justify-end">
                    <Clock size={14} />
                    {obj.lastModified}
                  </div>
                  <ChevronRight size={20} className="text-slate-300 group-hover:text-primary-500 transform group-hover:translate-x-1 transition-all" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {showWizard && <NewObjectWizard onClose={() => setShowWizard(false)} />}
    </div>
  );
}
