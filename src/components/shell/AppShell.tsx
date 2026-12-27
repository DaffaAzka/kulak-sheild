"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { Bell, Boxes, ChevronLeft, ChevronRight, Command, LayoutDashboard, Moon, Settings, ShieldAlert, ShoppingCart, Sun, Truck, Users, Warehouse } from "lucide-react";
import { useAppState } from "@/src/lib/store";

const nav = [
  { label:"WORKSPACE", items:[
    { href:"/overview", label:"Overview", icon:LayoutDashboard },
    { href:"/inventory", label:"Bahan Baku", icon:Boxes, badge:"3" },
    { href:"/sourcing", label:"Sourcing & Fraud", icon:ShieldAlert },
    { href:"/recommendations", label:"Recommendations", icon:ShoppingCart },
  ]},
  { label:"LOGISTICS", items:[
    { href:"/orders", label:"Orders & Receive", icon:Truck, badge:"2" },
    { href:"/suppliers", label:"Suppliers", icon:Warehouse },
  ]},
  { label:"INTELLIGENCE", items:[
    { href:"/watchlist", label:"Watchlist", icon:ShieldAlert },
    { href:"/moderation", label:"Moderation", icon:Users },
  ]},
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { state, dispatch } = useAppState();
  const [collapsed,setCollapsed] = useState(false);
  const [palette,setPalette] = useState(false);
  const publicRoute = pathname === "/login" || pathname === "/onboarding";

  useEffect(() => {
    const handler=(e:KeyboardEvent)=>{ if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k") setPalette(true); };
    window.addEventListener("keydown",handler);
    return()=>window.removeEventListener("keydown",handler);
  },[]);

  if(publicRoute) return <>{children}</>;

  const width=collapsed?64:228;
  return (
    <div style={{minHeight:"100vh",background:"var(--bg-canvas)",color:"var(--ink-primary)"}}>
      <aside style={{position:"fixed",inset:"0 auto 0 0",width,zIndex:30,background:"var(--bg-surface)",borderRight:"1px solid var(--border-hairline)",display:"flex",flexDirection:"column",transition:"width .16s linear"}}>
        <div style={{height:52,display:"flex",alignItems:"center",gap:9,padding:"0 14px",borderBottom:"1px solid var(--border-hairline)"}}>
          <div style={{width:24,height:24,border:"1.5px solid var(--ink-primary)",borderRadius:6,display:"grid",placeItems:"center",fontWeight:900,fontSize:11}}>KS</div>
          {!collapsed&&<><strong style={{fontSize:14,letterSpacing:"-.02em"}}>KulakShield</strong><span className="mono" style={{fontSize:8,color:"var(--ink-muted)"}}>BANYUMAS</span></>}
        </div>
        <nav style={{flex:1,padding:"10px 8px",overflowY:"auto"}}>
          {nav.map(group=><div key={group.label} style={{marginBottom:14}}>
            {!collapsed&&<div className="mono" style={{padding:"6px 8px",fontSize:9,fontWeight:700,color:"var(--ink-muted)",letterSpacing:".08em"}}>{group.label}</div>}
            {group.items.map(item=>{
              const Icon=item.icon; const active=pathname===item.href||pathname.startsWith(item.href+"/");
              return <Link key={item.href} href={item.href} title={collapsed?item.label:undefined} style={{height:36,display:"flex",alignItems:"center",gap:9,borderRadius:4,padding:"0 9px",margin:"2px 0",textDecoration:"none",color:active?"var(--ink-primary)":"var(--ink-secondary)",background:active?"var(--bg-subtle)":"transparent",borderLeft:active?"2px solid var(--ink-primary)":"2px solid transparent",fontSize:13,fontWeight:active?700:520}}>
                <Icon size={16} strokeWidth={1.75}/>{!collapsed&&<span style={{flex:1}}>{item.label}</span>} {!collapsed&&item.badge&&<span className="badge badge-amber" style={{minHeight:18,padding:"0 5px"}}>{item.badge}</span>}
              </Link>
            })}
          </div>)}
        </nav>
        <div style={{borderTop:"1px solid var(--border-hairline)",padding:8}}>
          <Link href="/settings" className="btn" style={{width:"100%",justifyContent:collapsed?"center":"flex-start",border:"none",background:"transparent",textDecoration:"none"}}><Settings size={16}/>{!collapsed&&"Settings"}</Link>
          {!collapsed&&<div className="card" style={{marginTop:6,padding:"8px 9px"}}><div style={{fontSize:12,fontWeight:700}}>{state.storeName}</div><div className="mono" style={{fontSize:9,color:"var(--ink-muted)"}}>PWT {state.kecamatan.replace("Purwokerto ","").toUpperCase()}</div></div>}
          <button className="btn" style={{width:"100%",marginTop:6,justifyContent:collapsed?"center":"flex-start",border:"none",background:"transparent"}} onClick={()=>{dispatch({type:"RESET"});router.push("/login");}}><ChevronLeft size={16}/>{!collapsed&&"Sign Out"}</button>
        </div>
      </aside>
      <main style={{marginLeft:width,transition:"margin-left .16s linear",minHeight:"100vh"}}>
        <header style={{height:52,position:"sticky",top:0,zIndex:20,background:"var(--bg-surface)",borderBottom:"1px solid var(--border-hairline)",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 18px"}}>
          <div style={{display:"flex",alignItems:"center",gap:10,minWidth:0}}>
            <button className="btn" style={{width:30,minHeight:30,padding:0}} onClick={()=>setCollapsed(v=>!v)}>{collapsed?<ChevronRight size={15}/>:<ChevronLeft size={15}/>}</button>
            <button className="btn mono" onClick={()=>setPalette(true)} style={{width:260,height:32,minHeight:32,justifyContent:"flex-start",color:"var(--ink-muted)",fontSize:11}}><Command size={13}/><span>Search bahan baku, supplier, PO...</span><span style={{marginLeft:"auto"}}>⌘K</span></button>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <span className="badge mono" style={{color:"var(--ink-muted)"}}>SYNTHETIC DATA</span>
            <div className="badge" style={{padding:2,gap:0}}><button onClick={()=>dispatch({type:"SET_ROLE",role:"Buyer"})} className="btn" style={{minHeight:26,padding:"3px 7px",border:"none",background:state.role==="Buyer"?"var(--bg-subtle)": "transparent",fontSize:11}}>Buyer</button><button onClick={()=>dispatch({type:"SET_ROLE",role:"Moderator"})} className="btn" style={{minHeight:26,padding:"3px 7px",border:"none",background:state.role==="Moderator"?"var(--bg-subtle)": "transparent",fontSize:11}}>Moderator</button></div>
            <button className="btn" style={{width:32,minHeight:32,padding:0}} onClick={()=>dispatch({type:"SET_THEME",theme:state.theme==="dark"?"light":"dark"})}>{state.theme==="dark"?<Sun size={15}/>:<Moon size={15}/>}</button>
            <button className="btn" style={{width:32,minHeight:32,padding:0,position:"relative"}}><Bell size={15}/><span style={{position:"absolute",right:5,top:5,width:5,height:5,borderRadius:"50%",background:"var(--danger-dot)"}}/></button>
          </div>
        </header>
        <div style={{padding:"20px 22px 28px"}}>{children}</div>
      </main>
      {palette&&<div onMouseDown={()=>setPalette(false)} style={{position:"fixed",inset:0,zIndex:100,background:"rgba(15,23,42,.18)",display:"flex",justifyContent:"center",paddingTop:90}}>
        <div onMouseDown={e=>e.stopPropagation()} className="card" style={{width:520,height:250,padding:8,boxShadow:"0 8px 24px rgba(15,23,42,.12)"}}>
          <input autoFocus placeholder="Jump to..." style={{width:"100%",height:40,border:"none",borderBottom:"1px solid var(--border-hairline)",background:"transparent",padding:"0 10px",color:"var(--ink-primary)"}}/>
          {[["Overview","/overview"],["Bahan Baku","/inventory"],["Sourcing & Fraud","/sourcing"],["Recommendations","/recommendations"],["Orders & Receive","/orders"],["Watchlist","/watchlist"]].map(([label,href])=><button key={href} className="btn" style={{width:"100%",justifyContent:"flex-start",border:"none",marginTop:2}} onClick={()=>{setPalette(false);router.push(href)}}>{label}<span className="mono" style={{marginLeft:"auto",color:"var(--ink-muted)"}}>{href}</span></button>)}
        </div>
      </div>}
    </div>
  );
}
