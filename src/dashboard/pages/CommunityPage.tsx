import { useState } from "react"
import { Image, Users } from "lucide-react"
import { colleges, people } from "../data/pages"
import { currentUser } from "../data/sample"
import { Avatar, PageHeader, Toast } from "../components/PageKit"
import { profileImage as profilePhoto } from "../data/sample"
import { PostFeed } from "./shared"

export function CommunityPage() {
  const [filter,setFilter]=useState("All"),[posted,setPosted]=useState(false)
  const cards=[["Medical Hub","Clinical learning and research"],["Engineering Hub","Projects and technology"],["University Hub","Top colleges · Higher education · International education"],["Study Hub","Group study · Notes · Examination preparation"]]
  return <div className="feature-page"><PageHeader eyebrow="YOUR NETWORK" title="Student community" description="Share ideas across disciplines and find your people."/><div className="community-grid">{cards.map(c=><article className="card community-card" key={c[0]}><span className="quick-icon"><Users/></span><h3>{c[0]}</h3><p>{c[1]}</p><button className="button secondary">Explore community</button></article>)}</div><section className="card composer"><Avatar name={currentUser.name} src={profilePhoto}/><button onClick={()=>setPosted(true)}>Share something with the community</button><Image/></section>{posted&&<Toast message="Your sample post was shared" onDone={()=>setPosted(false)}/>}<div className="chip-row">{["All","Medical Hub","Engineering Hub","University Hub","Study Hub"].map(x=><button className={filter===x?"active":""} onClick={()=>setFilter(x)} key={x}>{x}</button>)}</div><PostFeed/></div>
}
