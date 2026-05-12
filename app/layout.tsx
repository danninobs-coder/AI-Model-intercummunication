import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import {
  LayoutDashboard,
  Building2,
  Search,
  Settings,
  HelpCircle,
  FileText
} from "lucide-react";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "DD Botter - Immobilien Due Diligence",
  description: "Strukturierter Prüf- und Entscheidungsarbeitsraum für Immobilienankäufe",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className={`${inter.className} bg-slate-50 text-slate-900`}>
        <div className="flex h-screen overflow-hidden">
          {/* Sidebar */}
          <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col flex-shrink-0">
            <div className="p-6">
              <div className="flex items-center gap-2 text-white font-bold text-xl mb-8">
                <div className="bg-primary-600 p-1.5 rounded-lg">
                  <Building2 size={24} />
                </div>
                <span>DD Botter</span>
              </div>

              <nav className="space-y-1">
                <Link href="/" className="flex items-center gap-3 px-3 py-2 rounded-lg bg-slate-800 text-white transition-colors">
                  <LayoutDashboard size={18} />
                  <span className="font-medium text-sm">Dashboard</span>
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
                  <Building2 size={18} />
                  <span className="font-medium text-sm">Ankaufsobjekte</span>
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
                  <Search size={18} />
                  <span className="font-medium text-sm">Marktanalyse</span>
                </Link>
                <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
                  <FileText size={18} />
                  <span className="font-medium text-sm">Vorlagen</span>
                </Link>
              </nav>
            </div>

            <div className="mt-auto p-6 space-y-1 border-t border-slate-800">
              <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
                <Settings size={18} />
                <span className="font-medium text-sm">Einstellungen</span>
              </Link>
              <Link href="#" className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 hover:text-white transition-colors">
                <HelpCircle size={18} />
                <span className="font-medium text-sm">Hilfe</span>
              </Link>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 flex flex-col overflow-hidden relative">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
