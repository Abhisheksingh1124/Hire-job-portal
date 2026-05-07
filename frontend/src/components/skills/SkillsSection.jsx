import { useState, useEffect, useCallback } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Search, Filter, LayoutGrid, List, Zap } from "lucide-react"
import SkillCard from "./SkillCard"
import SkillForm from "./SkillForm"
import { SkillModal, DeleteConfirm } from "./SkillModal"
import { Toast } from "./Toast"
import * as skillService from "./skillService"

const CATEGORIES = ["All", "Frontend", "Backend", "Database", "Programming", "AI/ML", "Aptitude"]

let toastId = 0

export default function SkillsSection() {
  const [skills,       setSkills]       = useState([])
  const [loading,      setLoading]      = useState(true)
  const [addLoading,   setAddLoading]   = useState(false)
  const [editLoading,  setEditLoading]  = useState(false)
  const [delLoading,   setDelLoading]   = useState(false)
  const [search,       setSearch]       = useState("")
  const [filterCat,    setFilterCat]    = useState("All")
  const [editSkill,    setEditSkill]    = useState(null)
  const [deleteSkill,  setDeleteSkill]  = useState(null)
  const [grid,         setGrid]         = useState(true)
  const [toasts,       setToasts]       = useState([])

  const toast = (message, type = "success") => {
    const id = ++toastId
    setToasts((t) => [...t, { id, message, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500)
  }
  const removeToast = (id) => setToasts((t) => t.filter((x) => x.id !== id))

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const { data } = await skillService.fetchSkills()
      setSkills(data.skills)
    } catch {
      toast("Failed to load skills", "error")
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { load() }, [load])

  const handleAdd = async (form) => {
    setAddLoading(true)
    try {
      const { data } = await skillService.addSkill(form)
      setSkills((s) => [data.skill, ...s])
      toast(`✅ "${data.skill.skillName}" added!`)
    } catch (err) {
      toast(err.response?.data?.message || "Failed to add skill", "error")
    } finally {
      setAddLoading(false)
    }
  }

  const handleUpdate = async (id, form) => {
    setEditLoading(true)
    try {
      const { data } = await skillService.updateSkill(id, form)
      setSkills((s) => s.map((x) => x._id === id ? data.skill : x))
      setEditSkill(null)
      toast(`✏️ "${data.skill.skillName}" updated!`)
    } catch (err) {
      toast(err.response?.data?.message || "Failed to update skill", "error")
    } finally {
      setEditLoading(false)
    }
  }

  const handleDelete = async (id) => {
    setDelLoading(true)
    try {
      const name = deleteSkill?.skillName
      await skillService.deleteSkill(id)
      setSkills((s) => s.filter((x) => x._id !== id))
      setDeleteSkill(null)
      toast(`🗑️ "${name}" deleted`, "info")
    } catch (err) {
      toast(err.response?.data?.message || "Failed to delete skill", "error")
    } finally {
      setDelLoading(false)
    }
  }

  // Filter + search
  const visible = skills.filter((s) => {
    const matchCat    = filterCat === "All" || s.category === filterCat
    const matchSearch = s.skillName.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchSearch
  })

  // Category counts
  const catCount = (cat) => cat === "All"
    ? skills.length
    : skills.filter((s) => s.category === cat).length

  // Stats
  const avgLevel = skills.length
    ? Math.round(skills.reduce((a, s) => a + s.level, 0) / skills.length)
    : 0
  const topSkill = skills.length
    ? skills.reduce((a, b) => a.level > b.level ? a : b).skillName
    : "—"

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-3xl font-bold text-white">My Skills</h2>
          <p className="text-slate-400 mt-1">Manage your skills — changes sync with Job Matches & Progress</p>
        </div>
        <SkillForm onAdd={handleAdd} loading={addLoading} />
      </div>

      {/* Quick stats */}
      {skills.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Total Skills",  value: skills.length,  color: "text-blue-400",   bg: "bg-blue-500/10 border-blue-500/20"   },
            { label: "Avg Level",     value: `${avgLevel}%`, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20"},
            { label: "Top Skill",     value: topSkill,       color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20"},
          ].map((s) => (
            <div key={s.label} className={`relative overflow-hidden rounded-[20px] border border-white/10 bg-slate-950/80 p-4 shadow-[0_16px_60px_rgba(59,130,246,0.12)] ${s.bg}`}>
              <div className="absolute inset-x-3 top-3 h-0.5 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-sm" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.06),transparent_40%)] opacity-15 pointer-events-none" />
              <div className="relative">
                <p className={`text-xl font-bold ${s.color} truncate`}>{s.value}</p>
                <p className="text-slate-500 text-xs mt-1">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Search + filter bar */}
      <div className="flex flex-col md:flex-row gap-3">
        <div className="flex-1 min-w-0 flex items-center gap-2 bg-slate-950/80 border border-slate-800 px-4 py-2.5 rounded-2xl shadow-[0_12px_40px_rgba(59,130,246,0.08)]">
          <Search size={16} className="text-slate-500 shrink-0" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search skills..."
            className="bg-transparent outline-none text-white text-sm flex-1 min-w-0 placeholder:text-slate-600"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <Filter size={15} className="text-slate-500 shrink-0" />
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition ${
                filterCat === cat
                  ? "bg-gradient-to-r from-blue-500 via-purple-600 to-cyan-500 text-white shadow-lg shadow-blue-500/15"
                  : "bg-slate-900/85 text-slate-400 hover:bg-slate-900 hover:text-white"
              }`}
            >
              {cat} {catCount(cat) > 0 && <span className="ml-1 opacity-60">({catCount(cat)})</span>}
            </button>
          ))}

          {/* Grid/List toggle */}
          <div className="flex gap-1 ml-1 bg-slate-950/80 border border-slate-800 rounded-2xl p-1 shadow-[0_12px_40px_rgba(59,130,246,0.08)]">
            <button onClick={() => setGrid(true)}  className={`p-1.5 rounded-xl transition ${grid  ? "bg-slate-700" : "hover:bg-slate-800"}`}><LayoutGrid size={14} className="text-slate-400" /></button>
            <button onClick={() => setGrid(false)} className={`p-1.5 rounded-xl transition ${!grid ? "bg-slate-700" : "hover:bg-slate-800"}`}><List       size={14} className="text-slate-400" /></button>
          </div>
        </div>
      </div>

      {/* Skills grid/list */}
      {loading ? (
        <div className="flex items-center justify-center h-40">
          <div className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
        </div>
      ) : visible.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 md:p-12 shadow-[0_24px_90px_rgba(59,130,246,0.14)] text-center">
          <div className="absolute inset-x-5 top-5 h-1 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(148,163,184,0.06),transparent_45%)] opacity-20 pointer-events-none" />
          <div className="relative">
            <p className="text-4xl mb-3">{skills.length === 0 ? "🎯" : "🔍"}</p>
            <p className="text-slate-400">
              {skills.length === 0
                ? "No skills yet — click \"Add Skill\" to get started!"
                : "No skills match your search/filter."}
            </p>
          </div>
        </motion.div>
      ) : (
        <motion.div
          layout
          className={grid
            ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4"
            : "flex flex-col gap-3"
          }
        >
          <AnimatePresence>
            {visible.map((skill, i) => (
              <SkillCard
                key={skill._id}
                skill={skill}
                index={i}
                onEdit={setEditSkill}
                onDelete={setDeleteSkill}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* AI tip */}
      {skills.length > 0 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="relative overflow-hidden rounded-[20px] border border-white/10 bg-slate-950/80 p-4 shadow-[0_16px_60px_rgba(59,130,246,0.12)] flex items-start gap-3 bg-blue-500/5 border-blue-500/20 text-sm">
          <div className="absolute inset-x-3 top-3 h-0.5 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-sm" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.06),transparent_40%)] opacity-15 pointer-events-none" />
          <div className="relative">
            <Zap size={16} className="text-blue-400 mt-0.5 shrink-0" />
            <p className="text-slate-400">
              Your skills are automatically used in <span className="text-blue-400">Job Matches</span> and <span className="text-blue-400">Progress Analytics</span>. Add more skills to improve your recommendations.
            </p>
          </div>
        </motion.div>
      )}

      {/* Edit Modal */}
      {editSkill && (
        <SkillModal
          skill={editSkill}
          onSave={handleUpdate}
          onClose={() => setEditSkill(null)}
          loading={editLoading}
        />
      )}

      {/* Delete Confirm */}
      {deleteSkill && (
        <DeleteConfirm
          skill={deleteSkill}
          onConfirm={handleDelete}
          onClose={() => setDeleteSkill(null)}
          loading={delLoading}
        />
      )}

      {/* Toasts */}
      <Toast toasts={toasts} remove={removeToast} />
    </div>
  )
}
