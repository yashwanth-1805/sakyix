import { ShieldCheck } from "lucide-react"
import { conversations, people, students } from "../data/pages"
import { Avatar, PageHeader, Verified } from "../components/PageKit"
import { usePersistentState } from "../hooks"
import { PostFeed } from "./shared"

export function AiimsNetwork() {
  const campuses=["Delhi","Jodhpur","Bhopal","Bhubaneswar","Rishikesh","Patna","Raipur"],[joined,setJoined]=usePersistentState<string[]>("aiims.joined",[])
  return <div className="feature-page"><section className="welcome network-banner"><div><p className="eyebrow">AIIMS NETWORK</p><h1>One network. Seven campuses.</h1><p>Connect with verified AIIMS students and mentors across India.</p></div><ShieldCheck/></section><div className="campus-grid">{campuses.map((x,i)=><article className="card campus-card" key={x}><span className="college-logo">AI</span><h3>AIIMS {x}</h3><p>{820-i*45} students · {64-i*3} mentors</p><button className={`button ${joined.includes(x)?"secondary":"primary"}`} onClick={()=>setJoined(v=>[...v,x])}>{joined.includes(x)?"Joined":"Join"}</button></article>)}</div><PageHeader title="Verified AIIMS mentors" description="Learn from experienced seniors and clinicians."/><div className="mini-mentor-row">{people.slice(0,4).map(p=><div className="card mini-mentor" key={p}><Avatar name={p}/><span><strong>{p}</strong><small>AIIMS · Verified mentor</small></span><button className="button secondary">View</button></div>)}</div><PageHeader title="Network discussions" description="Latest conversations across AIIMS campuses."/><PostFeed medical/></div>
}
