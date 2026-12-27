"use client";

import { useRouter } from "next/navigation";
import { useAppState } from "@/src/lib/store";
import { Network, ShieldCheck, Store, UserRound } from "lucide-react";

export default function LoginPage(){
  const router=useRouter();
  const {dispatch}=useAppState();
  const enter=(role:"Buyer"|"Moderator")=>{dispatch({type:"SIGN_IN",role});router.push(role==="Moderator"?"/moderation":"/onboarding");};
  return <main style={{minHeight:"100vh",display:"grid",gridTemplateColumns:"52% 48%",background:"var(--bg-surface)"}}>
    <section className="dot-grid" style={{position:"relative",display:"flex",flexDirection:"column",justifyContent:"space-between",padding:"42px"}}>
      <div style={{display:"flex",alignItems:"center",gap:10}}><div style={{width:28,height:28,border:"1.5px solid var(--ink-primary)",borderRadius:6,display:"grid",placeItems:"center",fontWeight:900,fontSize:11}}>KS</div><strong>KulakShield</strong><span className="mono badge" style={{fontSize:9}}>BANYUMAS</span></div>
      <div style={{maxWidth:520}}>
        <Network size={44} strokeWidth={1.25} style={{color:"var(--agent-ink)",marginBottom:18}}/>
        <h1 style={{fontSize:38,lineHeight:1.05,letterSpacing:"-.04em",margin:"0 0 14px",maxWidth:430}}>Bahan baku aman.<br/>Keuangan tetap sehat.</h1>
        <p style={{color:"var(--ink-secondary)",maxWidth:430,lineHeight:1.7}}>Cheapest safe sourcing, anti-fraud forensics, and logistics protection for warung and small resellers.</p>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8}}>
        {[["3","Low-stock items","amber"],["142","Graph entities","agent"],["0%","Unapproved transfers","safe"]].map(([v,l,t])=><div key={l} className="card" style={{padding:13}}><div className={`mono badge badge-${t}`} style={{fontSize:16,padding:"4px 8px"}}>{v}</div><div style={{fontSize:11,color:"var(--ink-muted)",marginTop:8}}>{l}</div></div>)}
      </div>
    </section>
    <section style={{display:"grid",placeItems:"center",padding:32}}>
      <div style={{width:"100%",maxWidth:420}}>
        <h2 style={{fontSize:24,letterSpacing:"-.03em",margin:"0 0 20px"}}>Masuk ke workspace</h2>
        <div className="card" style={{padding:20}}>
          <label style={{display:"block",fontSize:12,fontWeight:700,marginBottom:7}}>Email</label><input defaultValue="sari@warung.demo" style={{width:"100%",height:40,border:"1px solid var(--border-hairline)",borderRadius:4,padding:"0 10px",background:"var(--bg-surface)",color:"var(--ink-primary)"}}/>
          <label style={{display:"block",fontSize:12,fontWeight:700,margin:"14px 0 7px"}}>Password</label><input type="password" defaultValue="kulakshield" style={{width:"100%",height:40,border:"1px solid var(--border-hairline)",borderRadius:4,padding:"0 10px",background:"var(--bg-surface)",color:"var(--ink-primary)"}}/>
          <button className="btn btn-primary" style={{width:"100%",marginTop:16}} onClick={()=>enter("Buyer")}><ShieldCheck size={15}/>Sign in</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:12}}>
          <button className="card" onClick={()=>enter("Buyer")} style={{padding:12,textAlign:"left",cursor:"pointer",background:"var(--bg-surface)",color:"var(--ink-primary)"}}><Store size={16}/><strong style={{display:"block",margin:"7px 0 3px",fontSize:12}}>Enter Demo Store</strong><span style={{fontSize:10,color:"var(--ink-muted)"}}>Warung Mbak Sari</span></button>
          <button className="card" onClick={()=>enter("Moderator")} style={{padding:12,textAlign:"left",cursor:"pointer",background:"var(--bg-surface)",color:"var(--ink-primary)"}}><UserRound size={16}/><strong style={{display:"block",margin:"7px 0 3px",fontSize:12}}>Preview as Moderator</strong><span style={{fontSize:10,color:"var(--ink-muted)"}}>Admin / Audit Queue</span></button>
        </div>
      </div>
    </section>
  </main>
}
