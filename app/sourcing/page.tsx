"use client";

import Link from "next/link";
import { useState } from "react";
import { Activity, ImagePlus, Play, Search } from "lucide-react";

export default function SourcingPage(){
  const [running,setRunning]=useState(false);
  return <main>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"end",marginBottom:12}}><div><h1 style={{fontSize:20,margin:0,letterSpacing:"-.03em"}}>Sourcing & Fraud Hub</h1><div style={{fontSize:11,color:"var(--ink-muted)",marginTop:4}}>Auto-queued low-stock basket</div></div><span className="badge badge-amber">SYNTHETIC DEMO DATA</span></div>
    <section className="card" style={{padding:14}}>
      <div style={{display:"grid",gridTemplateColumns:"1.4fr repeat(3,.7fr)",gap:10}}>
        <div><div style={{fontSize:11,color:"var(--ink-muted)"}}>Mandate</div><div style={{marginTop:7,fontSize:13}}><strong>50 kg</strong> Beras SPHP · <strong>24 L</strong> Minyakita · <strong>10 kg</strong> Gula Curah</div></div>
        <div><div style={{fontSize:11,color:"var(--ink-muted)"}}>Max Budget</div><div className="mono" style={{marginTop:7,fontSize:13}}>Rp1.200.000</div></div>
        <div><div style={{fontSize:11,color:"var(--ink-muted)"}}>Destination</div><div style={{marginTop:7,fontSize:13}}>Purwokerto Timur</div></div>
        <button className="btn" style={{alignSelf:"end"}}><ImagePlus size={14}/>Drop Nota Evidence</button>
      </div>
      <div style={{display:"flex",gap:6,marginTop:12}}>{["Low-Stock + Trap","Hidden Ongkir Test","Tampered Nota"].map((x,i)=><button key={x} className={i===0?"btn btn-primary":"btn"} style={{minHeight:30,padding:"5px 8px"}}>{x}</button>)}</div>
    </section>
    <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,margin:"10px 0"}}>
      {[["Engine A","HET/HAP Drift","var(--agent-dot)"],["Engine B","2-Hop Ring Graph","var(--safe-dot)"],["Engine C","Logistics Forensics","var(--danger-dot)"]].map(([name,label,dot],i)=><div key={name} className="card" style={{padding:12}}><div style={{display:"flex",justifyContent:"space-between",fontSize:12}}><strong>{name}</strong><span className="mono" style={{color:"var(--ink-muted)"}}>{running?100:0}%</span></div><div style={{fontSize:11,color:"var(--ink-muted)",margin:"5px 0 8px"}}>{label}</div><div style={{height:4,background:"var(--bg-subtle)"}}><div style={{height:"100%",width:running?"100%":"8%",background:dot as string,transition:"width 1.2s linear"}}/></div></div>)}
    </div>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><div className="badge badge-danger">2 Fraud Offers Blocked · Rp292.800 DP risk</div><button className="btn btn-primary" onClick={()=>setRunning(true)}><Play size={14}/>Run Sourcing & Fraud Audit</button></div>
    <section className="card"><div className="table-wrap"><table className="data-table"><thead><tr><th>Supplier</th><th>Offer</th><th>Ongkir</th><th>Terms</th><th>Risk</th><th>Status</th><th></th></tr></thead><tbody>
      {[["Depot Sriwijaya","Beras 50 kg · Rp12.400/kg","Rp15.000","COD / Tempo","14","VERIFIED","/sourcing/investigations/inv-001"],["UD Makmur","Gula 10 kg · Rp16.900/kg","Rp12.000","COD / Transfer","18","VERIFIED","/suppliers/sup-makmur"],["CV Amanah Murah","Minyak 24 L · Rp12.200/L","Rp20.000","DP_100","94","BLOCKED · 2-HOP","/sourcing/investigations/inv-001"],["UD Berkah Jaya","Minyak 24 L · Rp12.800/L","Rp20.000","DP_100","46 → 94","AMBER · PROBE","/sourcing/probe/sup-berkahjaya"]].map(r=><tr key={r[0] as string}><td><strong>{r[0]}</strong></td><td className="mono">{r[1]}</td><td className={r[0]==="CV Amanah Murah"?"mono badge badge-amber":"mono"}>{r[2]}</td><td>{r[3]}</td><td><span className={`badge mono ${Number(r[4])>50?"badge-danger":"badge-safe"}`}>{r[4]}</span></td><td><span className={`badge ${r[5].includes("VERIFIED")?"badge-safe":r[5].includes("AMBER")?"badge-amber":"badge-danger"}`}>{r[5]}</span></td><td><Link className="btn" href={r[6]} style={{minHeight:30,textDecoration:"none"}}>{r[5].includes("PROBE")?"Deploy Probe":"Inspect"}</Link></td></tr>)}
    </tbody></table></div></section>
    <div style={{display:"flex",justifyContent:"flex-end",marginTop:10}}><Link href="/recommendations" className="btn btn-primary">View 3 Safe Recommendations →</Link></div>
  </main>
}
