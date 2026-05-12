"use client";

import React, { useState } from "react";
import {
  FileText,
  LayoutDashboard,
  AlertCircle,
  Users,
  HelpCircle,
  FileCheck,
  ChevronLeft,
  Share2,
  Download,
  Info
} from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import DocumentRoom from "@/app/components/DocumentRoom";
import PropertyProfile from "@/app/components/PropertyProfile";
import DocumentGapCheck from "@/app/components/DocumentGapCheck";
import RedFlagEngine from "@/app/components/RedFlagEngine";
import RentRollAnalysis from "@/app/components/RentRollAnalysis";
import QACatalog from "@/app/components/QACatalog";
import ManagementSummary from "@/app/components/ManagementSummary";

const TABS = [
  { id: "documents", label: "Dokumentenraum", icon: FileText },
  { id: "profile", label: "Objekt-Steckbrief", icon: Info },
  { id: "gaps", label: "Dokumentenlücken", icon: AlertCircle },
  { id: "redflags", label: "Red Flags", icon: AlertCircle },
  { id: "rentroll", label: "Mieterliste & Verträge", icon: Users },
  { id: "qa", label: "Fragenkatalog", icon: HelpCircle },
  { id: "summary", label: "Investment Memo", icon: FileCheck },
];

export default function ObjectDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const [activeTab, setActiveTab] = useState("documents");

  return (
    <div className="flex flex-col h-full">
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Link href="/" className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-500">
            <ChevronLeft size={20} />
          </Link>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900">Musterstraße 12</h2>
              <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-xs font-semibold uppercase tracking-wider">
                Erstscreening
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium uppercase tracking-tight">München • Wohnen / Mixed Use • ID: {id}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-3 py-1.5 border border-slate-200 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
            <Share2 size={16} />
            Teilen
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
            <Download size={16} />
            Exportieren
          </button>
        </div>
      </header>

      {/* Tabs Navigation */}
      <nav className="bg-white border-b border-slate-200 px-8 flex gap-8 overflow-x-auto no-scrollbar">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 py-4 border-b-2 font-medium text-sm transition-all whitespace-nowrap
              ${activeTab === tab.id
                ? "border-primary-600 text-primary-600"
                : "border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300"}`}
          >
            <tab.icon size={18} />
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Workspace Content */}
      <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          {activeTab === "documents" && <DocumentRoom />}
          {activeTab === "profile" && <PropertyProfile />}
          {activeTab === "gaps" && <DocumentGapCheck />}
          {activeTab === "redflags" && <RedFlagEngine />}
          {activeTab === "rentroll" && <RentRollAnalysis />}
          {activeTab === "qa" && <QACatalog />}
          {activeTab === "summary" && <ManagementSummary />}
        </div>
      </div>
    </div>
  );
}
