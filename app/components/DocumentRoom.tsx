import React from "react";
import {
  File,
  Upload,
  Search,
  FileCheck,
  Clock,
  AlertCircle,
  MoreVertical
} from "lucide-react";

const DOCS = [
  { id: 1, name: "Expose_Musterstrasse_12.pdf", category: "Commercial", status: "Klassifiziert", size: "4.2 MB", date: "12.05.2026" },
  { id: 2, name: "Mieterliste_Aktuell_Q2.xlsx", category: "Commercial", status: "Klassifiziert", size: "1.1 MB", date: "11.05.2026" },
  { id: 3, name: "Grundbuchauszug_2026.pdf", category: "Legal", status: "Klassifiziert", size: "2.8 MB", date: "09.05.2026" },
  { id: 4, name: "Energieausweis_2020.pdf", category: "ESG", status: "Klassifiziert", size: "1.5 MB", date: "10.05.2026" },
  { id: 5, name: "Grundrisse_Gesamt.pdf", category: "Technical", status: "Klassifiziert", size: "12.4 MB", date: "08.05.2026" },
];

export default function DocumentRoom() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-slate-900">Dokumentenraum (18 Dateien)</h3>
        <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors">
          <Upload size={18} />
          Dateien hochladen
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-100 flex items-center gap-4 bg-slate-50/50">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input
              type="text"
              placeholder="Dokumente durchsuchen..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500/20"
            />
          </div>
          <div className="flex gap-2">
            {["Alle", "Commercial", "Legal", "Technical", "ESG"].map((cat) => (
              <button key={cat} className="px-3 py-1.5 text-xs font-bold border border-slate-200 rounded-lg bg-white hover:border-slate-300 transition-colors">
                {cat}
              </button>
            ))}
          </div>
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100">
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Dateiname</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Kategorie</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Größe</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Datum</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {DOCS.map((doc) => (
              <tr key={doc.id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-100 rounded-lg text-slate-500 group-hover:bg-primary-50 group-hover:text-primary-600 transition-colors">
                      <File size={18} />
                    </div>
                    <span className="text-sm font-bold text-slate-700">{doc.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-[10px] font-bold uppercase tracking-tight">
                    {doc.category}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs uppercase tracking-tight">
                    <FileCheck size={14} />
                    {doc.status}
                  </div>
                </td>
                <td className="px-6 py-4 text-xs text-slate-500 font-medium">{doc.size}</td>
                <td className="px-6 py-4 text-xs text-slate-500 font-medium">{doc.date}</td>
                <td className="px-6 py-4 text-right">
                  <button className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors text-slate-400">
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
