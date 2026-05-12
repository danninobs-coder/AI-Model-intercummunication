export interface Document {
  id: string;
  name: string;
  category: string;
  status: "available" | "missing" | "outdated" | "incomplete";
  source?: string;
}

export interface RedFlag {
  id: string;
  title: string;
  severity: "high" | "medium" | "low" | "opportunity";
  description: string;
  source: string;
  nextStep: string;
}

export interface RentRollEntry {
  unit: string;
  tenant: string;
  rentPerList: number;
  rentPerContract?: number;
  areaPerList: number;
  areaPerContract?: number;
  status: "match" | "mismatch" | "missing_contract";
}

export function analyzeDocuments(docs: Document[]) {
  const gaps = [];
  const requiredCategories = ["Commercial", "Legal", "Technical", "Planning", "ESG"];

  for (const cat of requiredCategories) {
    const catDocs = docs.filter(d => d.category === cat);
    if (catDocs.length === 0) {
      gaps.push({ category: cat, status: "critical", message: `Keine Unterlagen in Kategorie ${cat} vorhanden.` });
    }
  }

  return gaps;
}

export function detectRedFlags(docs: Document[], rentRoll: RentRollEntry[]): RedFlag[] {
  const flags: RedFlag[] = [];

  // 1. Check for missing contracts in rent roll
  const missingContracts = rentRoll.filter(r => r.status === "missing_contract");
  if (missingContracts.length > 0) {
    flags.push({
      id: "rf-1",
      title: `${missingContracts.length} Mietverträge fehlen`,
      severity: "high",
      description: `Für die Einheiten ${missingContracts.map(m => m.unit).join(", ")} liegen keine Verträge vor, obwohl sie in der Mieterliste aufgeführt sind.`,
      source: "Mieterliste / Upload-Verzeichnis",
      nextStep: "Verkäufer muss fehlende Verträge nachreichen"
    });
  }

  // 2. Check for rent mismatches
  const rentMismatches = rentRoll.filter(r => r.status === "mismatch" && r.rentPerContract !== r.rentPerList);
  if (rentMismatches.length > 0) {
    flags.push({
      id: "rf-2",
      title: "Mietabweichungen erkannt",
      severity: "high",
      description: "Es gibt Differenzen zwischen der Mieterliste und den vorliegenden Mietverträgen.",
      source: "Mieterliste vs. Mietverträge",
      nextStep: "Plausibilisierung der Miethöhen anfordern"
    });
  }

  // 3. Check for energy class
  const energyDoc = docs.find(d => d.name.toLowerCase().includes("energieausweis"));
  if (energyDoc && energyDoc.status === "available") {
    // Mocking finding energy class E in the doc
    flags.push({
      id: "rf-3",
      title: "Energieklasse E",
      severity: "medium",
      description: "Das Objekt weist eine schlechte Energieeffizienzklasse auf, was zu Sanierungsdruck führen kann.",
      source: "Energieausweis S. 1",
      nextStep: "Technische DD zur energetischen Sanierung vertiefen"
    });
  }

  return flags;
}
