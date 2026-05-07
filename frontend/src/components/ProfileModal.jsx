import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Edit3, Upload, Save, User, Mail, BookOpen, Briefcase, Brain, CheckCircle, FileText } from "lucide-react"
import api from "../api"

export default function ProfileModal({ user, onClose, onUpdate, onNavigateToResume }) {
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [resume, setResume] = useState(null)
  const [form, setForm] = useState({
    skills: user?.skills?.join(", ") || "",
    education: user?.education || "",
    experience: user?.experience || "",
  })

  useEffect(() => {
    loadResume()
  }, [])

  const loadResume = async () => {
    try {
      const { data } = await api.get("/resume/mine")
      setResume(data.resume)
    } catch (err) {
      // No resume uploaded yet
    }
  }

  const profileFields = [
    { icon: User,      label: "Full Name",  value: user?.name  || "—" },
    { icon: Mail,      label: "Email",      value: user?.email || "—" },
  ]

  const completion = (() => {
    let score = 0
    if (user?.name)       score += 20
    if (user?.email)      score += 20
    if (user?.skills?.length) score += 20
    if (user?.education)  score += 20
    if (user?.experience) score += 20
    return score
  })()

  const handleSave = async () => {
    setSaving(true)
    try {
      const skillsArr = form.skills.split(",").map((s) => s.trim()).filter(Boolean)
      const { data } = await api.put("/profile", {
        skills: skillsArr,
        education: form.education,
        experience: form.experience,
      })
      onUpdate(data.user)
      setSaved(true)
      setEditing(false)
      setTimeout(() => setSaved(false), 2000)
    } catch {
      alert("Failed to save profile")
    } finally {
      setSaving(false)
    }
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-b border-slate-800 p-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-2xl font-black shadow-lg">
                {user?.name?.[0]?.toUpperCase() || "S"}
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{user?.name || "Student"}</h2>
                <p className="text-slate-400 text-sm">{user?.email}</p>
              </div>
            </div>

            {/* Profile completion */}
            <div className="mt-4">
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Profile Completion</span>
                <span className="text-blue-400 font-bold">{completion}%</span>
              </div>
              <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${completion}%` }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                />
              </div>
            </div>

            <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition">
              <X size={16} className="text-slate-400" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto">

            {/* Static fields */}
            {profileFields.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 bg-slate-800/50 p-3 rounded-xl">
                <Icon size={16} className="text-slate-400 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="text-sm text-white font-medium">{value}</p>
                </div>
              </div>
            ))}

            {/* ATS Score */}
            <div className="flex items-center gap-3 bg-cyan-500/10 border border-cyan-500/20 p-3 rounded-xl">
              <Brain size={16} className="text-cyan-400 shrink-0" />
              <div>
                <p className="text-xs text-slate-500">ATS Score</p>
                <p className="text-sm text-cyan-400 font-bold">{resume?.atsScore || 0}%</p>
              </div>
            </div>

            {/* Resume Status */}
            {resume && (
              <div className="flex items-center gap-3 bg-green-500/10 border border-green-500/20 p-3 rounded-xl">
                <FileText size={16} className="text-green-400 shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Resume</p>
                  <p className="text-sm text-green-400 font-bold">{resume.fileName}</p>
                </div>
              </div>
            )}

            {/* Editable fields */}
            {editing ? (
              <div className="space-y-3">
                <div>
                  <label className="text-xs text-slate-400 mb-1 block flex items-center gap-1"><Brain size={12} /> Skills (comma separated)</label>
                  <input
                    value={form.skills}
                    onChange={(e) => setForm({ ...form, skills: e.target.value })}
                    placeholder="React, JavaScript, Node.js"
                    className="w-full bg-slate-800 border border-slate-700 text-white text-sm p-3 rounded-xl outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1 block flex items-center gap-1"><BookOpen size={12} /> Education</label>
                  <input
                    value={form.education}
                    onChange={(e) => setForm({ ...form, education: e.target.value })}
                    placeholder="B.Tech Computer Science"
                    className="w-full bg-slate-800 border border-slate-700 text-white text-sm p-3 rounded-xl outline-none focus:border-blue-500 transition"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 mb-1 block flex items-center gap-1"><Briefcase size={12} /> Experience</label>
                  <input
                    value={form.experience}
                    onChange={(e) => setForm({ ...form, experience: e.target.value })}
                    placeholder="1 year internship at XYZ"
                    className="w-full bg-slate-800 border border-slate-700 text-white text-sm p-3 rounded-xl outline-none focus:border-blue-500 transition"
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                {[
                  { icon: Brain,    label: "Skills",     value: user?.skills?.join(", ") || "Not set" },
                  { icon: BookOpen, label: "Education",  value: user?.education  || "Not set" },
                  { icon: Briefcase,label: "Experience", value: user?.experience || "Not set" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3 bg-slate-800/50 p-3 rounded-xl">
                    <Icon size={16} className="text-slate-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-slate-500">{label}</p>
                      <p className="text-sm text-white">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-800 flex gap-3">
            {editing ? (
              <>
                <button onClick={() => setEditing(false)} className="flex-1 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white text-sm transition">
                  Cancel
                </button>
                <button onClick={handleSave} disabled={saving} className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition disabled:opacity-50">
                  {saved ? <><CheckCircle size={14} /> Saved!</> : saving ? "Saving..." : <><Save size={14} /> Save</>}
                </button>
              </>
            ) : (
              <>
                <button onClick={() => setEditing(true)} className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm flex items-center justify-center gap-2 transition">
                  <Edit3 size={14} /> Edit Profile
                </button>
                <button onClick={onNavigateToResume || (() => {})} className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-sm font-semibold flex items-center justify-center gap-2 transition">
                  <Upload size={14} /> {resume ? "View Resume" : "Upload Resume"}
                </button>
              </>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
