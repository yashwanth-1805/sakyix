import { useEffect, useRef, useState, type ReactNode } from "react"
import {
  Bell, BookOpen, Bot, BriefcaseBusiness, Building2, CalendarDays, ChevronDown,
  CircleHelp, Compass, GraduationCap, HeartPulse, Home, LogOut, Menu, MessageCircle,
  Moon, Network, PanelLeftClose, PanelLeftOpen, Search, Settings, Sun, UserRound,
  Users, UsersRound, X, Bookmark, Stethoscope, MessagesSquare,
} from "lucide-react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import logo from "../assets/logo.png"
import { usePersistentState } from "../hooks"
import { currentUser, profileImage as profilePhoto } from "../data/sample"

type LayoutProps = { children: ReactNode; onLogout: () => void }

const groups = [
  { title: "Main", items: [
    ["Home Dashboard", "", Home], ["Discover Students", "discover", Compass], ["Top Colleges", "colleges", Building2],
  ] },
  { title: "Communities", items: [
    ["MBBS & Medical Hub", "medical-hub", Stethoscope], ["AIIMS Network", "aiims-network", Network],
    ["Engineering Hub", "engineering-hub", GraduationCap], ["Student Community", "community", UsersRound],
    ["Study Groups", "study-groups", BookOpen],
  ] },
  { title: "Learn & Grow", items: [
    ["Find a Mentor", "mentors", UserRound], ["Ask a Question", "questions", CircleHelp],
    ["Career Guidance", "career-guidance", BriefcaseBusiness], ["Events & Webinars", "events", CalendarDays],
    ["AI Learning Assistant", "ai-assistant", Bot],
  ] },
  { title: "Account", items: [
    ["Messages", "messages", MessageCircle, "5"], ["Saved Profiles", "saved", Bookmark],
    ["Notifications", "notifications", Bell, "8"], ["My Profile", "profile", UserRound],
    ["Settings", "settings", Settings], ["Help & Support", "help", CircleHelp],
  ] },
] as const

const mobileTabs = [
  ["Home", "", Home], ["Discover", "discover", Compass], ["Mentors", "mentors", GraduationCap],
  ["Messages", "messages", MessageCircle], ["Profile", "profile", UserRound],
] as const

export default function Layout({ children, onLogout }: LayoutProps) {
  const [collapsed, setCollapsed] = usePersistentState<boolean>("sidebar.collapsed", false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dark, setDark] = usePersistentState<boolean>("theme.dark", false)
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef<HTMLDivElement>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const slug = location.pathname.replace(/^\/app\/?/, "").split("/")[0]

  useEffect(() => {
    const item = groups.flatMap((g) => g.items).find((i) => i[1] === slug)
    document.title = `${item ? item[0] : "Dashboard"} · SAKYIX`
  }, [slug])

  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      if (!profileRef.current?.contains(event.target as Node)) setProfileOpen(false)
    }
    document.addEventListener("mousedown", onPointer)
    return () => document.removeEventListener("mousedown", onPointer)
  }, [])

  const goLogout = () => {
    setProfileOpen(false)
    onLogout()
  }

  return (
    <div className={`sakyix-dashboard ${dark ? "dark" : ""} ${collapsed ? "is-collapsed" : ""}`}>
      <aside className={`sidebar ${mobileOpen ? "mobile-open" : ""}`} aria-label="Main navigation">
        <div className="brand-row">
          <Link to="/app" className="brand" aria-label="SAKYIX dashboard">
            <span className="logo-box"><img src={logo} alt="SAKYIX" /></span>
            {!collapsed && <span className="brand-name">SAKYIX</span>}
          </Link>
          <button className="icon-btn mobile-close" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X /></button>
        </div>
        <nav className="nav-scroll">
          {groups.map((group) => (
            <div className="nav-group" key={group.title}>
              {!collapsed && <p className="nav-heading">{group.title}</p>}
              {group.items.map(([label, path, Icon, badge]) => {
                const active = slug === path
                return (
                  <Link
                    key={label}
                    to={`/app/${path}`}
                    className={`nav-item ${active ? "active" : ""}`}
                    title={collapsed ? label : undefined}
                    onClick={() => setMobileOpen(false)}
                  >
                    <Icon aria-hidden="true" />
                    {!collapsed && <span>{label}</span>}
                    {!collapsed && badge && <span className="nav-badge">{badge}</span>}
                  </Link>
                )
              })}
            </div>
          ))}
        </nav>
        <div className="sidebar-foot">
          <button className="nav-item logout" onClick={goLogout}>
            <LogOut aria-hidden="true" />{!collapsed && <span>Logout</span>}
          </button>
          <button className="collapse-btn" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}>
            {collapsed ? <PanelLeftOpen /> : <><PanelLeftClose /><span>Collapse sidebar</span></>}
          </button>
        </div>
      </aside>
      {mobileOpen && <button className="scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} />}

      <div className="app-frame">
        <header className="topbar">
          <button className="icon-btn menu-btn" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu /></button>
          <label className="search">
            <Search aria-hidden="true" />
            <input placeholder="Search students, colleges, mentors" aria-label="Search students, colleges, mentors" />
            <kbd>⌘ K</kbd>
          </label>
          <div className="top-actions">
            <button className="icon-btn notification-btn" aria-label="Notifications" onClick={() => navigate("/app/notifications")}><Bell /><i /></button>
            <button className="icon-btn desktop-message" aria-label="Messages" onClick={() => navigate("/app/messages")}><MessagesSquare /></button>
            <button className="icon-btn" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? "light" : "dark"} theme`}>
              {dark ? <Sun /> : <Moon />}
            </button>
            <div className="profile-menu" ref={profileRef}>
              <button className="profile-trigger" onClick={() => setProfileOpen(!profileOpen)} aria-expanded={profileOpen}>
                <img className="user-photo" src={profilePhoto} alt={`${currentUser.name} profile`} />
                <span><strong>{currentUser.name}</strong><small>{currentUser.role}</small></span>
                <ChevronDown />
              </button>
              {profileOpen && (
                <div className="profile-dropdown">
                  <Link to="/app/profile"><UserRound /> My Profile</Link>
                  <Link to="/app/settings"><Settings /> Settings</Link>
                  <button onClick={goLogout}><LogOut /> Logout</button>
                </div>
              )}
            </div>
          </div>
        </header>
        <main className="main-content">{children}</main>
      </div>

      <nav className="bottom-tabs" aria-label="Mobile navigation">
        {mobileTabs.map(([label, path, Icon]) => (
          <Link key={label} to={`/app/${path}`} className={slug === path ? "active" : ""}>
            <Icon /><span>{label}</span>
          </Link>
        ))}
        <button className="mobile-more" onClick={() => setMobileOpen(true)} aria-label="More navigation"><Menu /></button>
      </nav>
    </div>
  )
}
