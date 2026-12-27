"use client";

import { createContext, useContext, useEffect, useReducer, type ReactNode } from "react";
import { commodities, orders, suppliers, type InventoryItem } from "./mockData";

type Role = "Buyer" | "Moderator";
type Theme = "light" | "dark";
type State = {
  signedIn: boolean;
  role: Role;
  theme: Theme;
  storeName: string;
  kecamatan: string;
  inventory: InventoryItem[];
  orders: typeof orders;
  suppliers: typeof suppliers;
  watchlist: { key: string; type: string; hops: number; reporter: string; reason: string; status: string; date: string }[];
};

type Action =
  | { type: "HYDRATE"; state: State }
  | { type: "SIGN_IN"; role?: Role }
  | { type: "SET_ROLE"; role: Role }
  | { type: "SET_THEME"; theme: Theme }
  | { type: "USE_STOCK"; code: string; qty: number }
  | { type: "UPDATE_STORE"; name: string; kecamatan: string }
  | { type: "WEIGH_IN"; poId: string; actual: number }
  | { type: "RESET" };

const initialState: State = {
  signedIn: false,
  role: "Buyer",
  theme: "light",
  storeName: "Warung Mbak Sari",
  kecamatan: "Purwokerto Timur",
  inventory: commodities,
  orders,
  suppliers,
  watchlist: [
    { key: "CV Amanah Murah", type: "Supplier", hops: 2, reporter: "Warung Mbak Sari", reason: "DP_100 + stolen photo ring", status: "LOCAL QUARANTINE", date: "27 Dec 2026" },
    { key: "0895-xxxx-9912", type: "Phone/WA", hops: 2, reporter: "Network", reason: "Fresh account + 2-hop ring", status: "NETWORK VERIFIED", date: "27 Dec 2026" },
  ],
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "HYDRATE": return action.state;
    case "SIGN_IN": return { ...state, signedIn: true, role: action.role ?? "Buyer" };
    case "SET_ROLE": return { ...state, role: action.role };
    case "SET_THEME": return { ...state, theme: action.theme };
    case "USE_STOCK": return { ...state, inventory: state.inventory.map((item) => item.code === action.code ? { ...item, stock: Math.max(0, item.stock - action.qty) } : item) };
    case "UPDATE_STORE": return { ...state, storeName: action.name, kecamatan: action.kecamatan };
    case "WEIGH_IN": return {
      ...state,
      orders: state.orders.map((po) => po.id === action.poId ? { ...po, status: "Disputed", logistic: "SHORT-WEIGHT" } : po),
      inventory: state.inventory.map((item) => item.code === "BERAS_SPHP" ? { ...item, stock: item.stock + action.actual } : item),
    };
    case "RESET": return initialState;
  }
}

const StateContext = createContext<{ state: State; dispatch: (action: Action) => void } | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const saved = localStorage.getItem("kulakshield-state");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        dispatch({ type: "HYDRATE", state: parsed });
      } catch {}
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("kulakshield-state", JSON.stringify(state));
    document.documentElement.classList.toggle("dark", state.theme === "dark");
  }, [state]);

  return <StateContext.Provider value={{ state, dispatch }}>{children}</StateContext.Provider>;
}

export function useAppState() {
  const ctx = useContext(StateContext);
  if (!ctx) throw new Error("useAppState must be used inside AppStateProvider");
  return ctx;
}
