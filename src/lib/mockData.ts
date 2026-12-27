export type InventoryItem = {
  code: string;
  name: string;
  unit: string;
  stock: number;
  par: number;
  burn: number;
  lastPaid: number;
  avg: number;
  ceiling: number;
  ceilingType: "HET" | "HAP";
};

export const commodities: InventoryItem[] = [
  { code: "BERAS_SPHP", name: "Beras Medium Bulog SPHP", unit: "kg", stock: 12, par: 20, burn: 7, lastPaid: 12400, avg: 12450, ceiling: 12500, ceilingType: "HET" },
  { code: "MINYAKITA", name: "Minyak Goreng MINYAKITA", unit: "L", stock: 4, par: 10, burn: 3.5, lastPaid: 15400, avg: 15550, ceiling: 15700, ceilingType: "HET" },
  { code: "GULA_CURAH", name: "Gula Pasir Curah", unit: "kg", stock: 3, par: 6, burn: 1.5, lastPaid: 16900, avg: 17100, ceiling: 17500, ceilingType: "HAP" },
  { code: "TELUR_AYAM", name: "Telur Ayam Ras", unit: "kg", stock: 14, par: 8, burn: 2.2, lastPaid: 29400, avg: 29600, ceiling: 30000, ceilingType: "HAP" },
  { code: "BAWANG_MERAH", name: "Bawang Merah", unit: "kg", stock: 6, par: 4, burn: 0.8, lastPaid: 41000, avg: 40800, ceiling: 41500, ceilingType: "HAP" },
  { code: "CABAI_RAWIT", name: "Cabai Rawit Merah", unit: "kg", stock: 2.5, par: 3, burn: 0.6, lastPaid: 59500, avg: 58200, ceiling: 57000, ceilingType: "HAP" },
  { code: "KEDELAI_IMPOR", name: "Kedelai Impor", unit: "kg", stock: 22, par: 10, burn: 2.5, lastPaid: 11800, avg: 11900, ceiling: 12000, ceilingType: "HAP" },
];

export const suppliers = [
  { id: "sup-sriwijaya", name: "Depot Sriwijaya", area: "Purwokerto Utara", risk: 14, status: "GREEN", terms: "COD / Tempo", onTime: 96, exact: 99, orders: 12 },
  { id: "sup-makmur", name: "UD Makmur", area: "Sokaraja", risk: 18, status: "GREEN", terms: "COD / Transfer", onTime: 92, exact: 97, orders: 6 },
  { id: "sup-berkah", name: "Toko Berkah", area: "Ajibarang", risk: 21, status: "GREEN", terms: "COD", onTime: 90, exact: 98, orders: 4 },
  { id: "sup-amanah", name: "CV Amanah Murah", area: "Unknown", risk: 94, status: "CRITICAL", terms: "DP_100", onTime: 0, exact: 0, orders: 0 },
  { id: "sup-berkahjaya", name: "UD Berkah Jaya", area: "Wangon", risk: 46, status: "AMBER", terms: "DP_100", onTime: 81, exact: 88, orders: 2 },
  { id: "sup-cepat", name: "Toko Sembako Cepat", area: "Purwokerto Selatan", risk: 52, status: "AMBER", terms: "Transfer", onTime: 84, exact: 91, orders: 3 },
];

export const orders = [
  { id: "PO-KS-2026-0084", date: "27 Des 2026", supplier: "Depot Sriwijaya", status: "Pending Weigh-In", total: 635000, resi: "KS-WGH-0084", logistic: "SHORT-WEIGHT" },
  { id: "PO-KS-2026-0085", date: "26 Des 2026", supplier: "UD Makmur", status: "In Transit", total: 489600, resi: "KS-TRK-99210", logistic: "RESI ANOMALY" },
  { id: "PO-KS-2026-0081", date: "21 Des 2026", supplier: "UD Makmur", status: "Completed", total: 623100, resi: "KS-TRK-77431", logistic: "ON TRACK" },
  { id: "PO-KS-2026-0079", date: "18 Des 2026", supplier: "Toko Sembako Cepat", status: "Disputed", total: 615000, resi: "KS-TRK-66102", logistic: "ONGKIR DISPUTE" },
];
