"use client";

import { useState } from "react";
import { useAppState } from "@/src/lib/store";

export default function SettingsPage(){
  const {state,dispatch}=useAppState(); const [name,setName]=useState(state.storeName);
  return <main style={{maxWidth:760}}><h1 style={{fontSize:20,margin:"0 0 12px"}}>Store & Preferences</h1>
    <section className="card" style={{padding:16,marginBottom:10}}><strong style={{fontSize:13}}>Store Profile</strong><div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:12}}><label style={{fontSize:11}}>Store Name<input value={name} onChange={e=>setName(e.target.value)} style={{display:"block",width:"100%",height:38,marginTop:6,border:"1px solid var(--border-hairline)",borderRadius:4,padding:"0 9px",background:"var(--bg-surface)",color:"var(--ink-primary)"}}/></label><label style={{fontSize:11}}>Kecamatan<select style={{display:"block",width:"100%",height:38,marginTop:6,border:"1px solid var(--border-hairline)",borderRadius:4,padding:"0 9px",background:"var(--bg-surface)",color:"var(--ink-primary)"}}><option>{state.kecamatan}</option></select></label></div><button className="btn btn-primary" style={{marginTop:10}} onClick={()=>dispatch({type:"UPDATE_STORE",name,kecamatan:state.kecamatan})}>Save Profile</button></section>
    <section className="card" style={{padding:16,marginBottom:10}}>
      <strong style={{fontSize:13}}>Inventory Alert Rules</strong>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:12}}>
        {["Low-Stock Buffer","Short-Weight Tolerance"].map((x,i)=><label key={x} style={{fontSize:11}}>{x}<input defaultValue={i===0?"3 days":"5%"} style={{display:"block",width:"100%",height:38,marginTop:6,border:"1px solid var(--border-hairline)",borderRadius:4,padding:"0 9px",background:"var(--bg-surface)",color:"var(--ink-primary)"}}/></label>)}
      </div>
    </section>
    <section className="card" style={{padding:16,marginBottom:10}}>
      <strong style={{fontSize:13}}>Appearance & Role Preview</strong>
      <div style={{display:"flex",gap:8,marginTop:12}}>
        <button className={state.theme==="light"?"btn btn-primary":"btn"} onClick={()=>dispatch({type:"SET_THEME",theme:"light"})}>Crisp Light</button>
        <button className={state.theme==="dark"?"btn btn-primary":"btn"} onClick={()=>dispatch({type:"SET_THEME",theme:"dark"})}>Dark</button>
        <button className="btn" onClick={()=>dispatch({type:"SET_ROLE",role:state.role==="Buyer"?"Moderator":"Buyer"})}>{state.role==="Buyer"?"Preview Moderator":"Preview Buyer"}</button>
      </div>
    </section>
    <section className="card" style={{padding:16,borderColor:"var(--danger-border)"}}><strong style={{fontSize:13,color:"var(--danger-ink)"}}>Danger Zone</strong><div style={{fontSize:11,color:"var(--ink-muted)",margin:"8px 0"}}>Restore all local demo state to pristine fixtures.</div><button className="btn btn-danger" onClick={()=>{localStorage.removeItem("kulakshield-state");dispatch({type:"RESET"});}}>Reset Demo Data</button></section>
  </main>
}
