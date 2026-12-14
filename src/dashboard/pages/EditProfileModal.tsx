import { useState, type FormEvent } from "react"
import { Camera } from "lucide-react"
import { Avatar, Field, Modal } from "../components/PageKit"
import { currentUser, profileImage } from "../data/sample"
import { compressImage, saveProfile, splitList } from "../lib/profile"

export function EditProfileModal({ onClose, onSaved }: { onClose: () => void; onSaved: () => void }) {
  const [photo, setPhoto] = useState(profileImage)
  const [error, setError] = useState("")
  const [form, setForm] = useState({
    name: currentUser.name, college: currentUser.college, course: currentUser.course,
    department: currentUser.department, year: currentUser.year, bio: currentUser.bio,
    skills: currentUser.skills.join(", "), interests: currentUser.interests.join(", "),
    careerGoals: currentUser.careerGoals.join(", "),
  })
  const set = (key: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [key]: e.target.value }))

  async function pick(file?: File) {
    if (!file) return
    try { setPhoto(await compressImage(file)); setError("") } catch (err) { setError(err instanceof Error ? err.message : "Could not use that image.") }
  }

  function submit(e: FormEvent) {
    e.preventDefault()
    if (!form.name.trim()) { setError("Name is required."); return }
    saveProfile({
      name: form.name.trim(), college: form.college, course: form.course, department: form.department,
      year: form.year, bio: form.bio, photo, skills: splitList(form.skills),
      interests: splitList(form.interests), careerGoals: splitList(form.careerGoals),
    })
    onSaved()
    window.location.reload() // the profile is read once when the dashboard loads
  }

  const text = (label: string, key: keyof typeof form) => (
    <Field label={label} key={key}><input value={form[key]} onChange={set(key)} placeholder={`Enter ${label.toLowerCase()}`} /></Field>
  )

  return (
    <Modal title="Edit profile" onClose={onClose}>
      <form className="ui-form" onSubmit={submit}>
        <div className="photo-upload">
          <Avatar name={form.name || currentUser.name} src={photo} />
          <label className="button secondary"><Camera />Upload photo
            <input type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files?.[0])} />
          </label>
        </div>
        {text("Name", "name")}{text("College", "college")}{text("Course", "course")}{text("Department", "department")}
        {text("Academic year", "year")}{text("Bio", "bio")}{text("Skills (comma separated)", "skills")}
        {text("Interests (comma separated)", "interests")}{text("Career goals (comma separated)", "careerGoals")}
        {error && <p role="alert" style={{ color: "#c4232b", margin: 0 }}>{error}</p>}
        <button className="button primary">Save changes</button>
      </form>
    </Modal>
  )
}
