import { motion } from "framer-motion"
import { Edit3, Trash2 } from "lucide-react"

const CATEGORY_COLORS = {
  Frontend:    { bar: "#3b82f6", glow: "#3b82f620", badge: "bg-blue-500/20 text-blue-300 border-blue-500/30"    },
  Backend:     { bar: "#8b5cf6", glow: "#8b5cf620", badge: "bg-purple-500/20 text-purple-300 border-purple-500/30" },
  Database:    { bar: "#22c55e", glow: "#22c55e20", badge: "bg-green-500/20 text-green-300 border-green-500/30"  },
  Programming: { bar: "#f59e0b", glow: "#f59e0b20", badge: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30"},
  "AI/ML":     { bar: "#ec4899", glow: "#ec489920", badge: "bg-pink-500/20 text-pink-300 border-pink-500/30"     },
  Aptitude:    { bar: "#06b6d4", glow: "#06b6d420", badge: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"     },
}

const EXP_LABEL = { Beginner: "🌱", Intermediate: "⚡", Advanced: "🔥" }

export default function SkillCard({ skill, index, onEdit, onDelete }) {
  const c = CATEGORY_COLORS[skill.category] || CATEGORY_COLORS.Programming

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0  }}
      exit={{    opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.05, type: "spring", stiffness: 200 }}
      whileHover={{ y: -3, boxShadow: `0 8px 30px ${c.glow}` }}
      className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 transition group"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-white text-base truncate">{skill.skillName}</h3>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className={`text-xs px-2 py-0.5 rounded-lg border font-medium ${c.badge}`}>
              {skill.category}
            </span>
            <span className="text-xs text-slate-500">
              {EXP_LABEL[skill.experience]} {skill.experience}
            </span>
          </div>
        </div>

        {/* Actions — visible on hover */}
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition shrink-0">
          <button
            onClick={() => onEdit(skill)}
            className="w-7 h-7 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 border border-blue-500/20 flex items-center justify-center transition"
          >
            <Edit3 size={13} className="text-blue-400" />
          </button>
          <button
            onClick={() => onDelete(skill)}
            className="w-7 h-7 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 flex items-center justify-center transition"
          >
            <Trash2 size={13} className="text-red-400" />
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mt-4">
        <div className="flex justify-between text-xs mb-1.5">
          <span className="text-slate-500">Proficiency</span>
          <span className="font-bold" style={{ color: c.bar }}>{skill.level}%</span>
        </div>
        <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${skill.level}%` }}
            transition={{ duration: 0.9, ease: "easeOut", delay: index * 0.05 + 0.2 }}
            className="h-full rounded-full"
            style={{ background: `linear-gradient(90deg, ${c.bar}88, ${c.bar})`, boxShadow: `0 0 8px ${c.bar}60` }}
          />
        </div>
      </div>
    </motion.div>
  )
}
