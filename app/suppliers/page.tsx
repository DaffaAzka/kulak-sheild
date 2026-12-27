"use client";

import Link from "next/link";
import { useState } from "react";
import { useAppState } from "@/src/lib/store";

export default function SuppliersPage(){
  const {state}=useAppState(); const [tab,setTab]=useState("Trusted Circle");
  const visible=tab==="Flagged / Blocked"?state.suppliers.filter(s=>s.risk>=46):state.suppliers.filter(s=>s.risk<46);
  return <main><div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}><h1 style={{fontSize:20,margin:0}}>Suppliers & Trusted Circle</h1><div style={{display:"flex",gap:5}}>{["Trusted Circle","All Directory","Flagged / Blocked"].map(x=><button key={x} onClick={()=>setTab(x)} className={tab===x?"btn btn-primary":"btn"} style={{minHeight:32}}>{x}</button>)}</div></div>
    {tab==="All Directory"&&<section className="card"><div className="table-wrap"><table className="data-table"><thead><tr><th>Supplier</th><th>Area</th><th>On-Time</th><th>Exact-Weight</th><th>Completed POs</th><th>Risk</th><th>Terms</th><th></th></tr></thead><tbody>{state.suppliers.map(s=><tr key={s.id}><td><strong>{s.name}</strong></td><td>{s.area}</td><td className="mono">{s.onTime}%</td><td className="mono">{s.exact}%</td><td className="mono">{s.orders}</td><td><span className={`badge mono ${s.risk>=46?"badge-danger":"badge-safe"}`}>{s.risk}/100</span></td><td>{s.terms}</td><td><Link className="btn" href={`/suppliers/${s.id}`} style={{minHeight:30,textDecoration:"none"}}>Inspect</Link></td></tr>)}</tbody></table></div></section>}
    {tab!=="All Directory"&&<div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10}}>
      {visible.map(s=><section key={s.id} className="card" style={{padding:14}}>
        <div style={{display:"flex",justifyContent:"space-between"}}><strong style={{fontSize:13}}>{s.name}</strong><span className={`badge ${s.risk>=46?"badge-danger":"badge-safe"} mono`}>{s.status} · {s.risk}</span></div>
        <div style={{fontSize:11,color:"var(--ink-muted)",marginTop:4}}>{s.area}</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:14}}>
          <div><div style={{fontSize:10,color:"var(--ink-muted)"}}>On-Time</div><div className="mono" style={{fontSize:16,fontWeight:800}}>{s.onTime}%</div></div>
          <div><div style={{fontSize:10,color:"var(--ink-muted)"}}>Exact-Weight</div><div className="mono" style={{fontSize:16,fontWeight:800}}>{s.exact}%</div></div>
        </div>
        <div style={{display:"flex",gap:6,marginTop:12}}>
          <button className="btn" style={{flex:1}}>Reorder</button>
          <Link href={`/suppliers/${s.id}`} className="btn" style={{flex:1,textDecoration:"none"}}>Inspect</Link>
        </div>
      </section>)}
    </div>}
  </main>
}
