import { useState } from "react"
import { PageHeader, Tabs } from "../components/PageKit"
import { usePersistentState } from "../hooks"
import { PostFeed, tags } from "./shared"

export function EngineeringHub() {
  const tabs=["Computer Science","Information Science","Electronics","Electrical","Mechanical","Artificial Intelligence","Data Science","Project Development"],[tab,setTab]=useState(tabs[0]),[requested,setRequested]=usePersistentState<number[]>("engineering.requested",[])
  return <div className="feature-page"><PageHeader eyebrow="ENGINEERING COMMUNITY" title="Engineering Hub" description="Build projects, exchange knowledge and grow your technical network."/><Tabs items={tabs} active={tab} onChange={setTab}/><div className="hub-layout"><PostFeed/><aside className="hub-aside"><h2>Project collaboration</h2>{["Smart campus navigator","Open-source study planner","IoT energy monitor"].map((p,i)=><section className="card project-card" key={p}><h3>{p}</h3>{tags(["React",i===2?"IoT":"TypeScript"])}<p>{2+i} members needed</p><button className="button secondary" onClick={()=>setRequested(v=>[...v,i])}>{requested.includes(i)?"Request sent":"Request to join"}</button></section>)}</aside></div></div>
}
