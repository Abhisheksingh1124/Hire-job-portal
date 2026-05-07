import { useState } from "react"
import { motion } from "framer-motion"
import { Plus, X } from "lucide-react"

const CATEGORIES  = ["Frontend", "Backend", "Database", "Programming", "AI/ML", "Aptitude"]
const EXPERIENCES = ["Beginner", "Intermediate", "Advanced"]

const LEVEL_PRESETS = { Beginner: 25, Intermediate: 60, Advanced: 85 }

const empty = { skillName: "", level: 50, category: "Frontend", experience: "Intermediate" }

export default function SkillForm({ onAdd, loading }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(empty)

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))

  const handleExpChange = (exp) => {
    setForm((f) => ({ ...f, experience: exp, level: LEVEL_PRESETS[exp] }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.skillName.trim()) return
    await onAdd({ ...form, skillName: form.skillName.trim() })
    setForm(empty)
    setOpen(false)
  }

  return (
    <div>
      {!open ? (
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-sm font-semibold shadow-lg shadow-blue-500/20 transition"
        >
          <Plus size={16} /> Add Skill
        </motion.button>
      ) : (
        <motion.form
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleSubmit}
          className="bg-slate-900 border border-slate-700 rounded-2xl p-6 mb-6"
        >
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-white">Add New Skill</h3>
            <button type="button" onClick={() => setOpen(false)} className="text-slate-500 hover:text-white transition">
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Skill name */}
            <div className="md:col-span-2">
              <label className="text-xs text-slate-400 mb-1.5 block">Skill Name</label>
              <input
                value={form.skillName}
                onChange={(e) => set("skillName", e.target.value)}
                placeholder="e.g. React, Python, MongoDB..."
                required
                className="w-full bg-slate-800 border border-slate-700 text-white text-sm p-3 rounded-xl outline-none focus:border-blue-500 transition placeholder:text-slate-600"
              />
            </div>

            {/* Category */}
            <div>
              <label className="text-xs text-slate-400 mb-1.5 block">Category</label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat} type="button"
                    onClick={() => set("category", cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                      form.category === cat
                        ? "bg-blue-500/20 border-blue-500/50 text-blue-300"
                        : "border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <label className="text-xs text-slate-400 mb-1.5 block">Experience Level</label>
              <div className="flex gap-2">
                {EXPERIENCES.map((exp) => (
                  <button
                    key={exp} type="button"
                    onClick={() => handleExpChange(exp)}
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

            {/* Level slider */}
            <div className="md:col-span-2">
              <label className="text-xs text-slate-400 mb-1.5 flex justify-between">
                <span>Proficiency Level</span>
                <span className="text-blue-400 font-bold">{form.level}%</span>
              </label>
              <input
                type="range" min="1" max="100" value={form.level}
                onChange={(e) => set("level", Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
              <div className="flex justify-between text-xs text-slate-600 mt-1">
                <span>Beginner</span><span>Intermediate</span><span>Advanced</span>
              </div>
            </div>
          </div>

          <div className="flex gap-3 mt-5">
            <button type="button" onClick={() => setOpen(false)}
              className="flex-1 py-2.5 rounded-xl border border-slate-700 text-slate-400 hover:text-white text-sm transition">
              Cancel
            </button>
            <button type="submit" disabled={loading}
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white text-sm font-semibold disabled:opacity-50 transition flex items-center justify-center gap-2">
              {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Plus size={15} />}
              {loading ? "Adding..." : "Add Skill"}
            </button>
          </div>
        </motion.form>
      )}
    </div>
  )
}
