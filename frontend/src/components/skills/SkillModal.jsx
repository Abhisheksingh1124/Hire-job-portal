import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X, Save, Trash2, AlertTriangle } from "lucide-react"

const CATEGORIES  = ["Frontend", "Backend", "Database", "Programming", "AI/ML", "Aptitude"]
const EXPERIENCES = ["Beginner", "Intermediate", "Advanced"]

/* ── Edit Modal ─────────────────────────────────────────────── */
export function SkillModal({ skill, onSave, onClose, loading }) {
  const [form, setForm] = useState({
    skillName:  skill.skillName,
    level:      skill.level,
    category:   skill.category,
    experience: skill.experience,
  })

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(skill._id, form)
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1,    y: 0  }}
          exit={{    opacity: 0, scale: 0.92, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-md shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between p-6 border-b border-slate-800">
            <h2 className="text-lg font-bold text-white">Edit Skill</h2>
            <button onClick={onClose} className="w-8 h-8 rounded-xl bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition">
              <X size={15} className="text-slate-400" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Name */}
            <div>
              <label className="text-xs text-slate-400 mb-1.5 block">Skill Name</label>
              <input
                value={form.skillName}
                onChange={(e) => set("skillName", e.target.value)}
                required
                className="w-full bg-slate-800 border border-slate-700 text-white text-sm p-3 rounded-xl outline-none focus:border-blue-500 transition"
              />
            </div>

            {/* Category */}
            <div>
              <label className="text-xs text-slate-400 mb-1.5 block">Category</label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button key={cat} type="button" onClick={() => set("category", cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                      form.category === cat
                        ? "bg-blue-500/20 border-blue-500/50 text-blue-300"
                        : "border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300"
                    }`}
                  >{cat}</button>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <label className="text-xs text-slate-400 mb-1.5 block">Experience Level</label>
              <div className="flex gap-2">
                {EXPERIENCES.map((exp) => (
                  <button key={exp} type="button" onClick={() => set("experience", exp)}
                    className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition ${
                      form.experience === exp
                        ? exp === "Beginner"     ? "bg-green-500/20 border-green-500/40 text-green-300"
                        : exp === "Intermediate" ? "bg-yellow-500/20 border-yellow-500/40 text-yellow-300"
                        :                          "bg-red-500/20 border-red-500/40 text-red-300"
                        : "border-slate-700 text-slate-500 hover:border-slate-500"
                    }`}
                  >
                    {exp === "Beginner" ? "🌱" : exp === "Intermediate" ? "⚡" : "🔥"} {exp}
                  </button>
                ))}
              </div>
            </div>

            {/* Slider */}
            <div>
              <label className="text-xs text-slate-400 mb-1.5 flex justify-between">
                <span>Proficiency</span>
                <span className="text-blue-400 font-bold">{form.level}%</span>
              </label>
              <input type="range" min="1" max="100" value={form.level}
                onChange={(e) => set("level", Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer" />
            </div>

            <div className="flex gap-3 pt-1">
              <button type="button" onClick={onClose}
                className="flex-1 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white text-sm transition">
                Cancel
              </button>
              <button type="submit" disabled={loading}
                className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold disabled:opacity-50 transition flex items-center justify-center gap-2">
                {loading
                  ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  : <Save size={14} />}
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

/* ── Delete Confirm ─────────────────────────────────────────── */
export function DeleteConfirm({ skill, onConfirm, onClose, loading }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1   }}
          exit={{    opacity: 0, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="bg-slate-900 border border-red-500/30 rounded-3xl w-full max-w-sm shadow-2xl p-6 text-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
            <AlertTriangle size={26} className="text-red-400" />
          </div>
          <h3 className="text-lg font-bold text-white">Delete Skill?</h3>
          <p className="text-slate-400 text-sm mt-2">
            Are you sure you want to delete <span className="text-white font-semibold">"{skill.skillName}"</span>? This cannot be undone.
          </p>
          <div className="flex gap-3 mt-6">
            <button onClick={onClose}
              className="flex-1 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white text-sm transition">
              Cancel
            </button>
            <button onClick={() => onConfirm(skill._id)} disabled={loading}
              className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-sm font-semibold disabled:opacity-50 transition flex items-center justify-center gap-2">
              {loading
                ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <Trash2 size={14} />}
              {loading ? "Deleting..." : "Delete"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
