"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useAppState } from "@/src/lib/store";
import { daysLeft, formatIDR } from "@/src/lib/format";

export default function ItemDetail(){
  const {itemCode}=useParams<{itemCode:string}>(); const {state}=useAppState();
  const item=state.inventory.find(i=>i.code===itemCode)??state.inventory[0]; const days=daysLeft(item.stock,item.burn);
  return <main>
    <Link href="/inventory" style={{fontSize:12,color:"var(--ink-muted)",textDecoration:"none"}}>← Inventory / {item.code}</Link>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"end",margin:"12px 0 14px"}}><div><h1 style={{fontSize:22,margin:0,letterSpacing:"-.03em"}}>{item.name}</h1><span className="mono" style={{fontSize:10,color:"var(--ink-muted)"}}>{item.code} · {item.unit}</span></div><Link href="/sourcing" className="btn btn-primary">Add to Restock Run</Link></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
      {[["Current Stock",`${item.stock} ${item.unit}`],["Days Left",`${days.toFixed(1)} d`],["Burn / Day",`${item.burn} ${item.unit}`],["Last Paid",formatIDR(item.lastPaid)]].map(([l,v])=><div key={l} className="card" style={{padding:14}}><div style={{fontSize:11,color:"var(--ink-muted)"}}>{l}</div><div className="mono" style={{fontSize:18,fontWeight:800,marginTop:7}}>{v}</div></div>)}
    </div>
    <div style={{display:"grid",gridTemplateColumns:"65% 35%",gap:10,marginTop:10}}>
      <section className="card" style={{padding:14}}><strong style={{fontSize:13}}>Unit Cost vs {item.ceilingType}</strong><div style={{height:220,display:"flex",alignItems:"end",gap:12,padding:"30px 20px 18px",borderBottom:"1px solid var(--border-hairline)"}}>{[.8,.72,.75,.68,.82,.76,.88].map((h,i)=><div key={i} style={{flex:1,height:`${h*160}px`,background:i===6?"var(--danger-dot)":"var(--agent-dot)",opacity:.75}}/>)}<div style={{position:"absolute",height:1,width:"55%",background:"var(--amber-dot)",transform:"translateY(-115px)"}}/></div></section>
      <section className="card" style={{padding:14}}><strong style={{fontSize:13}}>Stock Movement Ledger</strong>{[["TODAY","Stock used","-2.0"],["26 DEC","Delivery weighed","-"] ,["25 DEC","PO received","+25.0"]].map((r,i)=><div key={i} style={{display:"grid",gridTemplateColumns:"65px 1fr auto",gap:8,borderTop:"1px solid var(--border-hairline)",marginTop:i?8:12,paddingTop:10,fontSize:11}}><span className="mono" style={{color:"var(--ink-muted)"}}>{r[0]}</span><span>{r[1]}</span><span className="mono">{r[2]}</span></div>)}</section>
    </div>
  </main>
}
