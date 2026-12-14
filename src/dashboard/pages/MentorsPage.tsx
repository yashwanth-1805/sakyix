import { useState } from "react"
import { Lightbulb, Star } from "lucide-react"
import { colleges, people } from "../data/pages"
import { Avatar, Field, Modal, PageHeader, Toast, Verified } from "../components/PageKit"
import { BookingModal } from "./BookingModal"
import { FilterSelect, tags } from "./shared"

export function MentorsPage() {
  const [booking,setBooking]=useState<string|null>(null),[toast,setToast]=useState("")
  return <div className="feature-page"><PageHeader eyebrow="GUIDANCE" title="Find a mentor" description="Book focused sessions with verified mentors and experienced peers."/><section className="card inline-filters"><FilterSelect label="Field" options={["Medicine","Engineering","Research","Management"]}/><FilterSelect label="College" options={colleges.slice(0,5).map(c=>c.name)}/><FilterSelect label="Experience" options={["1–3 years","4–7 years","8+ years"]}/><FilterSelect label="Language" options={["English","Hindi","Kannada"]}/><FilterSelect label="Availability" options={["Today","This week","Weekends"]}/><FilterSelect label="Rating" options={["4.5+","4.0+"]}/></section><section className="card ai-match"><div><Lightbulb/><span><strong>AI mentor match</strong><p>Based on your profile, we recommend Ananya Iyer, Dr. Kabir Anand and Sneha Rao.</p></span></div><button className="button secondary">See matches</button></section><div className="mentor-directory">{people.map((p,i)=><article className="card directory-card" key={p}><Avatar name={p}/><div><div className="name-with-badge"><h3>{p}</h3><Verified mentor/></div><p>{i%2?"IIT Bombay · Senior Engineer":"AIIMS Delhi · Clinical Mentor"}</p></div>{tags([i%2?"Machine Learning":"Career Planning","Research"])}<div className="rating"><Star fill="currentColor"/>4.{9-i%3} · {42+i*8} sessions</div><button className="button primary" onClick={()=>setBooking(p)}>Book session</button></article>)}</div>{booking&&<BookingModal name={booking} onClose={()=>setBooking(null)} onDone={()=>{setBooking(null);setToast("Mentor session booked")}}/>}{toast&&<Toast message={toast} onDone={()=>setToast("")}/>}</div>
}
