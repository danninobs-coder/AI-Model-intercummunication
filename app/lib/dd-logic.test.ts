import { detectRedFlags, Document, RentRollEntry } from "./dd-logic";

describe("DD Logic - Red Flag Detection", () => {
  const mockDocs: Document[] = [
    { id: "1", name: "Energieausweis.pdf", category: "ESG", status: "available" }
  ];

  const mockRentRoll: RentRollEntry[] = [
    { unit: "GE 01", tenant: "Bäckerei X", rentPerList: 3200, areaPerList: 120, status: "missing_contract" },
    { unit: "WE 03", tenant: "Müller", rentPerList: 980, rentPerContract: 950, areaPerList: 65, areaPerContract: 65, status: "mismatch" }
  ];

  it("should detect missing contracts as high severity flags", () => {
    const flags = detectRedFlags(mockDocs, mockRentRoll);
    const missingContractFlag = flags.find(f => f.title.includes("Mietverträge fehlen"));
    expect(missingContractFlag).toBeDefined();
    expect(missingContractFlag?.severity).toBe("high");
  });

  it("should detect rent mismatches", () => {
    const flags = detectRedFlags(mockDocs, mockRentRoll);
    const mismatchFlag = flags.find(f => f.title === "Mietabweichungen erkannt");
    expect(mismatchFlag).toBeDefined();
    expect(mismatchFlag?.severity).toBe("high");
  });

  it("should detect energy efficiency risks", () => {
    const flags = detectRedFlags(mockDocs, mockRentRoll);
    const energyFlag = flags.find(f => f.title === "Energieklasse E");
    expect(energyFlag).toBeDefined();
    expect(energyFlag?.severity).toBe("medium");
  });
});
