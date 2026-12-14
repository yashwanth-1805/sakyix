import { Suspense, lazy, useState } from "react"
import { BrowserRouter, Route, Routes, useInRouterContext, useLocation, useNavigate } from "react-router-dom"
import ErrorBoundary from "./components/ErrorBoundary"
import Layout from "./components/Layout"
import Home, { DashboardSkeleton } from "./pages/Home"
import NotFound from "./pages/NotFound"
import "./styles.css"

// Each page loads only when it is opened, which keeps the first load fast.
const DiscoverStudents = lazy(() => import("./pages/DiscoverStudents").then((m) => ({ default: m.DiscoverStudents })))
const StudentProfile = lazy(() => import("./pages/StudentProfile").then((m) => ({ default: m.StudentProfile })))
const CollegesPage = lazy(() => import("./pages/CollegesPage").then((m) => ({ default: m.CollegesPage })))
const MedicalHub = lazy(() => import("./pages/MedicalHub").then((m) => ({ default: m.MedicalHub })))
const AiimsNetwork = lazy(() => import("./pages/AiimsNetwork").then((m) => ({ default: m.AiimsNetwork })))
const EngineeringHub = lazy(() => import("./pages/EngineeringHub").then((m) => ({ default: m.EngineeringHub })))
const CommunityPage = lazy(() => import("./pages/CommunityPage").then((m) => ({ default: m.CommunityPage })))
const StudyGroups = lazy(() => import("./pages/StudyGroups").then((m) => ({ default: m.StudyGroups })))
const MentorsPage = lazy(() => import("./pages/MentorsPage").then((m) => ({ default: m.MentorsPage })))
const QuestionsPage = lazy(() => import("./pages/QuestionsPage").then((m) => ({ default: m.QuestionsPage })))
const CareerPage = lazy(() => import("./pages/CareerPage").then((m) => ({ default: m.CareerPage })))
const EventsPage = lazy(() => import("./pages/EventsPage").then((m) => ({ default: m.EventsPage })))
const AiAssistant = lazy(() => import("./pages/AiAssistant").then((m) => ({ default: m.AiAssistant })))
const MessagesPage = lazy(() => import("./pages/MessagesPage").then((m) => ({ default: m.MessagesPage })))
const SavedProfiles = lazy(() => import("./pages/SavedProfiles").then((m) => ({ default: m.SavedProfiles })))
const NotificationsPage = lazy(() => import("./pages/NotificationsPage").then((m) => ({ default: m.NotificationsPage })))
const SettingsPage = lazy(() => import("./pages/SettingsPage").then((m) => ({ default: m.SettingsPage })))
const HelpPage = lazy(() => import("./pages/HelpPage").then((m) => ({ default: m.HelpPage })))

export type DashboardAppProps = {
  onLogout?: () => void
  loading?: boolean
}

function DashboardRoutes({ onLogout, loading = false }: DashboardAppProps) {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const logout = onLogout ?? (() => navigate("/"))

  return (
    <Layout onLogout={logout}>
      <ErrorBoundary resetKey={pathname}>
        <Suspense fallback={<DashboardSkeleton />}>
          <Routes>
            <Route path="/app" element={loading ? <DashboardSkeleton /> : <Home />} />
            <Route path="/app/discover" element={<DiscoverStudents />} />
            <Route path="/app/colleges" element={<CollegesPage />} />
            <Route path="/app/medical-hub" element={<MedicalHub />} />
            <Route path="/app/aiims-network" element={<AiimsNetwork />} />
            <Route path="/app/engineering-hub" element={<EngineeringHub />} />
            <Route path="/app/community" element={<CommunityPage />} />
            <Route path="/app/study-groups" element={<StudyGroups />} />
            <Route path="/app/mentors" element={<MentorsPage />} />
            <Route path="/app/questions" element={<QuestionsPage />} />
            <Route path="/app/career-guidance" element={<CareerPage />} />
            <Route path="/app/events" element={<EventsPage />} />
            <Route path="/app/ai-assistant" element={<AiAssistant />} />
            <Route path="/app/messages" element={<MessagesPage />} />
            <Route path="/app/saved" element={<SavedProfiles />} />
            <Route path="/app/notifications" element={<NotificationsPage />} />
            <Route path="/app/settings" element={<SettingsPage />} />
            <Route path="/app/help" element={<HelpPage />} />
            <Route path="/app/discover/:id" element={<StudentProfile />} />
            <Route path="/app/profile" element={<StudentProfile mine />} />
            <Route path="/app/events-and-webinars" element={<EventsPage />} />
            <Route path="/app/ai-learning-assistant" element={<AiAssistant />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </Layout>
  )
}

export default function DashboardApp(props: DashboardAppProps) {
  const inRouter = useInRouterContext()
  const [routerProps] = useState(props)
  if (inRouter) return <DashboardRoutes {...routerProps} />
  return <BrowserRouter basename={import.meta.env.BASE_URL}><DashboardRoutes {...routerProps} /></BrowserRouter>
}
