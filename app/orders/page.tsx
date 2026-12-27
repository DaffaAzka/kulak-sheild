"use client";

import Link from "next/link";
import { useState } from "react";
import { useAppState } from "@/src/lib/store";
import { formatIDR } from "@/src/lib/format";

export default function OrdersPage(){
  const {state}=useAppState(); const [tab,setTab]=useState("All");
  const visible=state.orders.filter(o=>tab==="All"||o.status===tab);
  return <main><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}><h1 style={{fontSize:20,margin:0}}>Orders, Logistics & Receive</h1><span className="badge badge-agent">SYNTHETIC DEMO DATA</span></div>
    <div style={{display:"flex",gap:6,marginBottom:10}}>{["All","In Transit","Pending Weigh-In","Completed","Disputed"].map(x=><button key={x} onClick={()=>setTab(x)} className={tab===x?"btn btn-primary":"btn"} style={{minHeight:32}}>{x}</button>)}</div>
    <section className="card"><div className="table-wrap"><table className="data-table"><thead><tr><th>PO #</th><th>Date</th><th>Supplier</th><th>Courier / Resi</th><th>Landed Total</th><th>Integrity Hash</th><th>Status</th><th></th></tr></thead><tbody>{visible.map(o=><tr key={o.id}><td className="mono" style={{fontWeight:700}}>{o.id}</td><td>{o.date}</td><td>{o.supplier}</td><td className="mono">{o.resi}</td><td className="mono">{formatIDR(o.total)}</td><td className="mono" style={{color:"var(--ink-muted)"}}>7e4a...9c12b</td><td><span className={`badge ${o.logistic==="RESI ANOMALY"||o.logistic==="SHORT-WEIGHT"?"badge-danger":o.status==="Disputed"?"badge-amber":"badge-safe"}`}>{o.logistic}</span></td><td><Link className="btn" href={`/orders/${o.id}`} style={{minHeight:30,textDecoration:"none"}}>Open</Link></td></tr>)}</tbody></table></div></section>
  </main>
}
