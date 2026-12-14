import { useState } from "react"
import { Bookmark, Building2, CheckCircle2, FileText, MapPin, ShieldCheck } from "lucide-react"
import { useParams } from "react-router-dom"
import { students } from "../data/pages"
import { currentUser } from "../data/sample"
import { Avatar, Toast, Verified } from "../components/PageKit"
import { EditProfileModal } from "./EditProfileModal"
import { hasRegistered, profileImage as profilePhoto, verification } from "../data/sample"
import { Detail, InfoGrid, RecordRow, tags } from "./shared"

export function StudentProfile({ mine=false }:{mine?:boolean}) {
  const {id}=useParams(), student=mine?null:students.find(s=>s.id===Number(id))||students[0]
  const data=mine?{name:currentUser.name,college:currentUser.college,course:currentUser.course,department:currentUser.department,year:currentUser.year,location:[currentUser.city,currentUser.state].filter(Boolean).join(", "),bio:currentUser.bio,skill:currentUser.skills[0]??"",interest:currentUser.interests[0]??""}:student
  const [connected,setConnected]=useState(false),[saved,setSaved]=useState(false),[edit,setEdit]=useState(false),[toast,setToast]=useState("")
  return <div className="feature-page profile-detail">
    <section className="card profile-hero"><div className="cover-strip"/><div className="profile-hero-content"><Avatar name={data.name} src={mine?profilePhoto:undefined} large/><div className="profile-identity"><div className="name-with-badge"><h1>{data.name}</h1>{!(mine&&hasRegistered)&&<Verified/>}</div><p><Building2/>{data.college}</p><span>{data.course} · {data.department} · {data.year}</span><span><MapPin/>{data.location}</span></div><div className="profile-buttons">{mine?<button className="button primary" onClick={()=>setEdit(true)}>Edit profile</button>:<><button className="button primary" onClick={()=>setConnected(true)}>{connected?"Request sent":"Connect"}</button><button className="button secondary" disabled={!connected}>Message</button><button className="icon-btn" onClick={()=>setSaved(!saved)} aria-label="Save profile"><Bookmark fill={saved?"currentColor":"none"}/></button></>}</div></div></section>
    {mine&&<section className="card completion-card"><div><strong>Profile completion</strong><span>{currentUser.completion}%</span></div><div className="progress-track"><span style={{width:`${currentUser.completion}%`}}/></div></section>}
    <div className="detail-layout"><div className="detail-main">
      <Detail title="About"><p>{data.bio}</p></Detail>
      <Detail title="Education"><InfoGrid values={[["College",data.college],["University",mine?currentUser.university:"Affiliated University"],["Course",data.course],["Specialization",data.department],["Semester",mine?currentUser.semester:"6th Semester"],["Academic year",data.year]]}/></Detail>
      <Detail title="Skills and Achievements">{tags(mine?[...currentUser.skills,...currentUser.achievements]:[data.skill,"Teamwork","Communication"])}</Detail>
      <Detail title="Certificates"><RecordRow icon={<ShieldCheck/>} title="Foundations of Applied Learning" meta="Coursera · Issued May 2025"/><RecordRow icon={<ShieldCheck/>} title="Student Leadership Programme" meta="College chapter · 2024"/></Detail>
      <Detail title="Projects and Internships">{(mine?currentUser.projects:["Peer learning platform","Research literature review"]).map(x=><RecordRow icon={<FileText/>} title={x} meta="Student project · View details" key={x}/>)}</Detail>
      <Detail title="Entrance Examination Details"><InfoGrid values={[["Examination",data.course==="MBBS"?"NEET UG":"JEE Main"],["Year","2023"],["Status","Qualified"],["Focus","Higher studies"]]}/></Detail>
      <Detail title="Career Interests">{tags(mine?currentUser.careerGoals:["Higher Studies","Research","Industry"])}</Detail>
      <Detail title="Research Interests">{tags([data.interest,"Applied Technology","Student Learning"])}</Detail>
      <Detail title="Subjects I can guide in">{tags([data.skill,"Academic planning","Project basics"])}</Detail>
    </div><aside><section className="card verification-card"><h2>Verification status</h2>{mine&&hasRegistered
      ?<>{[`College email: ${verification.collegeEmail?"pending review":"not added"}`,`College ID: ${verification.idFileName?"pending review":"not uploaded"}`,...(currentUser.accountType==="Mentor"?["Mentor approval: pending review"]:[])].map(x=><p key={x}><ShieldCheck/>{x}</p>)}<small>The Verified badge appears after the SAKYIX team reviews these.</small></>
      :["Email verified","College ID verified","Mentor approved"].map(x=><p key={x}><CheckCircle2/>{x}</p>)}</section></aside></div>
    {edit&&<EditProfileModal onClose={()=>setEdit(false)} onSaved={()=>{setEdit(false);setToast("Profile saved on this device")}}/>}
    {toast&&<Toast message={toast} onDone={()=>setToast("")}/>}
  </div>
}
