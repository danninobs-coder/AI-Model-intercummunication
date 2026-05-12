import React from "react";
import {
  HelpCircle,
  MessageSquare,
  User,
  ChevronRight,
  Download,
  Copy,
  Plus
} from "lucide-react";

const QUESTIONS = [
  {
    target: "Verkäufer / Makler",
    questions: [
      "Bitte reichen Sie die fehlenden Mietverträge für GE 01, WE 07 und WE 12 nach.",
      "Warum weicht die Mietfläche im Exposé von der Mieterliste um 90 m² ab?",
      "Gibt es offene Mietrückstände oder laufende Streitigkeiten mit Mietern?",
      "Welche Sanierungsmaßnahmen wurden in den letzten 10 Jahren durchgeführt?"
    ]
  },
  {
    target: "Anwalt / Legal DD",
    questions: [
      "Prüfung des Sonderkündigungsrechts im Vertrag GE 01 auf Wirksamkeit bei Eigentümerwechsel.",
      "Abgleich der Teilungserklärung mit der tatsächlichen Nutzung (Gewerbeanteil).",
      "Prüfung der Dienstbarkeiten in Abteilung II des Grundbuchs."
    ]
  },
  {
    target: "Architekt / Technik DD",
    questions: [
      "Prüfung der statischen Voraussetzungen für den Dachgeschossausbau.",
      "Kostenschätzung für die Erneuerung der TGA (Heizungszentrale Baujahr 1998).",
      "Brandschutztechnische Beurteilung der Rettungswege im 2. OG."
    ]
  }
];

export default function QACatalog() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-2xl font-bold text-slate-900">Fragenkatalog</h3>
          <p className="text-slate-500 mt-1">Automatisch generierte Fragen für die weitere Prüfung.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-xl text-sm font-bold hover:bg-slate-50 transition-colors">
            <Download size={18} />
            Export (Word)
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors">
            <Plus size={18} />
            Eigene Frage
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {QUESTIONS.map((group, i) => (Group(group, i)))}
      </div>
    </div>
  );
}

function Group(group: any, i: number) {
  return (
    <div key={i} className="flex flex-col bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white rounded-xl shadow-sm text-primary-600">
            <User size={18} />
          </div>
          <h4 className="font-bold text-slate-900">{group.target}</h4>
        </div>
        <span className="bg-primary-100 text-primary-700 text-[10px] font-bold px-2 py-0.5 rounded-full">
          {group.questions.length} Fragen
        </span>
      </div>
      <div className="flex-1 p-6 space-y-4">
        {group.questions.map((q: string, j: number) => (
          <div key={j} className="group cursor-pointer">
            <div className="flex gap-3 items-start p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-primary-200 hover:bg-primary-50/30 transition-all">
              <MessageSquare size={16} className="text-slate-400 mt-1 shrink-0" />
              <p className="text-sm font-medium text-slate-700 leading-relaxed">{q}</p>
            </div>
            <div className="flex justify-end gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-1.5 text-slate-400 hover:text-primary-600"><Copy size={14} /></button>
              <button className="p-1.5 text-slate-400 hover:text-primary-600"><ChevronRight size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
