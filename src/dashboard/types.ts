// Shared data shapes. Derived from the sample data today; replace with real API types later,
// so the frontend and backend developers work from the same definitions.
import type { colleges, students } from "./data/pages"
import type { currentUser, discussions, getSessions, mentors } from "./data/sample"

export type AccountType = "Student" | "College Student" | "Mentor" | "Admin"
export type UserProfile = typeof currentUser
export type Student = (typeof students)[number]
export type College = (typeof colleges)[number]
export type Mentor = (typeof mentors)[number]
export type Discussion = (typeof discussions)[number]
export type GuidanceSession = ReturnType<typeof getSessions>[number]
