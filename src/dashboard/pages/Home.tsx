import { useToday } from "../hooks"
import { todayEyebrow } from "../lib/dates"
import {
  ArrowRight, Bot, Building2, CalendarClock, CalendarDays, Check, CheckCircle2,
  ChevronRight, Clock3, GraduationCap, HeartPulse, Lightbulb, MessageCircle,
  Network, Pencil, Plus, Send, Sparkles, Stethoscope, UserCheck, UserPlus,
  Users, UsersRound,
} from "lucide-react"
import { Link } from "react-router-dom"
import { activities, currentUser, discussions, mentors, quickLinks, getSessions, stats, profileImage as profilePhoto } from "../data/sample"

const statIcons = {
  users: Users, verified: UserCheck, mentor: GraduationCap, college: Building2,
  connection: Network, pending: UserPlus, session: CalendarClock, groups: UsersRound,
} as const

const quickIcons = {
  medical: Stethoscope, network: Network, engineering: GraduationCap,
  groups: UsersRound, events: CalendarDays, ai: Bot,
} as const

function SectionHeader({ title, action }: { title: string; action?: string }) {
  return (
    <div className="section-header">
      <h2>{title}</h2>
      {action && <button className="text-link">{action}<ArrowRight /></button>}
    </div>
  )
}

function EmptyState({ title }: { title: string }) {
  return <div className="empty-state"><Sparkles /><strong>{title}</strong><span>New items will appear here.</span></div>
}

export function DashboardSkeleton() {
  return (
    <div className="dashboard-skeleton" aria-label="Loading dashboard" aria-busy="true">
      <div className="skeleton sk-banner" />
      <div className="skeleton sk-profile" />
      <div className="sk-grid">{Array.from({ length: 8 }).map((_, i) => <div className="skeleton sk-stat" key={i} />)}</div>
    </div>
  )
}

export default function Home() {
  useToday()
  const sessions = getSessions()
  return (
    <div className="dashboard-home">
      <section className="welcome">
        <div>
          <div className="welcome-user">
            <img className="user-photo" src={profilePhoto} alt={`${currentUser.name} profile`} />
            <div><p className="eyebrow">{todayEyebrow()}</p>
            <h1>Welcome back, {currentUser.firstName}</h1>
            <p>Keep building your network. Your next opportunity could start with one conversation.</p></div>
          </div>
        </div>
        <div className="welcome-actions">
          <Link className="button secondary" to="/app/questions"><Lightbulb /> Ask a Question</Link>
          <Link className="button primary" to="/app/mentors"><UserPlus /> Find a Mentor</Link>
        </div>
      </section>

      <section className="profile-card card">
        <div className="profile-main">
          <div className="avatar-wrap">
            <img className="user-photo" src={profilePhoto} alt={`${currentUser.name} profile`} />
            <span><Check /></span>
          </div>
          <div className="profile-copy">
            <div className="name-line"><h2>{currentUser.name}</h2><span className="verified"><CheckCircle2 /> Verified</span></div>
            <p className="profile-college"><Building2 /> {currentUser.college}</p>
            <div className="profile-details">
              <span><strong>{currentUser.course}</strong> · {currentUser.department}</span>
              <i />
              <span>{currentUser.year}</span><i />
              <span>{currentUser.accountType}</span>
            </div>
          </div>
        </div>
        <div className="profile-progress">
          <div className="progress-label"><span>Profile completion</span><strong>{currentUser.completion}%</strong></div>
          <div className="progress-track"><span style={{ width: `${currentUser.completion}%` }} /></div>
          <p>Add your achievements to help mentors know you better.</p>
        </div>
        <Link className="button secondary edit-profile" to="/app/profile"><Pencil /> Edit profile</Link>
      </section>

      <section>
        <SectionHeader title="Network overview" action="View insights" />
        <div className="stats-grid">
          {stats.map((stat) => {
            const Icon = statIcons[stat.icon as keyof typeof statIcons]
            return (
              <article className="stat-card card" key={stat.label}>
                <div className="stat-icon"><Icon /></div>
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label">{stat.label}</p>
                <span className="stat-change"><ArrowRight />{stat.change}</span>
              </article>
            )
          })}
        </div>
      </section>

      <section className="activity-grid">
        <div className="card content-card">
          <SectionHeader title="Recent activities" action="View all" />
          {activities.length ? (
            <div className="timeline">
              {activities.map((activity, index) => (
                <div className="timeline-item" key={activity.title}>
                  <span className="timeline-dot">{index === 0 ? <UserPlus /> : index === 1 ? <MessageCircle /> : index === 2 ? <UsersRound /> : <CalendarClock />}</span>
                  <div><strong>{activity.title}</strong><p>{activity.detail}</p></div>
                  <ChevronRight />
                </div>
              ))}
            </div>
          ) : <EmptyState title="No recent activity" />}
        </div>
        <div className="card content-card sessions-card">
          <SectionHeader title="Upcoming sessions" action="Calendar" />
          {sessions.length ? sessions.map((session) => (
            <article className="session" key={session.title}>
              <div className="date-box"><strong>{session.day}</strong><span>{session.month}</span></div>
              <div className="session-copy">
                <strong>{session.title}</strong>
                <span><Clock3 />{session.time}</span>
                <small>with {session.mentor}</small>
              </div>
              <button className="button compact">Join</button>
            </article>
          )) : <EmptyState title="No upcoming sessions" />}
        </div>
      </section>

      <section>
        <SectionHeader title="Recommended mentors" action="Explore all mentors" />
        <div className="mentor-grid">
          {mentors.length ? mentors.map((mentor) => (
            <article className="mentor-card card" key={mentor.name}>
              <div className="mentor-head">
                <span className="ui-avatar">{mentor.avatar}</span>
                <div><div className="mentor-name"><h3>{mentor.name}</h3><CheckCircle2 /></div><p>{mentor.college}</p></div>
              </div>
              <div className="mentor-meta"><GraduationCap /><span>{mentor.course}</span><i />{mentor.year}</div>
              <div className="tags">{mentor.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
              <p className="mentor-bio">{mentor.bio}</p>
              <div className="mentor-actions">
                <button className="button secondary">View Profile</button>
                <button className="button primary"><UserPlus /> Connect</button>
                <button className="icon-btn" aria-label={`Message ${mentor.name}`}><Send /></button>
              </div>
            </article>
          )) : <EmptyState title="No recommendations yet" />}
        </div>
      </section>

      <section className="card discussions-card">
        <SectionHeader title="Latest community discussions" action="Browse communities" />
        {discussions.length ? <div className="discussion-list">
          {discussions.map((post) => (
            <article className="discussion" key={post.title}>
              <span className="ui-avatar">{post.avatar}</span>
              <div className="discussion-copy"><h3>{post.title}</h3><span className="community-tag">{post.community}</span></div>
              <div className="discussion-info"><span><MessageCircle />{post.replies} replies</span><small>{post.time}</small></div>
              <ChevronRight />
            </article>
          ))}
        </div> : <EmptyState title="No discussions yet" />}
      </section>

      <section>
        <SectionHeader title="Quick links" />
        <div className="quick-grid">
          {quickLinks.map((link) => {
            const Icon = quickIcons[link.icon as keyof typeof quickIcons]
            return (
              <Link className="quick-link card" to={`/app/${link.title.toLowerCase().replaceAll(" ", "-").replace("&", "and")}`} key={link.title}>
                <span className="quick-icon"><Icon /></span>
                <span><strong>{link.title}</strong><small>{link.subtitle}</small></span>
                <ChevronRight />
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
