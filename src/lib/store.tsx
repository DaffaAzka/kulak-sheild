"use client";

import { createContext, useContext, useEffect, useReducer, type ReactNode } from "react";
import { commodities, orders, suppliers, type InventoryItem } from "./mockData";

type Role = "Buyer" | "Moderator";
type Theme = "light" | "dark";
type WatchlistEntry = { key: string; type: string; hops: number; reporter: string; reason: string; status: string; date: string };
type State = {
  signedIn: boolean;
  role: Role;
  theme: Theme;
  storeName: string;
  kecamatan: string;
  riskMode: string;
  alertBuffer: number;
  berasHet: number;
  inventory: InventoryItem[];
  orders: typeof orders;
  suppliers: typeof suppliers;
  watchlist: WatchlistEntry[];
};

export type Action =
  | { type: "HYDRATE"; state: State }
  | { type: "SIGN_IN"; role?: Role }
  | { type: "SET_ROLE"; role: Role }
  | { type: "SET_THEME"; theme: Theme }
  | { type: "USE_STOCK"; code: string; qty: number }
  | { type: "ADD_INVENTORY_ITEM"; item: InventoryItem }
  | { type: "UPDATE_STORE"; name: string; kecamatan: string; riskMode?: string; alertBuffer?: number }
  | { type: "WEIGH_IN"; poId: string; actual: number }
  | { type: "RECEIVE_ORDER"; poId: string; actual: number }
  | { type: "ADD_WATCHLIST"; entry: WatchlistEntry }
  | { type: "UPDATE_WATCHLIST_STATUS"; key: string; status: string }
  | { type: "ADD_ORDER"; order: typeof orders[number] }
  | { type: "UPDATE_BERAS_HET"; value: number }
  | { type: "RESET" };

const initialState: State = {
  signedIn: false,
  role: "Buyer",
  theme: "light",
  storeName: "Warung Mbak Sari",
  kecamatan: "Purwokerto Timur",
  riskMode: "Balanced",
  alertBuffer: 3,
  berasHet: 12500,
  inventory: commodities,
  orders,
  suppliers,
  watchlist: [
    { key: "CV Amanah Murah", type: "Supplier", hops: 2, reporter: "Warung Mbak Sari", reason: "DP_100 + stolen photo ring", status: "LOCAL QUARANTINE", date: "27 Dec 2026" },
    { key: "0895-xxxx-9912", type: "Phone/WA", hops: 2, reporter: "Network", reason: "Fresh account + 2-hop ring", status: "NETWORK VERIFIED", date: "27 Dec 2026" },
  ],
};

function normalizeState(candidate: Partial<State>): State {
  return {
    ...initialState,
    ...candidate,
    berasHet: typeof candidate.berasHet === "number" ? candidate.berasHet : initialState.berasHet,
    inventory: Array.isArray(candidate.inventory) ? candidate.inventory : initialState.inventory,
    orders: (Array.isArray(candidate.orders) ? candidate.orders : initialState.orders).map((order) => ({
      ...order,
      id: order.id.replace(/^PO-(KS|KM)-/, "PO-KM-"),
      resi: order.resi.replace(/^(KS|KM)-(TRK|WGH)-/, "KM-$2-"),
    })) as State["orders"],
    suppliers: Array.isArray(candidate.suppliers) ? candidate.suppliers : initialState.suppliers,
    watchlist: Array.isArray(candidate.watchlist) ? candidate.watchlist : initialState.watchlist,
  };
}

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "HYDRATE": return normalizeState(action.state);
    case "SIGN_IN": return { ...state, signedIn: true, role: action.role ?? "Buyer" };
    case "SET_ROLE": return { ...state, role: action.role };
    case "SET_THEME": return { ...state, theme: action.theme };
    case "USE_STOCK": return { ...state, inventory: state.inventory.map((item) => item.code === action.code ? { ...item, stock: Math.max(0, item.stock - action.qty) } : item) };
    case "ADD_INVENTORY_ITEM": return { ...state, inventory: [...state.inventory, action.item] };
    case "UPDATE_STORE": return { ...state, storeName: action.name, kecamatan: action.kecamatan, riskMode: action.riskMode ?? state.riskMode, alertBuffer: action.alertBuffer ?? state.alertBuffer };
    case "WEIGH_IN": {
      const order = state.orders.find((po) => po.id === action.poId);
      if (!order || order.status !== "Pending Weigh-In") return state;
      return {
        ...state,
        orders: state.orders.map((po) => po.id === action.poId ? { ...po, status: "Disputed", logistic: "SHORT-WEIGHT" } : po),
        inventory: state.inventory.map((item) => item.code === "BERAS_SPHP" ? { ...item, stock: item.stock + action.actual } : item),
        suppliers: state.suppliers.map((supplier) =>
          supplier.id === "sup-sriwijaya"
            ? { ...supplier, exact: Math.max(0, Math.min(100, Math.round((action.actual / 50) * 100))) }
            : supplier
        ),
      };
    }
    case "RECEIVE_ORDER": {
      const order = state.orders.find((po) => po.id === action.poId);
      if (!order || order.status === "Completed" || order.status === "Disputed") return state;
      return {
        ...state,
        orders: state.orders.map((po) => po.id === action.poId ? { ...po, status: "Completed", logistic: "RECEIVED" } : po),
        inventory: state.inventory.map((item) => item.code === "BERAS_SPHP" ? { ...item, stock: item.stock + action.actual } : item),
        suppliers: state.suppliers.map((supplier) =>
          supplier.id === "sup-sriwijaya" ? { ...supplier, exact: 100 } : supplier
        ),
      };
    }
    case "ADD_WATCHLIST":
      return state.watchlist.some((entry) => entry.key.toLowerCase() === action.entry.key.toLowerCase())
        ? state
        : { ...state, watchlist: [action.entry, ...state.watchlist] };
    case "UPDATE_WATCHLIST_STATUS":
      return { ...state, watchlist: state.watchlist.map((entry) => entry.key === action.key ? { ...entry, status: action.status } : entry) };
    case "ADD_ORDER":
      return state.orders.some((order) => order.id === action.order.id)
        ? state
        : { ...state, orders: [action.order, ...state.orders] };
    case "UPDATE_BERAS_HET":
      return {
        ...state,
        berasHet: action.value,
        inventory: state.inventory.map((item) =>
          item.code === "BERAS_SPHP"
            ? { ...item, ceiling: action.value }
            : item
        ),
      };
    case "RESET": return initialState;
  }
}

const StateContext = createContext<{ state: State; dispatch: (action: Action) => void } | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const saved = localStorage.getItem("kemas_state");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({ type: "HYDRATE", state: parsed });
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("kemas_state", JSON.stringify(state));
    document.documentElement.classList.toggle("dark", state.theme === "dark");
  }, [state]);

  return <StateContext.Provider value={{ state, dispatch }}>{children}</StateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(StateContext);
  if (!ctx) throw new Error("useAppState must be used inside AppStateProvider");
  return ctx;
}

export const StoreProvider = AppStateProvider;
export const useStore = useAppState;
