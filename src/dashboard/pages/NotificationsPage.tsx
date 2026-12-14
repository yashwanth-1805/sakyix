import { useState } from "react"
import { Bell, CalendarDays, Check, UserPlus } from "lucide-react"
import { PageHeader, Tabs } from "../components/PageKit"
import { usePersistentState } from "../hooks"

export function NotificationsPage() {
  const [tab,setTab]=useState("All"),[read,setRead]=usePersistentState<boolean>("notifications.read",false),[handled,setHandled]=usePersistentState<number[]>("notifications.handled",[])
  const notices=[["Today","Ananya Iyer sent you a connection request","Request"],["Today","Dr. Kabir replied to your message","Message"],["Today","Your guidance session starts in 30 minutes","Session"],["Yesterday","A new event matches your interests","Event"],["Yesterday","Someone replied to your community post","Community"],["Earlier","Your profile was viewed 24 times this week","Community"]]
  return <div className="feature-page"><PageHeader eyebrow="UPDATES" title="Notifications" description="Stay on top of connections, sessions and community activity." actions={<button className="button secondary" onClick={()=>setRead(true)}><Check/>Mark all as read</button>}/><Tabs items={["All","Requests","Sessions","Community"]} active={tab} onChange={setTab}/>{["Today","Yesterday","Earlier"].map(group=><section className="notification-group" key={group}><h2>{group}</h2>{notices.map((n,i)=>n[0]===group&&<article className={`card notification-item ${read?"read":""}`} key={n[1]}><span className="quick-icon">{n[2]==="Request"?<UserPlus/>:n[2]==="Session"?<CalendarDays/>:<Bell/>}</span><div><strong>{n[1]}</strong><p>{i+1} hours ago</p></div>{n[2]==="Request"&&!handled.includes(i)&&<div><button className="button primary" onClick={()=>setHandled(v=>[...v,i])}>Accept</button><button className="button secondary" onClick={()=>setHandled(v=>[...v,i])}>Decline</button></div>}{handled.includes(i)&&<span className="muted-label">Handled</span>}<i/></article>)}</section>)}</div>
}
