import { useState } from "react"
import { Lightbulb, Send } from "lucide-react"
import { colleges } from "../data/pages"

export function AiAssistant() {
  const [tool,setTool]=useState(aiTools[0]),[messages,setMessages]=useState<string[]>([]),[text,setText]=useState("")
  const prompts={ "Academic Assistant":["Explain a difficult concept","Create a revision plan","Quiz me on a topic"],"College Finder":["Find colleges for my goals","Compare engineering colleges","Explore courses"] }[tool]||["Help me get started",`What can ${tool} do?`,"Suggest next steps"]
  const send=(value:string)=>{if(value.trim())setMessages(v=>[...v,value])}
  return <div className="feature-page"><div className="ai-shell card"><aside className="ai-tools"><h2>Learning tools</h2>{aiTools.map(x=><button className={tool===x?"active":""} onClick={()=>{setTool(x);setMessages([])}} key={x}><Lightbulb/>{x}</button>)}</aside><section className="ai-chat"><header><span className="quick-icon"><Lightbulb/></span><div><h2>{tool}</h2><p>Scripted demo · No real AI is connected</p></div></header><div className="ai-messages"><div className="ai-welcome"><h3>How can I help with {tool.toLowerCase()}?</h3><p>Choose a sample prompt or write your own.</p><div>{prompts.map(x=><button onClick={()=>send(x)} key={x}>{x}</button>)}</div></div>{messages.map((m,i)=><div key={i}><p className="bubble me">{m}</p><div className="sample-response"><strong>Sample response</strong><p>Here is a structured starting point for “{m}”. Break the goal into weekly milestones, collect trusted resources, and review progress every Friday. This is placeholder guidance for the prototype.</p></div></div>)}</div><form className="message-input" onSubmit={e=>{e.preventDefault();send(text);setText("")}}><input value={text} onChange={e=>setText(e.target.value)} placeholder={`Ask ${tool}…`}/><button className="send"><Send/></button></form></section></div></div>
}

const aiTools=["Academic Assistant","College Finder","Career Guidance","Study Planner","Notes Summarizer","Doubt Solver","Mentor Matching","Language Translator","Course Recommendations","Research Assistant"]
