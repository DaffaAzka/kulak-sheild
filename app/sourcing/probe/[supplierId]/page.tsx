"use client";

import Link from "next/link";
import { useState } from "react";
import { Play, RotateCcw, ShieldAlert } from "lucide-react";

export default function ProbePage(){
  const [score,setScore]=useState(46); const [ran,setRan]=useState(false);
  const run=()=>{setRan(true);[64,79,94].forEach((v,i)=>setTimeout(()=>setScore(v),500*(i+1)));};
  return <main>
    <div className="card" style={{padding:12,borderColor:"var(--amber-border)",background:"var(--amber-bg)",marginBottom:10}}>
      <div style={{display:"flex",alignItems:"center",gap:8,color:"var(--amber-ink)",fontSize:12,fontWeight:700}}><ShieldAlert size={15}/>Isolated Simulated Supplier Sandbox · Zero external messages sent</div>
      <div style={{display:"grid",gridTemplateColumns:"1.2fr 1fr 1fr",marginTop:8,fontSize:12}}><strong>UD Berkah Jaya · Wangon</strong><span>Minyakita <b className="mono">Rp12.800/L</b></span><span>Account age: <b className="mono">11 days</b></span></div>
    </div>
    <div style={{display:"flex",justifyContent:"space-between",marginBottom:8}}><div><button className="btn btn-amber" onClick={run}><Play size={14}/>{ran?"Replay Probe":"Authorize & Deploy 3-Turn Probe"}</button>{ran&&<button className="btn" style={{marginLeft:6}} onClick={()=>setScore(46)}><RotateCcw size={14}/>Reset</button>}</div><button className="btn">Skip / Mark Unsafe</button></div>
    <div style={{display:"grid",gridTemplateColumns:"72% 28%",gap:10}}>
      <section className="card" style={{overflow:"hidden"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1.25fr 1fr",borderBottom:"1px solid var(--border-hairline)",minHeight:38,alignItems:"center",padding:"0 10px",fontSize:10,color:"var(--ink-muted)",fontWeight:700}}><span>Inspector Challenge</span><span>Supplier Reply (Simulated)</span><span>Detected Flag & Points</span></div>
        {[["1 · [NONCE: KS-749]","Demands stock photo beside random one-time code + date.","Deflects and pressures immediate transfer.","REFUSED NONCE (+18)"],["2 · [COD / PICKUP]","Requests inspection and COD pickup at Wangon warehouse.","Imposes urgency and insists on DP 100%.","COD DODGE (+15)"],["3 · [IDENTITY & MATH]","Confirms subtotal and store bank holder.","BCA holder: Budi Santoso; invoice mismatch.","REKENING MISMATCH (+15)"]].map(r=><div key={r[0]} style={{display:"grid",gridTemplateColumns:"1fr 1.25fr 1fr",gap:10,borderBottom:"1px solid var(--border-hairline)",padding:12,fontSize:12,minHeight:105}}><div><strong className="mono" style={{fontSize:11}}>{r[0]}</strong><div style={{marginTop:8,color:"var(--ink-secondary)"}}>{r[1]}</div></div><div style={{color:"var(--ink-secondary)"}}>{r[2]}</div><div><span className="badge badge-danger">{r[3]}</span></div></div>)}
      </section>
      <aside className="card" style={{padding:14}}>
        <div style={{fontSize:11,color:"var(--ink-muted)"}}>Contradiction Meter</div><div className={`mono badge ${score>=94?"badge-danger":score>=64?"badge-amber":"badge-amber"}`} style={{margin:"8px 0",fontSize:20,padding:"6px 8px"}}>{score} {score>=94?"CRITICAL":"AMBER"}</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(12,1fr)",gap:3,height:170,alignItems:"end"}}>{Array.from({length:12}).map((_,i)=>{const level=(i+1)/12*100;return <div key={i} style={{height:`${(i+1)*7}%`,background:level<=score?(score>=94?"var(--danger-dot)":level>=64?"var(--amber-dot)": "var(--agent-dot)"):"var(--bg-subtle)"}}/>})}</div>
        <div style={{marginTop:12,fontSize:12}}>{["Nonce refused","COD pickup dodged","Holder mismatch","DP pressure detected"].map(x=><div key={x} style={{padding:"6px 0",borderTop:"1px solid var(--border-hairline)"}}>• {x}</div>)}</div>
        {score>=94&&<><div className="badge badge-danger" style={{marginTop:8}}>PROBE FAILED · QUARANTINED</div><Link href="/recommendations" className="btn btn-primary" style={{width:"100%",marginTop:10,textDecoration:"none"}}>Auto-Reroute & View Recommendations</Link></>}
      </aside>
    </div>
  </main>
}
