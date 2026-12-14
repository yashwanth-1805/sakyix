import { calendarCells, daysFromToday, longDate, monthShort, monthYear } from "../lib/dates"
import { useState } from "react"
import { CalendarDays, Clock3 } from "lucide-react"
import { events, people } from "../data/pages"
import { PageHeader, Tabs } from "../components/PageKit"
import { usePersistentState, useToday } from "../hooks"

export function EventsPage() {
  useToday()
  const today = new Date()
  const eventDate = (i: number) => daysFromToday(5 + i * 3)
  const eventDays = events.map((_, i) => eventDate(i)).filter((d) => d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear()).map((d) => d.getDate())
  const [tab,setTab]=useState("Upcoming"),[registered,setRegistered]=usePersistentState<number[]>("events.registered",[]),[category,setCategory]=useState("All")
  return <div className="feature-page"><PageHeader eyebrow="LEARN LIVE" title="Events & webinars" description="Join expert sessions, workshops and community events."/><div className="events-toolbar"><Tabs items={["Upcoming","Registered","Past"]} active={tab} onChange={setTab}/><select value={category} onChange={e=>setCategory(e.target.value)}><option>All</option><option>Career</option><option>Academic</option><option>Research</option></select></div><div className="events-layout"><div className="event-grid">{events.map((e,i)=><article className="card event-card" key={e}><div className="event-banner"><CalendarDays/><span>{eventDate(i).getDate()} {monthShort(eventDate(i))}</span></div><h3>{e}</h3><p>with {people[i%people.length]}</p><div className="event-meta"><span><CalendarDays/>{longDate(eventDate(i))}</span><span><Clock3/>5:00 PM · Online</span></div><small>{24-i*2} seats left</small><button className={`button ${registered.includes(i)?"secondary":"primary"}`} onClick={()=>setRegistered(v=>[...v,i])}>{registered.includes(i)?"Registered":"Register"}</button></article>)}</div><aside className="card mini-calendar"><h3>{monthYear(new Date())}</h3><div className="calendar-grid">{calendarCells(new Date()).map((x,i)=><span className={eventDays.includes(Number(x))?"event-day":""} key={i}>{x}</span>)}</div><p><i/>Event days</p></aside></div></div>
}
