import { useState } from "react"
import { ChevronDown, Flag, Paperclip, Search, Send } from "lucide-react"
import { faqs } from "../data/pages"
import { Field, PageHeader, Toast } from "../components/PageKit"

export function HelpPage() {
  const [query,setQuery]=useState(""),[open,setOpen]=useState<number|null>(0),[sent,setSent]=useState(false)
  return <div className="feature-page"><PageHeader eyebrow="SUPPORT" title="Help & support" description="Find answers or get in touch with the SAKYIX support team."/><label className="feature-search help-search"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search frequently asked questions"/></label><div className="help-layout"><section className="faq-list"><h2>Frequently asked questions</h2>{faqs.filter(x=>x.join(" ").toLowerCase().includes(query.toLowerCase())).map((f,i)=><article className="card faq" key={f[0]}><button onClick={()=>setOpen(open===i?null:i)} aria-expanded={open===i}><strong>{f[0]}</strong><ChevronDown/></button>{open===i&&<p>{f[1]}</p>}</article>)}</section><section className="card form-card"><h2>Contact support</h2><form className="ui-form" onSubmit={e=>{e.preventDefault();setSent(true)}}><Field label="Subject"><input required/></Field><Field label="Message"><textarea required rows={6}/></Field><label className="file-button"><Paperclip/>Add attachment<input type="file" hidden/></label><button className="button primary">Send message</button><button type="button" className="button secondary"><Flag/>Report a problem</button></form><div className="policy-links"><button>Terms of Service</button><button>Privacy Policy</button></div></section></div>{sent&&<Toast message="Support request sent" onDone={()=>setSent(false)}/>}</div>
}
