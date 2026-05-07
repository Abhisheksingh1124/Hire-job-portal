import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Brain, Star, FileText, Calendar, Save, ExternalLink } from "lucide-react"
import api from "../../api"

const STATUS_OPTIONS = ["Shortlisted", "Interview Scheduled", "Selected", "Rejected"]

const STATUS_STYLE = {
  Shortlisted:           "bg-blue-500/20 border-blue-500/30 text-blue-300",
  "Interview Scheduled": "bg-yellow-500/20 border-yellow-500/30 text-yellow-300",
  Selected:              "bg-green-500/20 border-green-500/30 text-green-300",
  Rejected:              "bg-red-500/20 border-red-500/30 text-red-300",
}

export default function CandidateDetailsModal({ entry, onClose, onUpdate }) {
  const [status, setStatus] = useState(entry.status)
  const [notes,  setNotes]  = useState(entry.notes || "")
  const [saving, setSaving] = useState(false)
  const [saved,  setSaved]  = useState(false)

  const handleSave = async () => {
    setSaving(true)
    try {
      const { data } = await api.put(`/shortlist/update/${entry._id}`, { status, notes })
      onUpdate(data.entry)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    } catch (err) {
      alert(err.response?.data?.message || "Save failed")
    } finally {
      setSaving(false)
    }
  }

  const s = entry.studentId

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1,    y: 0  }}
          exit={{    opacity: 0, scale: 0.93, y: 20 }}
          transition={{ type: "spring", stiffness: 280, damping: 24 }}
          className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="sticky top-0 bg-slate-900 border-b border-slate-800 px-6 py-4 flex items-center justify-between z-10">
            <h2 className="text-lg font-bold text-white">Candidate Details</h2>
            <button onClick={onClose} className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition">
              <X size={15} className="text-slate-400" />
            </button>
          </div>

          <div className="p-6 space-y-6">
            {/* Profile */}
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-2xl font-black shrink-0">
                {s?.name?.[0]?.toUpperCase() || "S"}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">{s?.name}</h3>
                <p className="text-slate-400 text-sm">{s?.email}</p>
                {s?.education  && <p className="text-slate-500 text-xs mt-0.5">🎓 {s.education}</p>}
                {s?.experience && <p className="text-slate-500 text-xs">💼 {s.experience}</p>}
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: "Match",      value: `${entry.match || 0}%`,          color: "text-green-400",  bg: "bg-green-500/10 border-green-500/20"   },
                { label: "ATS Score",  value: `${entry.atsScore || 0}%`,       color: "text-cyan-400",   bg: "bg-cyan-500/10 border-cyan-500/20"     },
                { label: "Quiz Score", value: `${entry.interviewScore || 0}%`, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20"  },
              ].map((item) => (
                <div key={item.label} className={`border ${item.bg} p-3 rounded-xl text-center`}>
                  <p className={`text-xl font-bold ${item.color}`}>{item.value}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{item.label}</p>
                </div>
              ))}
            </div>

            {/* Applied for */}
            <div className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl">
              <p className="text-xs text-slate-500 mb-1 flex items-center gap-1"><FileText size={12} /> Applied For</p>
              <p className="text-white font-semibold">{entry.jobId?.title}</p>
              <p className="text-slate-400 text-sm">{entry.jobId?.company}</p>
              <p className="text-slate-500 text-xs mt-1 flex items-center gap-1">
                <Calendar size={11} /> {new Date(entry.createdAt).toLocaleDateString()}
              </p>
            </div>

            {/* Skills */}
            {entry.skills?.length > 0 && (
              <div>
                <p className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-1">
                  <Brain size={14} className="text-blue-400" /> Skills
                </p>
                <div className="flex flex-wrap gap-2">
                  {entry.skills.map((sk, i) => (
                    <span key={i} className="bg-blue-500/10 border border-blue-500/20 text-blue-300 px-3 py-1 rounded-lg text-xs">
                      {sk.skillName} <span className="text-slate-500">· {sk.level}%</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Job required skills with match indicator */}
            {entry.jobId?.skills?.length > 0 && (
              <div>
                <p className="text-sm font-semibold text-slate-300 mb-2">Required Skills</p>
                <div className="flex flex-wrap gap-2">
                  {entry.jobId.skills.map((sk, i) => {
                    const has = entry.skills?.some((s) => s.skillName.toLowerCase() === sk.toLowerCase())
                    return (
                      <span key={i} className={`px-3 py-1 rounded-lg text-xs border ${
                        has
                          ? "bg-green-500/10 border-green-500/20 text-green-300"
                          : "bg-red-500/10 border-red-500/20 text-red-300"
                      }`}>
                        {has ? "✓" : "✗"} {sk}
                      </span>
                    )
                  })}
                </div>
              </div>
            )}

            {/* Resume link */}
            {entry.resumePath && (
              <button
                onClick={() => window.open(`http://localhost:5000${entry.resumePath}`, "_blank")}
                className="flex items-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition"
              >
                <ExternalLink size={14} /> View Resume PDF
              </button>
            )}

            {/* Status update */}
            <div>
              <p className="text-sm font-semibold text-slate-300 mb-2">Update Status</p>
              <div className="flex flex-wrap gap-2">
                {STATUS_OPTIONS.map((opt) => (
                  <button key={opt} onClick={() => setStatus(opt)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                      status === opt ? STATUS_STYLE[opt] : "border-slate-700 text-slate-500 hover:border-slate-500"
                    }`}>
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <p className="text-sm font-semibold text-slate-300 mb-2 flex items-center gap-1">
                <Star size={13} className="text-yellow-400" /> Recruiter Notes
              </p>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add notes about this candidate..."
                rows={3}
                className="w-full bg-slate-800 border border-slate-700 text-white text-sm p-3 rounded-xl outline-none focus:border-blue-500 transition resize-none placeholder:text-slate-600"
              />
            </div>

            <button onClick={handleSave} disabled={saving}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-50 transition">
              {saving
                ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <Save size={15} />}
              {saved ? "Saved!" : saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
