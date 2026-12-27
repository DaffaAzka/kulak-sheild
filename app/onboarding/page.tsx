"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAppState } from "@/src/lib/store";

export default function Onboarding(){
  const router=useRouter(); const {dispatch}=useAppState();
  const [name,setName]=useState("Warung Mbak Sari"); const [kecamatan,setKecamatan]=useState("Purwokerto Timur");
  return <main style={{minHeight:"100vh",display:"grid",placeItems:"center",padding:24}}>
    <div className="card" style={{width:"100%",maxWidth:620,padding:24}}>
      <span className="mono" style={{fontSize:10,color:"var(--ink-muted)"}}>SETUP 1/1</span>
      <h1 style={{fontSize:26,letterSpacing:"-.03em",margin:"8px 0 20px"}}>Store Setup</h1>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
        <label style={{fontSize:12,fontWeight:700}}>Store Name<input value={name} onChange={e=>setName(e.target.value)} style={{display:"block",width:"100%",height:40,marginTop:7,border:"1px solid var(--border-hairline)",borderRadius:4,padding:"0 10px",background:"var(--bg-surface)",color:"var(--ink-primary)"}}/></label>
        <label style={{fontSize:12,fontWeight:700}}>Kecamatan<select value={kecamatan} onChange={e=>setKecamatan(e.target.value)} style={{display:"block",width:"100%",height:40,marginTop:7,border:"1px solid var(--border-hairline)",borderRadius:4,padding:"0 10px",background:"var(--bg-surface)",color:"var(--ink-primary)"}}><option>Purwokerto Timur</option><option>Purwokerto Barat</option><option>Purwokerto Utara</option></select></label>
      </div>
      <div style={{marginTop:16,fontSize:12,fontWeight:700}}>Default Risk Mode</div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginTop:7}}>{["100% COD Only","Balanced","Lowest Cost Safe"].map((x,i)=><button key={x} className="card" style={{padding:12,textAlign:"left",border:i===1?"1.5px solid var(--ink-primary)":undefined,background:"var(--bg-surface)",color:"var(--ink-primary)",cursor:"pointer"}}><strong style={{fontSize:12}}>{x}</strong></button>)}</div>
      <div style={{marginTop:16,fontSize:12,fontWeight:700}}>Low-Stock Alert Buffer</div>
      <div style={{display:"flex",gap:6,marginTop:7}}>{[2,3,5].map(v=><button key={v} className={v===3?"btn btn-primary":"btn"}>{v} days</button>)}</div>
      <button className="btn btn-primary" style={{width:"100%",marginTop:20}} onClick={()=>{dispatch({type:"UPDATE_STORE",name,kecamatan});router.push("/overview");}}>Launch Workspace →</button>
    </div>
  </main>
}
