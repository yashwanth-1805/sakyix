import { useState } from "react"
import { MessageCircle, Search, Trash2 } from "lucide-react"
import { people, students } from "../data/pages"
import { Avatar, Empty, PageHeader, Verified } from "../components/PageKit"
import { usePersistentState } from "../hooks"

export function SavedProfiles() {
  const [query,setQuery]=useState(""),[removed,setRemoved]=usePersistentState<number[]>("saved.removed",[])
  const list=people.slice(0,6).filter((p,i)=>!removed.includes(i)&&p.toLowerCase().includes(query.toLowerCase()))
  return <div className="feature-page"><PageHeader eyebrow="YOUR COLLECTION" title="Saved profiles" description="Quickly return to students and mentors you want to connect with."/><label className="feature-search standalone"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search saved profiles"/></label>{list.length?<div className="saved-grid">{list.map((p,i)=><article className="card saved-card" key={p}><Avatar name={p} large/><h3>{p}</h3><Verified mentor={i%2===0}/><p>{i%2?"Student · IIT Bombay":"Mentor · AIIMS Delhi"}</p><div><button className="button secondary" onClick={()=>setRemoved(v=>[...v,i])}><Trash2/>Remove</button><button className="button secondary">View Profile</button><button className="icon-btn"><MessageCircle/></button></div></article>)}</div>:<Empty label="No saved profiles"/>}</div>
}
