import React from "react";
import {
  Users,
  Search,
  ArrowRight,
  AlertTriangle,
  CheckCircle2,
  FileQuestion,
  HelpCircle
} from "lucide-react";

const RENT_ROLL = [
  { unit: "GE 01", tenant: "Bäckerei Sonnenschein", area_list: "120 m²", area_contract: "—", rent_list: "3.200 €", rent_contract: "—", status: "missing_contract", risk: "Hoch" },
  { unit: "WE 03", tenant: "Müller, Andreas", area_list: "65 m²", area_contract: "65 m²", rent_list: "980 €", rent_contract: "950 €", status: "mismatch", risk: "Mittel" },
  { unit: "WE 12", tenant: "Schneider, Karin", area_list: "85 m²", area_contract: "—", rent_list: "1.250 €", rent_contract: "—", status: "missing_contract", risk: "Hoch" },
  { unit: "WE 01", tenant: "Winkler, Thomas", area_list: "54 m²", area_contract: "54 m²", rent_list: "850 €", rent_contract: "850 €", status: "match", risk: "Niedrig" },
  { unit: "WE 02", tenant: "Becker, Sophie", area_list: "72 m²", area_contract: "72 m²", rent_list: "1.080 €", rent_contract: "1.080 €", status: "match", risk: "Niedrig" },
];

export default function RentRollAnalysis() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Mieterliste vs. Mietverträge</h3>
          <p className="text-slate-500 mt-1">Automatischer Abgleich der Stammdaten mit den physischen Verträgen.</p>
        </div>
        <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-slate-400">
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500" /> Match</div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-amber-500" /> Abweichung</div>
          <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-red-500" /> Vertrag fehlt</div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/80 border-b border-slate-100">
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Einheit</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Mieter</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Fläche (Liste / Vertrag)</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-center">Miete (Liste / Vertrag)</th>
              <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Risiko</th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {RENT_ROLL.map((row, i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                <td className="px-6 py-5">
                  <span className="text-sm font-bold text-slate-900">{row.unit}</span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400">
                      <Users size={14} />
                    </div>
                    <span className="text-sm font-medium text-slate-700">{row.tenant}</span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-sm font-bold text-slate-600">{row.area_list}</span>
                    <ArrowRight size={14} className="text-slate-300" />
                    <span className={`text-sm font-bold ${row.area_contract === "—" ? "text-red-400" : "text-slate-600"}`}>
                      {row.area_contract}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-sm font-bold text-slate-600">{row.rent_list}</span>
                    <ArrowRight size={14} className="text-slate-300" />
                    <span className={`text-sm font-bold ${row.status === "mismatch" ? "text-amber-500" : row.rent_contract === "—" ? "text-red-400" : "text-slate-600"}`}>
                      {row.rent_contract}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <div className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-tight
                    ${row.risk === "Hoch" ? "bg-red-50 text-red-600" : row.risk === "Mittel" ? "bg-amber-50 text-amber-600" : "bg-emerald-50 text-emerald-600"}`}>
                    {row.risk === "Hoch" ? <AlertTriangle size={12} /> : row.risk === "Mittel" ? <HelpCircle size={12} /> : <CheckCircle2 size={12} />}
                    {row.risk}
                  </div>
                </td>
                <td className="px-6 py-5 text-right">
                  <button className="p-2 hover:bg-white rounded-lg border border-transparent hover:border-slate-200 transition-all text-slate-400 hover:text-primary-600">
                    <Search size={16} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="flex items-start gap-6 relative z-10">
          <div className="bg-white/10 p-4 rounded-2xl">
            <FileQuestion size={32} className="text-white" />
          </div>
          <div>
            <h4 className="text-xl font-bold">Unstimmigkeiten gefunden</h4>
            <p className="text-slate-400 mt-2 max-w-2xl leading-relaxed">
              In 3 von 26 Einheiten weichen die Vertragsdaten von der Mieterliste ab oder der Vertrag wurde nicht mitgeliefert. Dies hat eine direkte Auswirkung auf die Renditeermittlung (-2.4% Abweichung möglich).
            </p>
            <div className="mt-6 flex gap-4">
              <button className="px-6 py-2.5 bg-white text-slate-900 rounded-xl font-bold text-sm hover:bg-slate-100 transition-colors">
                Abweichungsbericht (PDF)
              </button>
              <button className="px-6 py-2.5 bg-white/10 text-white rounded-xl font-bold text-sm hover:bg-white/20 transition-colors">
                Alle Verträge anfordern
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
