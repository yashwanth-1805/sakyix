// SAMPLE DATA ONLY — replace with API data when the dashboard is integrated.
import defaultPhoto from "../assets/profile.jpg"
import { daysFromToday, monthShort } from "../lib/dates"
import { readProfile } from "../lib/profile"

export const currentUser = {
  name: "Yashwanth N R",
  firstName: "Yashwanth",
  role: "Student",
  accountType: "Student",
  college: "East Point College of Engineering and Technology",
  university: "Visvesvaraya Technological University",
  course: "B.E.",
  department: "Computer Science and Engineering",
  year: "3rd Year",
  semester: "6th Semester",
  city: "Bengaluru",
  state: "Karnataka",
  country: "India",
  bio: "Computer science student interested in building useful technology and learning through collaborative projects.",
  skills: ["React", "TypeScript", "Python", "Data Structures"],
  interests: ["Artificial Intelligence", "Web Development", "Open Source"],
  careerGoals: ["Software Engineering", "Applied AI", "Product Development"],
  achievements: ["Finalist, campus hackathon", "Top 10% in department"],
  projects: ["Campus Connect", "Smart Study Planner"],
  completion: 86,
}

// Details saved by the registration form or the Edit profile form (this browser only) override the defaults above.
const stored = readProfile()
Object.assign(currentUser, Object.fromEntries(Object.entries(stored).filter(([k, v]) => v !== undefined && k !== "photo" && k !== "verification")))
if (stored.name && !stored.firstName) currentUser.firstName = stored.name.trim().split(/\s+/)[0]
export const profileImage: string = stored.photo || defaultPhoto
export const verification = stored.verification ?? { status: "none" as const }
// True once the person has registered or edited their profile on this device.
export const hasRegistered = Boolean(stored.verification)

export const stats = [
  { label: "Total Registered Students", value: "24,860", change: "+12.4%", icon: "users" },
  { label: "Verified Students", value: "18,492", change: "+8.1%", icon: "verified" },
  { label: "Verified Mentors", value: "1,284", change: "+5.6%", icon: "mentor" },
  { label: "Colleges & Universities", value: "642", change: "+18", icon: "college" },
  { label: "My Connections", value: "326", change: "+14 this month", icon: "connection" },
  { label: "Pending Requests", value: "12", change: "3 new", icon: "pending" },
  { label: "Guidance Sessions", value: "4", change: "Next on Friday", icon: "session" },
  { label: "Active Study Groups", value: "8", change: "+2 this month", icon: "groups" },
]

export const activities = [
  { title: "You connected with Riya Sharma", detail: "AIIMS Delhi · 18 minutes ago", type: "connection" },
  { title: "Your question received 6 new answers", detail: "Medical Hub · 2 hours ago", type: "answer" },
  { title: "You joined NEET PG Study Circle", detail: "Study Groups · Yesterday", type: "group" },
  { title: "Session booked with Dr. Kabir Anand", detail: "Career Guidance · 2 days ago", type: "session" },
]

const sessionDay = (offset: number) => {
  const d = daysFromToday(offset)
  return { day: String(d.getDate()), month: monthShort(d) }
}

export const getSessions = () => [
  { ...sessionDay(3), title: "USMLE planning roadmap", time: "4:30 PM – 5:15 PM", mentor: "Dr. Kabir Anand" },
  { ...sessionDay(6), title: "Research paper review", time: "6:00 PM – 6:45 PM", mentor: "Dr. Neha Verma" },
  { ...sessionDay(10), title: "Clinical career pathways", time: "5:00 PM – 5:45 PM", mentor: "Dr. Rahul Menon" },
]

export const mentors = [
  {
    name: "Dr. Kabir Anand",
    college: "AIIMS Delhi",
    course: "MD, Internal Medicine",
    year: "Senior Resident",
    skills: ["USMLE", "Research", "Clinical"],
    bio: "Helping medical students navigate clinical careers and global examinations.",
    avatar: "KA",
  },
  {
    name: "Ananya Iyer",
    college: "IIT Bombay",
    course: "B.Tech, Computer Science",
    year: "Final Year",
    skills: ["AI/ML", "Placements", "DSA"],
    bio: "AI researcher and peer mentor sharing practical paths into technology careers.",
    avatar: "AI",
  },
  {
    name: "Rohan Malhotra",
    college: "BITS Pilani",
    course: "M.Sc. Economics",
    year: "Alumnus",
    skills: ["Startups", "Product", "Finance"],
    bio: "Product strategist mentoring students interested in startups and management.",
    avatar: "RM",
  },
  {
    name: "Sneha Rao",
    college: "RV College of Engineering",
    course: "B.E., Electronics",
    year: "4th Year",
    skills: ["Robotics", "IoT", "GATE"],
    bio: "Robotics enthusiast supporting students with projects and higher studies.",
    avatar: "SR",
  },
]

export const discussions = [
  { title: "How should I structure my first clinical research paper?", community: "Medical Hub", replies: 28, time: "12 min ago", avatar: "NS" },
  { title: "Best resources for preparing DSA alongside semester exams", community: "Engineering Hub", replies: 43, time: "35 min ago", avatar: "AK" },
  { title: "Exchange semester application: what made your SOP stand out?", community: "University Hub", replies: 16, time: "1 hr ago", avatar: "RI" },
  { title: "Accountability group for NEET PG 2026 preparation", community: "Study Hub", replies: 62, time: "2 hrs ago", avatar: "SM" },
  { title: "What I learned from my first campus hackathon", community: "Engineering Hub", replies: 31, time: "3 hrs ago", avatar: "VP" },
]

export const quickLinks = [
  { title: "Medical Hub", subtitle: "Clinical discussions", icon: "medical" },
  { title: "AIIMS Network", subtitle: "Connect across campuses", icon: "network" },
  { title: "Engineering Hub", subtitle: "Build and collaborate", icon: "engineering" },
  { title: "Study Groups", subtitle: "Learn together", icon: "groups" },
  { title: "Events & Webinars", subtitle: "Explore what’s next", icon: "events" },
  { title: "AI Learning Assistant", subtitle: "Get study support", icon: "ai" },
]
