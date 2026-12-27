"use client";

import { useParams } from "next/navigation";
import { useState } from "react";
import { useAppState } from "@/src/lib/store";
import { formatIDR } from "@/src/lib/format";

export default function OrderDetail(){
  const {poId}=useParams<{poId:string}>(); const {state,dispatch}=useAppState(); const po=state.orders.find(o=>o.id===poId)??state.orders[0];
  const [actual,setActual]=useState(poId==="PO-KS-2026-0084"?47.5:50);
  const shortage=50-actual; const pct=shortage/50*100; const discrepancy=shortage*12400;
  return <main><h1 style={{fontSize:20,margin:"0 0 12px",letterSpacing:"-.03em"}}>{po.id} · Logistics & Receive</h1>
    <div style={{display:"grid",gridTemplateColumns:"58% 42%",gap:10}}>
      <section className="card" style={{padding:14}}><strong style={{fontSize:13}}>Logistics & Resi Audit</strong><div style={{display:"flex",justifyContent:"space-between",marginTop:18}}>{["PO Locked","Dispatched","Hub Scan","Delivered","Weighed In"].map((x,i)=><div key={x} style={{textAlign:"center",fontSize:10,color:i<3?"var(--ink-primary)":"var(--ink-muted)"}}><div style={{width:10,height:10,borderRadius:"50%",background:i<3?"var(--safe-dot)":"var(--border-strong)",margin:"0 auto 7px"}}/> {x}</div>)}</div>
        {poId==="PO-KS-2026-0085"&&<div className="badge badge-danger" style={{marginTop:16}}>HOLD · RESI ANOMALY · Surabaya → Semarang → Jakarta</div>}
        {poId==="PO-KS-2026-0079"&&<div style={{marginTop:16}}><div style={{fontSize:12}}>Ongkir billed: <b className="mono" style={{color:"var(--danger-ink)"}}>Rp95.000</b> · local benchmark <span className="mono">Rp20.000</span></div><div style={{height:8,background:"var(--bg-subtle)",marginTop:8}}><div style={{width:"95%",height:"100%",background:"var(--amber-dot)"}}/></div></div>}
      </section>
      <section className="card" style={{padding:14}}><strong style={{fontSize:13}}>Receive & Weigh-In</strong>
        <label style={{display:"block",fontSize:11,color:"var(--ink-muted)",marginTop:14}}>Actual Received Weight / Qty · ordered 50 kg</label><input type="number" value={actual} onChange={e=>setActual(Number(e.target.value))} style={{width:"100%",height:40,marginTop:6,border:"1px solid var(--border-hairline)",borderRadius:4,padding:"0 10px",background:"var(--bg-surface)",color:"var(--ink-primary)"}}/>
        <div className="badge badge-danger mono" style={{marginTop:10}}>-{shortage.toFixed(1)} kg / -{pct.toFixed(1)}% shortage · {formatIDR(discrepancy)} discrepancy</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginTop:12}}><button className="btn btn-danger" onClick={()=>dispatch({type:"WEIGH_IN",poId:po.id,actual})}>Accept Partial & Log Claim</button><button className="btn btn-primary" onClick={()=>alert("Full receipt confirmed")}>Confirm Full Receipt</button></div>
        <div style={{fontSize:11,color:"var(--ink-muted)",marginTop:10}}>Photo proof: <span className="badge">Attachment mock</span></div>
      </section>
    </div>
  </main>
}
