import { Bookmark, CalendarDays, ChevronRight, Heart, MessageCircle, MoreHorizontal } from "lucide-react"
import { events, people, postTitles } from "../data/pages"
import { Avatar, Field, Modal, Verified } from "../components/PageKit"
import { usePersistentState } from "../hooks"

export const tags = (values: string[]) => <div className="tags">{values.map(v => <span key={v}>{v}</span>)}</div>

export function FilterSelect({label,options,value="",set=()=>{}}:{label:string;options:string[];value?:string;set?:(v:string)=>void}) {
  return <label className="filter-select"><span>{label}</span><select value={value} onChange={e=>set(e.target.value)}><option value="">All</option>{options.map(x=><option key={x}>{x}</option>)}</select></label>
}

export const Detail=({title,children}:{title:string;children:React.ReactNode})=><section className="card detail-card"><h2>{title}</h2>{children}</section>

export const RecordRow=({icon,title,meta}:{icon:React.ReactNode;title:string;meta:string})=><div className="record">{icon}<div><strong>{title}</strong><span>{meta}</span></div><ChevronRight/></div>

export const InfoGrid=({values}:{values:(string|undefined)[][]})=><div className="info-grid">{values.map(([a,b])=><div key={a}><span>{a}</span><strong>{b}</strong></div>)}</div>

export function PostFeed({medical=false}:{medical?:boolean}) {
  const [liked,setLiked]=usePersistentState<number[]>("feed.liked",[]),[saved,setSaved]=usePersistentState<number[]>("feed.saved",[])
  return <div className="post-feed">{postTitles.map((title,i)=><article className="card post-card" key={title}><div className="post-author"><Avatar name={people[i]}/><div><strong>{people[i]}</strong><span>{medical?"AIIMS Delhi":"IIT Bombay"} · {i+1}h</span></div><MoreHorizontal/></div><h3>{title}</h3><p>Sharing a practical perspective and a few resources that helped me make steady progress. I’d love to hear how others approach this.</p>{tags(medical?["Medical Education","Research"]:["Projects","Student Life"])}<div className="post-actions"><button className={liked.includes(i)?"active":""} onClick={()=>setLiked(v=>v.includes(i)?v.filter(x=>x!==i):[...v,i])}><Heart fill={liked.includes(i)?"currentColor":"none"}/>{18+i*7}</button><button><MessageCircle/>{4+i}</button><button className={saved.includes(i)?"active":""} onClick={()=>setSaved(v=>v.includes(i)?v.filter(x=>x!==i):[...v,i])}><Bookmark fill={saved.includes(i)?"currentColor":"none"}/>Save</button></div></article>)}</div>
}

export const HubAside=({medical=false}:{medical?:boolean})=><aside className="hub-aside"><section className="card mini-panel"><h3>Hub stats</h3><InfoGrid values={[["Members","18,240"],["Posts this week","326"],["Verified mentors","184"]]}/></section><section className="card mini-panel"><h3>Top contributors</h3>{people.slice(0,4).map(p=><div className="mini-person" key={p}><Avatar name={p}/><span><strong>{p}</strong><small>{medical?"Medical mentor":"Community expert"}</small></span></div>)}</section><section className="card mini-panel"><h3>Upcoming events</h3><RecordRow icon={<CalendarDays/>} title="Community masterclass" meta="Friday · 5:00 PM"/></section></aside>

export const DiscussionModal=({onClose}:{onClose:()=>void})=><Modal title="Start a discussion" onClose={onClose}><form className="ui-form" onSubmit={e=>{e.preventDefault();onClose()}}><Field label="Title"><input required placeholder="What would you like to discuss?"/></Field><Field label="Details"><textarea required rows={5} placeholder="Share context with the community"/></Field><Field label="Tags"><input placeholder="Add tags separated by commas"/></Field><button className="button primary">Publish discussion</button></form></Modal>
