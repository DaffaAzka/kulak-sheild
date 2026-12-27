"use client";

import Link from "next/link";
import { useState } from "react";
import { Download, Plus, Search } from "lucide-react";
import { useAppState } from "@/src/lib/store";
import { daysLeft, formatIDR } from "@/src/lib/format";

export default function InventoryPage(){
  const {state,dispatch}=useAppState(); const [used,setUsed]=useState<Record<string,number>>({});
  const [filter,setFilter]=useState("All");
  const visible=state.inventory.filter(i=>filter==="All"||(filter==="Low Stock"&&daysLeft(i.stock,i.burn)<3)||(filter==="Price Spike"&&i.code==="CABAI_RAWIT")||(filter==="Healthy"&&daysLeft(i.stock,i.burn)>=3));
  return <main>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}><div><h1 style={{fontSize:20,margin:0,letterSpacing:"-.03em"}}>Bahan Baku Organizer</h1><div style={{fontSize:11,color:"var(--ink-muted)",marginTop:4}}>7 commodities · local inventory ledger</div></div><button className="btn"><Plus size={15}/>Add Bahan Baku</button></div>
    <div className="card" style={{padding:9,display:"flex",gap:7,alignItems:"center",marginBottom:10}}>
      {["All","Low Stock","Price Spike","Healthy"].map(x=><button key={x} className={filter===x?"btn btn-primary":"btn"} style={{minHeight:30,padding:"5px 9px"}} onClick={()=>setFilter(x)}>{x}</button>)}
      <label style={{marginLeft:"auto",display:"flex",alignItems:"center",gap:7,border:"1px solid var(--border-hairline)",height:32,borderRadius:4,padding:"0 8px",color:"var(--ink-muted)"}}><Search size={14}/><input placeholder="Search..." style={{border:"none",outline:"none",width:150,background:"transparent",color:"var(--ink-primary)"}}/></label><button className="btn" style={{minHeight:32}} onClick={()=>alert("CSV export ready")}><Download size={14}/>Export CSV</button>
    </div>
    <section className="card"><div className="table-wrap"><table className="data-table"><thead><tr><th>Item & Code</th><th>Stock / Unit</th><th>Par</th><th>Burn / Day</th><th>Days Left</th><th>Last Paid / Avg</th><th>Ceiling</th><th></th></tr></thead><tbody>{visible.map(i=>{
      const days=daysLeft(i.stock,i.burn); const delta=(i.lastPaid/i.ceiling-1)*100;
      return <tr key={i.code}><td><strong>{i.name}</strong><div className="mono" style={{fontSize:9,color:"var(--ink-muted)"}}>{i.code}</div></td><td><span className="mono">{i.stock} {i.unit}</span><div style={{width:100,height:4,background:"var(--bg-subtle)",marginTop:6}}><div style={{width:`${Math.min(100,i.stock/i.par*100)}%`,height:"100%",background:days<3?"var(--amber-dot)":"var(--safe-dot)"}}/></div></td><td className="mono">{i.par} {i.unit}</td><td className="mono">{i.burn}</td><td><span className={`badge mono ${days<2?"badge-danger":days<3?"badge-amber":"badge-safe"}`}>{days.toFixed(1)} d</span></td><td className="mono" style={{fontSize:12}}>{formatIDR(i.lastPaid)}<br/><span style={{color:"var(--ink-muted)"}}>{formatIDR(i.avg)}</span></td><td><span className="mono" style={{fontSize:12}}>{i.ceilingType} {formatIDR(i.ceiling)}</span><div className="mono" style={{fontSize:10,color:delta>0?"var(--danger-ink)":"var(--safe-ink)"}}>{delta>=0?"+":""}{delta.toFixed(1)}%</div></td><td><div style={{display:"flex",gap:5,alignItems:"center"}}><input type="number" min="0" step="0.1" value={used[i.code]??0} onChange={e=>setUsed(v=>({...v,[i.code]:Number(e.target.value)}))} style={{width:54,height:30,border:"1px solid var(--border-hairline)",borderRadius:4,padding:"0 6px",background:"var(--bg-surface)",color:"var(--ink-primary)"}}/><button className="btn" style={{minHeight:30,padding:"5px 7px"}} onClick={()=>dispatch({type:"USE_STOCK",code:i.code,qty:used[i.code]??0})}>- Used</button><Link className="btn" href={`/inventory/${i.code}`} style={{minHeight:30,padding:"5px 7px",textDecoration:"none"}}>Details</Link></div></td></tr>
    })}</tbody></table></div></section>
  </main>
}
