"use client";

import { useState } from "react";
import Link from "next/link";
import { ZoomIn } from "lucide-react";

export default function InvestigationPage(){
  const [ela,setEla]=useState(78); const [tab,setTab]=useState("Graph");
  return <main>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}><div><h1 style={{fontSize:20,margin:0}}>INV-2026-001 · CV Amanah Murah</h1><div style={{fontSize:11,color:"var(--ink-muted)",marginTop:4}}>Batch Audit · 2-hop penipuan segitiga</div></div><div style={{display:"flex",gap:5}}>{["Graph","Nota & Photo X-Ray","Execution Trace"].map(x=><button key={x} className={tab===x?"btn btn-primary":"btn"} style={{minHeight:30}} onClick={()=>setTab(x)}>{x}</button>)}</div></div>
    {tab==="Graph"&&<div style={{display:"grid",gridTemplateColumns:"1fr 260px",gap:10}}>
      <section className="card dot-grid" style={{height:520,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",left:45,top:220}}>{Node("SUPPLIER","CV Amanah Murah","#FEF2F2")}</div>
        <div style={{position:"absolute",left:280,top:95}}>{Node("PHONE/WA","0895-xxxx-9912","#F2F4F7")}</div>
        <div style={{position:"absolute",left:280,top:230}}>{Node("PHOTO HASH","a91f0c4e2d7b1184","#FEF2F2")}</div>
        <div style={{position:"absolute",left:280,top:365}}>{Node("BANK","BCA ****-8841","#F2F4F7")}</div>
        <div style={{position:"absolute",left:510,top:230}}>{Node("COMPLAINT","CMP-2026-0412","#FEF2F2")}</div>
        <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none"}}><defs><marker id="a" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#EF4444"/></marker></defs><path d="M180 250 L280 250" stroke="#EF4444" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#a)"/><path d="M420 250 L510 250" stroke="#EF4444" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#a)"/><path d="M180 250 L280 385" stroke="#EF4444" strokeWidth="2" strokeDasharray="5 4" markerEnd="url(#a)"/></svg>
        <div style={{position:"absolute",left:10,bottom:10,display:"flex",gap:5}}><button className="btn" style={{minHeight:30}}>Zoom Fit</button><button className="btn" style={{minHeight:30}}>Ring Only</button></div>
      </section>
      <aside className="card" style={{padding:14}}><strong style={{fontSize:13}}>Node Inspector</strong><div style={{marginTop:12,fontSize:12}}><b>CV Amanah Murah</b><div style={{color:"var(--ink-muted)",marginTop:5}}>Risk reason codes</div><span className="badge badge-danger" style={{marginTop:8}}>USES_STOLEN_PHOTO</span><span className="badge badge-danger" style={{margin:"5px 0"}}>BANK_LINKED_COMPLAINT</span><span className="badge badge-danger">DP_100_ONLY</span></div><Link href="/watchlist" className="btn" style={{width:"100%",marginTop:16,textDecoration:"none"}}>Open in Watchlist</Link></aside>
    </div>}
    {tab==="Nota & Photo X-Ray"&&<div style={{display:"grid",gridTemplateColumns:"1fr 300px",gap:10}}>
      <section className="card" style={{height:480,padding:18}}><div style={{height:"100%",background:"var(--bg-subtle)",border:"1px solid var(--border-hairline)",display:"grid",placeItems:"center",position:"relative",overflow:"hidden"}}><div style={{width:270,height:380,background:"var(--bg-surface)",border:"1px solid var(--border-hairline)",padding:28,fontFamily:"monospace",fontSize:12}}><b>NOTA WHOLESALE</b><div style={{marginTop:24}}>Minyakita 24 L <b>Rp292.800</b></div><div>DP 100% <b>Rp292.800</b></div><div style={{position:"absolute",left:`${ela}%`,top:0,bottom:0,width:2,background:"var(--danger-ink)"}}/></div><input type="range" min="0" max="100" value={ela} onChange={e=>setEla(Number(e.target.value))} style={{position:"absolute",bottom:12,width:"80%"}}/></div></section>
      <aside className="card" style={{padding:14}}><strong style={{fontSize:13}}>X-Ray Telemetry</strong>{[[ "EXIF","Software Tag Stripped"],["dHash","a91f0c4e2d7b1184"],["Hamming","4/64 · Match"],["ELA Variance",`${ela}/100`]].map(([l,v])=><div key={l} style={{borderTop:"1px solid var(--border-hairline)",marginTop:10,paddingTop:10,fontSize:11}}><span style={{color:"var(--ink-muted)"}}>{l}</span><div className="mono" style={{marginTop:4}}>{v}</div></div>)}<span className="badge badge-danger" style={{marginTop:14}}>TAMPERING SUSPECT</span></aside>
    </div>}
  </main>
}

function Node(type:string,label:string,bg:string){return <div style={{width:170,border:"1px solid var(--border-hairline)",borderRadius:6,background:"var(--bg-surface)",fontSize:11,overflow:"hidden"}}><div className="mono" style={{height:22,padding:"5px 8px",background:bg,fontSize:9,color:"var(--ink-muted)"}}>{type}</div><div style={{padding:"10px 8px",fontWeight:700}}>{label}</div></div>}
