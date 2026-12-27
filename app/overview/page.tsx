"use client";

import Link from "next/link";
import { AlertTriangle, ArrowRight, ShieldAlert, Truck } from "lucide-react";
import { useAppState } from "@/src/lib/store";
import { formatIDR, daysLeft } from "@/src/lib/format";

export default function OverviewPage(){
  const {state}=useAppState();
  const low=state.inventory.filter(i=>daysLeft(i.stock,i.burn)<3);
  return (
    <main>
      <div style={{display:"flex",alignItems:"end",justifyContent:"space-between",marginBottom:18}}>
        <div>
          <div style={{fontSize:20,fontWeight:750,letterSpacing:"-.03em"}}>{state.storeName} · {state.kecamatan}</div>
          <div style={{fontSize:11,color:"var(--ink-muted)",marginTop:4}}>Last checked 2 mins ago</div>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button className="btn">Log Stock Used</button>
          <Link href="/sourcing" className="btn btn-primary" style={{textDecoration:"none"}}><ShieldAlert size={15}/>Auto-Source Low Stock ({low.length})</Link>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
        {[["Low-Stock Alerts",`${low.length} items`,"Min 1.1 days left","var(--amber-dot)"],["Est. Safe Restock","Rp1.185.600","Rp34.150 under avg","var(--safe-dot)"],["Blocked Risk / Traps","Rp292.800","2 offers quarantined","var(--danger-dot)"],["Active Shipments","2 POs","1 weigh-in · 1 resi alert","var(--agent-dot)"]].map(([title,value,sub,dot])=>(
          <div key={title as string} className="card" style={{padding:14}}>
            <div style={{fontSize:11,color:"var(--ink-muted)"}}>{title}</div>
            <div className="mono" style={{fontSize:18,fontWeight:800,margin:"7px 0"}}><span className="dot" style={{display:"inline-block",background:dot as string,marginRight:7}}/> {value}</div>
            <div style={{fontSize:11,color:"var(--ink-secondary)"}}>{sub}</div>
          </div>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"65% 35%",gap:10,marginTop:10}}>
        <section className="card" style={{overflow:"hidden"}}>
          <div style={{height:44,padding:"0 14px",display:"flex",alignItems:"center",justifyContent:"space-between",borderBottom:"1px solid var(--border-hairline)"}}>
            <strong style={{fontSize:13}}>Restock Queue</strong><span className="badge badge-amber">3 priority items</span>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead><tr><th>Item</th><th>Stock</th><th>Days Left</th><th>Last Paid / HET/HAP</th><th></th></tr></thead>
              <tbody>
                {state.inventory.filter(i=>i.code==="BERAS_SPHP"||i.code==="MINYAKITA"||i.code==="GULA_CURAH"||i.code==="CABAI_RAWIT").map(i=>{
                  const days=daysLeft(i.stock,i.burn);
                  return (
                    <tr key={i.code}>
                      <td><strong>{i.name}</strong><div className="mono" style={{fontSize:9,color:"var(--ink-muted)"}}>{i.code}</div></td>
                      <td><div className="mono" style={{fontSize:12}}>{i.stock} / {i.par} {i.unit}</div></td>
                      <td><span className={`badge ${days<2?"badge-danger":days<3?"badge-amber":"badge-safe"} mono`}>{days.toFixed(1)} d</span></td>
                      <td className="mono">{formatIDR(i.lastPaid)} / {formatIDR(i.ceiling)}</td>
                      <td><Link className="btn" href="/sourcing" style={{minHeight:30}}>Source</Link></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <div style={{display:"grid",gap:10}}>
          <section className="card" style={{padding:14}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}><strong style={{fontSize:13}}>Active Logistics Alerts</strong><Truck size={15}/></div>
            <Link href="/orders/PO-KS-2026-0084" style={{display:"flex",justifyContent:"space-between",textDecoration:"none",color:"var(--ink-primary)",borderTop:"1px solid var(--border-hairline)",marginTop:10,paddingTop:10,fontSize:12}}><span>PO-0084 Short-weigh in</span><ArrowRight size={14}/></Link>
            <Link href="/orders/PO-KS-2026-0085" style={{display:"flex",justifyContent:"space-between",textDecoration:"none",color:"var(--ink-primary)",borderTop:"1px solid var(--border-hairline)",marginTop:8,paddingTop:8,fontSize:12}}><span>PO-0085 Ghost resi alert</span><ArrowRight size={14}/></Link>
          </section>
          <section className="card" style={{padding:14}}>
            <strong style={{fontSize:13}}>Price Spike Watch</strong>
            <div style={{display:"flex",alignItems:"center",gap:8,marginTop:10}}><AlertTriangle size={16} style={{color:"var(--amber-ink)"}}/><div><strong style={{fontSize:12}}>CABAI_RAWIT</strong><div className="mono" style={{fontSize:11,color:"var(--danger-ink)"}}>+16.0% vs HAP</div></div></div>
          </section>
          <section className="card" style={{padding:14}}>
            <strong style={{fontSize:13}}>Recent Fraud Blocks</strong>
            <div style={{display:"grid",gap:7,marginTop:10}}>
              <Link className="badge badge-danger" href="/sourcing/investigations/inv-001" style={{textDecoration:"none"}}>2-hop ring · CV Amanah</Link>
              <Link className="badge badge-amber" href="/watchlist" style={{textDecoration:"none"}}>UD Berkah Jaya · probe</Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
