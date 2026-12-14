import { useMemo, useState } from "react"
import { Building2, Check, MessageCircle, Search, UserPlus, X } from "lucide-react"
import { Link } from "react-router-dom"
import { students } from "../data/pages"
import { Avatar, Empty, PageHeader, Verified } from "../components/PageKit"
import { usePersistentState } from "../hooks"
import { FilterSelect, tags } from "./shared"

export function DiscoverStudents() {
  const [query,setQuery]=useState(""), [college,setCollege]=useState(""), [course,setCourse]=useState("")
  const [year,setYear]=useState(""), [location,setLocation]=useState(""), [view,setView]=useState<"grid"|"list">("grid")
  const [sort,setSort]=useState("Relevance"), [sent,setSent]=usePersistentState<number[]>("discover.sent",[]), [page,setPage]=useState(1)
  const filtered=useMemo(()=>students.filter(s=>`${s.name} ${s.college} ${s.course} ${s.department} ${s.location} ${s.skill} ${s.interest}`.toLowerCase().includes(query.toLowerCase()) && (!college||s.college===college)&&(!course||s.course===course)&&(!year||s.year===year)&&(!location||s.location===location)).sort((a,b)=>sort==="Name"?a.name.localeCompare(b.name):sort==="Academic Year"?a.year.localeCompare(b.year):0),[query,college,course,year,location,sort])
  const reset=()=>{setQuery("");setCollege("");setCourse("");setYear("");setLocation("");setPage(1)}
  return <div className="feature-page">
    <PageHeader eyebrow="STUDENT NETWORK" title="Discover students" description="Find peers by college, course, interests and career goals." />
    <section className="card filter-panel">
      <div className="filter-primary"><label className="feature-search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search students, skills or interests"/></label>
        <select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort by"><option>Relevance</option><option>Name</option><option>Academic Year</option></select>
        <div className="view-toggle"><button className={view==="grid"?"active":""} onClick={()=>setView("grid")}>Grid</button><button className={view==="list"?"active":""} onClick={()=>setView("list")}>List</button></div>
      </div>
      <div className="filter-grid">
        <FilterSelect label="College or University" value={college} set={setCollege} options={[...new Set(students.map(s=>s.college))]}/>
        <FilterSelect label="Course and Department" value={course} set={setCourse} options={[...new Set(students.map(s=>s.course))]}/>
        <FilterSelect label="Education Level" options={["Undergraduate","Postgraduate"]}/><FilterSelect label="Academic Year" value={year} set={setYear} options={[...new Set(students.map(s=>s.year))]}/>
        <FilterSelect label="Location" value={location} set={setLocation} options={[...new Set(students.map(s=>s.location))]}/><FilterSelect label="Skills" options={["React","Python","Research","Robotics"]}/>
        <FilterSelect label="Interests" options={["AI","Research","Startups","Open Source"]}/><FilterSelect label="Entrance Examination" options={["JEE","NEET","GATE","CAT"]}/>
        <FilterSelect label="Career Goal" options={["Industry","Research","Higher Studies","Entrepreneurship"]}/>
      </div>
      <div className="filter-foot"><strong>{filtered.length} students found</strong><button className="button secondary" onClick={reset}><X/>Reset</button></div>
    </section>
    {filtered.length?<div className={`student-grid ${view}`}>{filtered.slice((page-1)*6,page*6).map(s=><article className="student-card card" key={s.id}>
      <div className="student-top"><Avatar name={s.name}/><div><div className="name-with-badge"><h3>{s.name}</h3><Verified/></div><p><Building2/>{s.college}</p></div></div>
      <p className="student-study">{s.course} · {s.department}<span>{s.year}</span></p>{tags([s.skill,s.interest])}<p className="line-clamp">{s.bio}</p>
      <div className="card-actions"><Link className="button secondary" to={`/app/discover/${s.id}`}>View Profile</Link><button className="button primary" onClick={()=>setSent(v=>[...v,s.id])}>{sent.includes(s.id)?<><Check/>Request sent</>:<><UserPlus/>Connect</>}</button><button className="icon-btn" disabled={!sent.includes(s.id)} title={!sent.includes(s.id)?"Connect first to message":`Message ${s.name}`}><MessageCircle/></button></div>
    </article>)}</div>:<Empty label="No students found"/>}
    <div className="pagination"><button disabled={page===1} onClick={()=>setPage(1)}>Previous</button><button className="active">1</button><button onClick={()=>setPage(2)}>2</button><button disabled={page===2} onClick={()=>setPage(2)}>Next</button></div>
  </div>
}
