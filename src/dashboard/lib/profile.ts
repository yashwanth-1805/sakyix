// Frontend-only profile storage (this browser's localStorage). Passwords are never stored here.
// Replace these helpers with API calls when the backend exists.
export const PROFILE_KEY = "sakyix.profile"
export const MAX_IMAGE_MB = 5

export type StoredProfile = Partial<{
  name: string; firstName: string; role: string; accountType: string
  email: string; mobile: string; country: string; state: string
  college: string; university: string; educationLevel: string
  course: string; department: string; year: string; semester: string
  city: string; bio: string; photo: string
  skills: string[]; interests: string[]; careerGoals: string[]; achievements: string[]; projects: string[]; completion: number
  verification: { collegeEmail?: string; idFileName?: string; status: "none" | "pending" }
}>

export function readProfile(): StoredProfile {
  try { return JSON.parse(localStorage.getItem(PROFILE_KEY) || "{}") as StoredProfile } catch { return {} }
}

export function saveProfile(patch: StoredProfile): StoredProfile {
  const next = { ...readProfile(), ...patch }
  if (patch.name) next.firstName = patch.name.trim().split(/\s+/)[0]
  try { localStorage.setItem(PROFILE_KEY, JSON.stringify(next)) } catch { /* storage unavailable or full */ }
  return next
}

export const splitList = (value: string) => value.split(",").map((v) => v.trim()).filter(Boolean)

/** Shrinks a chosen image to a small JPEG data URL so it fits in localStorage. */
export async function compressImage(file: File, maxSide = 480, quality = 0.82): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Please choose an image file.")
  if (file.size > MAX_IMAGE_MB * 1024 * 1024) throw new Error(`Image must be smaller than ${MAX_IMAGE_MB} MB.`)
  const bitmap = await createImageBitmap(file)
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement("canvas")
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  const ctx = canvas.getContext("2d")
  if (!ctx) throw new Error("Could not process the image.")
  ctx.fillStyle = "#ffffff"
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL("image/jpeg", quality)
}
