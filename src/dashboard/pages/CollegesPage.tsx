import { useState } from "react"
import { MapPin, Search } from "lucide-react"
import { colleges, students } from "../data/pages"
import { Modal, PageHeader } from "../components/PageKit"
import { FilterSelect } from "./shared"

export function CollegesPage() {
  const [query,setQuery]=useState(""),[type,setType]=useState(""),[selected,setSelected]=useState<number[]>([]),[compare,setCompare]=useState(false)
  const list=colleges.filter(c=>(!type||c.type===type)&&c.name.toLowerCase().includes(query.toLowerCase()))
  const toggle=(id:number)=>setSelected(v=>v.includes(id)?v.filter(x=>x!==id):v.length<3?[...v,id]:v)
  return <div className="feature-page"><PageHeader eyebrow="INSTITUTIONS" title="Top colleges" description="Explore verified college communities and compare opportunities." actions={<button className="button primary" disabled={selected.length<2} onClick={()=>setCompare(true)}>Compare colleges ({selected.length})</button>}/>
    <section className="card inline-filters"><label className="feature-search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search colleges"/></label><FilterSelect label="Type" value={type} set={setType} options={["Medical","Engineering","University","Management"]}/><FilterSelect label="State" options={["Delhi","Karnataka","Maharashtra","Rajasthan"]}/><FilterSelect label="Ranking" options={["Top 5","Top 10","Top 25"]}/></section>
    <div className="college-grid">{list.map(c=><article className="card college-card" key={c.id}><label className="compare-check"><input type="checkbox" checked={selected.includes(c.id)} onChange={()=>toggle(c.id)}/>Compare</label><span className="college-logo">{c.name.split(" ").slice(0,2).map(x=>x[0]).join("")}</span><h3>{c.name}</h3><p><MapPin/>{c.city} · {c.type}</p><span className="rank">#{c.rank} in {c.type}</span><div className="college-stats"><span><strong>{c.students}</strong>Students</span><span><strong>{c.mentors}</strong>Mentors</span></div><button className="button secondary">View Community</button></article>)}</div>
    {compare&&<Modal title="Compare colleges" onClose={()=>setCompare(false)}><div className="compare-table"><table><thead><tr><th>College</th>{selected.map(id=><th key={id}>{colleges.find(c=>c.id===id)?.name}</th>)}</tr></thead><tbody>{[["Courses","35+ programmes"],["Fee range","₹1.2–4.8L/year"],["Placements","92%"],["Student rating","4.7 / 5"]].map(r=><tr key={r[0]}><th>{r[0]}</th>{selected.map(id=><td key={id}>{r[1]}</td>)}</tr>)}</tbody></table></div></Modal>}
  </div>
}
