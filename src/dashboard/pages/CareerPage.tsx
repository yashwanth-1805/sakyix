import { useState } from "react"
import { Building2, GraduationCap, Star } from "lucide-react"
import { PageHeader } from "../components/PageKit"
import { BookingModal } from "./BookingModal"
import { Detail, RecordRow } from "./shared"

export function CareerPage() {
  const paths=["Medicine","Engineering","Research","Management","Government exams","Study abroad"],[path,setPath]=useState(paths[1]),[book,setBook]=useState(false)
  return <div className="feature-page"><PageHeader eyebrow="PLAN YOUR FUTURE" title="Career guidance" description="Explore paths, build a roadmap and prepare for your next opportunity." actions={<button className="button primary" onClick={()=>setBook(true)}>Book a career session</button>}/><div className="path-grid">{paths.map(p=><button className={`card path-card ${path===p?"active":""}`} onClick={()=>setPath(p)} key={p}><GraduationCap/><strong>{p}</strong><span>Explore roadmap</span></button>)}</div><Detail title={`${path} roadmap`}><div className="roadmap">{["Explore roles and outcomes","Build foundational skills","Complete a guided project","Prepare your portfolio","Apply and interview"].map((x,i)=><div key={x}><span>{i+1}</span><strong>{x}</strong><p>{i<2?"In progress":"Upcoming milestone"}</p></div>)}</div></Detail><div className="triple-grid"><Detail title="Scholarships">{["National Merit Scholarship","Innovation Fellowship","Higher Education Grant"].map(x=><RecordRow icon={<Star/>} title={x} meta="Applications open"/>)}</Detail><Detail title="Placement checklist">{["Update resume","Practice DSA","Mock interview","Portfolio review"].map(x=><label className="check-item" key={x}><input type="checkbox"/>{x}</label>)}</Detail><Detail title="Internships">{["Product Engineering Intern","Research Assistant","Data Analyst Intern"].map(x=><RecordRow icon={<Building2/>} title={x} meta="Applications open"/>)}</Detail></div>{book&&<BookingModal name="Career mentor" onClose={()=>setBook(false)} onDone={()=>setBook(false)}/>}</div>
}
