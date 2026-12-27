"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { useAppState } from "@/src/lib/store";

export default function WatchlistPage(){
  const {state}=useAppState(); const [modal,setModal]=useState(false); const [filter,setFilter]=useState("All");
  const rows=state.watchlist.filter(r=>filter==="All"||(filter==="Local Quarantine"&&r.status==="LOCAL QUARANTINE")||(filter==="Network Verified"&&r.status==="NETWORK VERIFIED"));
  return <main>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
      <h1 style={{fontSize:20,margin:0}}>Syndicate Watchlist</h1>
      <button className="btn btn-primary" onClick={()=>setModal(true)}>+ Submit Fraud Report</button>
    </div>
    <div className="card" style={{padding:9,display:"flex",gap:6,alignItems:"center",marginBottom:10}}>
      <label style={{display:"flex",alignItems:"center",gap:7}}><Search size={14}/><input placeholder="Search entity..." style={{width:180,height:30,border:"1px solid var(--border-hairline)",borderRadius:4,padding:"0 8px",background:"var(--bg-surface)",color:"var(--ink-primary)"}}/></label>
      {["All","Local Quarantine","Network Verified","Dismissed"].map(x=><button key={x} onClick={()=>setFilter(x)} className={filter===x?"btn btn-primary":"btn"} style={{minHeight:30}}>{x}</button>)}
    </div>
    <section className="card"><div className="table-wrap"><table className="data-table"><thead><tr><th>Entity Key</th><th>Type</th><th>Hops</th><th>Reported By</th><th>Reason Code</th><th>Status</th><th>Date</th></tr></thead><tbody>{rows.map(r=><tr key={r.key}><td className="mono" style={{fontWeight:700}}>{r.key}</td><td>{r.type}</td><td className="mono">{r.hops}</td><td>{r.reporter}</td><td><span className="badge badge-amber mono">{r.reason}</span></td><td><span className={`badge ${r.status==="NETWORK VERIFIED"?"badge-safe":"badge-danger"}`}>{r.status}</span></td><td>{r.date}</td></tr>)}</tbody></table></div></section>
    {modal&&<div onMouseDown={()=>setModal(false)} style={{position:"fixed",inset:0,zIndex:100,background:"rgba(15,23,42,.25)",display:"grid",placeItems:"center"}}><div onMouseDown={e=>e.stopPropagation()} className="card" style={{width:430,padding:16}}><h3 style={{margin:"0 0 10px"}}>Submit Fraud Report</h3><input placeholder="Supplier / phone / bank / dHash" style={{width:"100%",height:40,border:"1px solid var(--border-hairline)",borderRadius:4,padding:"0 10px",background:"var(--bg-surface)",color:"var(--ink-primary)"}}/><textarea placeholder="Evidence summary" style={{width:"100%",height:90,marginTop:8,border:"1px solid var(--border-hairline)",borderRadius:4,padding:10,background:"var(--bg-surface)",color:"var(--ink-primary)"}}/><div style={{fontSize:11,color:"var(--ink-muted)",margin:"8px 0"}}>Anti-poisoning: reports apply immediately as Local Quarantine for this store, then queue for moderator verification.</div><button className="btn btn-primary" style={{width:"100%"}} onClick={()=>setModal(false)}>Submit Local Report</button></div></div>}
  </main>
}
