import { useState } from "react"
import { Plus } from "lucide-react"
import { students } from "../data/pages"
import { PageHeader, Tabs } from "../components/PageKit"
import { DiscussionModal, HubAside, PostFeed } from "./shared"

export function MedicalHub() {
  const tabs=["MBBS Students","AIIMS Students","NEET Preparation","Medical Education","Medical Research","Subject Discussions"],[tab,setTab]=useState(tabs[0]),[modal,setModal]=useState(false)
  return <div className="feature-page"><PageHeader eyebrow="COMMUNITIES" title="MBBS & Medical Hub" description="A trusted space for medical students, mentors and researchers." actions={<button className="button primary" onClick={()=>setModal(true)}><Plus/>Start a discussion</button>}/><Tabs items={tabs} active={tab} onChange={setTab}/><div className="hub-layout"><PostFeed medical/><HubAside medical/></div>{modal&&<DiscussionModal onClose={()=>setModal(false)}/>}</div>
}
