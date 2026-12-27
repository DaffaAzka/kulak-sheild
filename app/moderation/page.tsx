"use client";

import { useState } from "react";
import { useAppState } from "@/src/lib/store";

export default function ModerationPage(){
  const {state,dispatch}=useAppState(); const [tab,setTab]=useState("Reports");
  return <main>{state.role==="Buyer"&&<div className="card" style={{padding:10,marginBottom:10,borderColor:"var(--agent-border)",background:"var(--agent-bg)",display:"flex",justifyContent:"space-between",alignItems:"center"}}><span style={{fontSize:12}}>Buyer view is active</span><button className="btn btn-primary" style={{minHeight:32}} onClick={()=>dispatch({type:"SET_ROLE",role:"Moderator"})}>Switch to Moderator View</button></div>}
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>{[["Nodes","142"],["Edges","218"],["Active Rings","4"],["Pending Reports","3"]].map(([l,v])=><div key={l} className="card" style={{padding:14}}><div style={{fontSize:11,color:"var(--ink-muted)"}}>{l}</div><div className="mono" style={{fontSize:20,fontWeight:800,marginTop:7}}>{v}</div></div>)}</div>
    <div style={{display:"flex",gap:6,margin:"12px 0"}}><button className={tab==="Reports"?"btn btn-primary":"btn"} onClick={()=>setTab("Reports")}>Pending Fraud Reports</button><button className={tab==="Baselines"?"btn btn-primary":"btn"} onClick={()=>setTab("Baselines")}>HET/HAP Baseline Manager</button></div>
    {tab==="Reports"?<div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:10}}>
      {["CV Amanah Murah","UD Berkah Jaya"].map(name=><section key={name} className="card" style={{padding:14}}>
        <div style={{display:"flex",justifyContent:"space-between"}}><strong style={{fontSize:13}}>{name}</strong><span className="badge badge-danger">dHash / ELA Risk</span></div>
        <div style={{fontSize:11,color:"var(--ink-muted)",marginTop:8}}>Reporter: Warung Mbak Sari · 12 clean reports</div>
        <div style={{marginTop:12,border:"1px solid var(--border-hairline)",height:90,display:"grid",placeItems:"center"}}>2-hop evidence summary</div>
        <div style={{display:"flex",gap:6,marginTop:10}}>
          <button className="btn btn-danger" onClick={()=>alert("Promoted to network blacklist")}>Promote to Network</button>
          <button className="btn btn-amber">Hold / Request Proof</button>
          <button className="btn">Dismiss</button>
        </div>
      </section>)}
    </div>:<section className="card">
      <div className="table-wrap"><table className="data-table">
        <thead><tr><th>Commodity</th><th>Ceiling Type</th><th>Ceiling Price</th><th>Market Avg</th><th>Updated</th><th></th></tr></thead>
        <tbody>{[["Beras SPHP","HET","Rp12.500","Rp12.571"],["Minyakita","HET","Rp15.700","Rp15.800"],["Gula Curah","HAP","Rp17.500","Rp17.200"],["Cabai Rawit","HAP","Rp57.000","Rp66.100"]].map(r=><tr key={r[0]}>
          {r.map((v,i)=><td key={i} className={i>=2?"mono":undefined}>{v}</td>)}
          <td><button className="btn" style={{minHeight:30}}>Edit Snapshot</button></td>
        </tr>)}</tbody>
      </table></div>
    </section>}
  </main>
}
