import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
} from "recharts"
import { Flame, Trophy, Zap, Target, Clock, BarChart2, RefreshCw } from "lucide-react"
import api from "../api"

const SKILL_COLORS = {
  React: "#61dafb", JavaScript: "#f7df1e", Python: "#3776ab",
  "Node.js": "#68a063", MongoDB: "#4db33d", Java: "#f89820",
  "C++": "#9b59b6", C: "#a8b9cc", DSA: "#e74c3c", Default: "#6366f1",
}

function GlowCard({ name, score, delay = 0 }) {
  const color = SKILL_COLORS[name] || SKILL_COLORS.Default
  const grade = score >= 80 ? "Expert" : score >= 60 ? "Proficient" : score >= 40 ? "Learning" : "Beginner"

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.05, y: -4 }}
      className="relative bg-slate-900 border border-slate-800 rounded-2xl p-5 overflow-hidden"
      style={{ boxShadow: `0 0 20px ${color}18` }}
    >
      {/* Glow blob */}
      <div className="absolute -top-6 -right-6 w-20 h-20 rounded-full blur-2xl opacity-30" style={{ background: color }} />

      <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">{name}</p>

      {/* Circular score */}
      <div className="flex items-center gap-4 mt-3">
        <div className="relative w-14 h-14">
          <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="22" fill="none" stroke="#1e293b" strokeWidth="5" />
            <circle
              cx="28" cy="28" r="22" fill="none" strokeWidth="5"
              stroke={color} strokeLinecap="round"
              strokeDasharray={`${(score / 100) * 138} 138`}
              style={{ filter: `drop-shadow(0 0 4px ${color})` }}
            />
          </svg>
          <span className="absolute inset-0 flex items-center justify-center text-sm font-bold" style={{ color }}>
            {score}
          </span>
        </div>
        <div>
          <p className="text-white font-bold text-lg">{score}%</p>
          <p className="text-xs mt-0.5" style={{ color }}>{grade}</p>
        </div>
      </div>

      {/* Bar */}
      <div className="mt-3 h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score}%` }}
          transition={{ delay: delay + 0.3, duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}88, ${color})`, boxShadow: `0 0 6px ${color}` }}
        />
      </div>
    </motion.div>
  )
}

function AchievementBadge({ emoji, label, unlocked, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      whileHover={unlocked ? { scale: 1.08 } : {}}
      className={`flex flex-col items-center gap-2 p-4 rounded-2xl border transition ${
        unlocked
          ? "bg-gradient-to-b from-yellow-500/10 to-orange-500/5 border-yellow-500/30"
          : "bg-slate-900/50 border-slate-800 opacity-40 grayscale"
      }`}
    >
      <span className="text-3xl">{emoji}</span>
      <p className={`text-xs font-semibold text-center ${unlocked ? "text-yellow-300" : "text-slate-500"}`}>{label}</p>
      {unlocked && <span className="text-[10px] text-yellow-500 bg-yellow-500/10 px-2 py-0.5 rounded-full">Unlocked</span>}
    </motion.div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-slate-900 border border-slate-700 px-3 py-2 rounded-xl text-sm">
      <p className="text-slate-400 text-xs mb-1">{label}</p>
      <p className="text-blue-400 font-bold">{payload[0].value}%</p>
    </div>
  )
}

export default function ProgressDashboard() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [achievements, setAchievements] = useState([])

  const fetchAll = async () => {
    setLoading(true)
    try {
      const [prog, ach] = await Promise.all([
        api.get("/progress"),
        api.get("/achievements"),
      ])
      setData(prog.data)
      setAchievements(ach.data.achievements)
    } catch {
      setData(null)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchAll() }, [])

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
    </div>
  )

  if (!data || data.quizzesCompleted === 0) return (
    <div>
      <h2 className="text-3xl font-bold text-white">Progress Analytics</h2>
      <div className="mt-10 relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-12 shadow-[0_24px_90px_rgba(59,130,246,0.14)] text-center">
        <div className="absolute inset-x-5 top-5 h-1 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(148,163,184,0.06),transparent_45%)] opacity-20 pointer-events-none" />
        <div className="relative">
          <p className="text-5xl mb-4">📊</p>
          <p className="text-slate-400 text-lg">Complete your first Interview Quiz to unlock analytics!</p>
          <p className="text-slate-600 text-sm mt-2">Go to Interview Prep → Start a Quiz</p>
        </div>
      </div>
    </div>
  )

  const metrics = [
    { icon: BarChart2, label: "Quizzes Done",    value: data.quizzesCompleted, color: "text-blue-400",   bg: "bg-blue-500/10 border-blue-500/20"   },
    { icon: Target,    label: "Avg Score",        value: `${data.averageScore}%`, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
    { icon: Trophy,    label: "Strongest",        value: data.strongest,        color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20" },
    { icon: Zap,       label: "Weakest",          value: data.weakest,          color: "text-red-400",    bg: "bg-red-500/10 border-red-500/20"       },
    { icon: Clock,     label: "Total Hours",      value: `${data.totalHours}h`, color: "text-cyan-400",   bg: "bg-cyan-500/10 border-cyan-500/20"     },
    { icon: Flame,     label: "Day Streak",       value: `${data.streak}🔥`,    color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20" },
  ]

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">Progress Analytics</h2>
          <p className="text-slate-400 mt-1">Your AI-powered career intelligence dashboard.</p>
        </div>
        <button onClick={fetchAll} className="inline-flex items-center gap-2 rounded-3xl bg-slate-900/85 border border-slate-800 px-5 py-3 text-sm text-slate-300 hover:bg-slate-900 transition shadow-[0_18px_40px_rgba(15,23,42,0.22)]">
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {metrics.map(({ icon: Icon, label, value, color, bg }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className={`relative overflow-hidden rounded-[20px] border border-white/10 bg-slate-950/80 p-5 shadow-[0_16px_60px_rgba(59,130,246,0.12)] ${bg}`}
          >
            <div className="absolute inset-x-3 top-3 h-0.5 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-sm" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.06),transparent_40%)] opacity-15 pointer-events-none" />
            <div className="relative">
              <Icon size={18} className={`${color} mb-3`} />
              <p className={`text-2xl font-bold ${color}`}>{value}</p>
              <p className="text-slate-500 text-xs mt-1">{label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Score Trend Line Chart */}
      {data.history.length > 1 && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
          className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_24px_90px_rgba(59,130,246,0.14)]">
          <div className="absolute inset-x-5 top-5 h-1 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(148,163,184,0.06),transparent_45%)] opacity-20 pointer-events-none" />
          <div className="relative">
            <h3 className="text-lg font-bold mb-6 flex items-center gap-2 text-white">
              <BarChart2 size={18} className="text-blue-400" /> Quiz Score Trend
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={data.history}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line
                  type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2.5}
                  dot={{ fill: "#3b82f6", r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: "#60a5fa", boxShadow: "0 0 8px #3b82f6" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}

      {/* Skill Score Cards */}
      {data.skillScores.length > 0 && (
        <div>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">
            <Zap size={18} className="text-yellow-400" /> Holographic Skill Scores
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {data.skillScores.map((s, i) => (
              <GlowCard key={s.name} name={s.name} score={s.score} delay={i * 0.08} />
            ))}
          </div>
        </div>
      )}

      {/* Radar Chart */}
      {data.radarData.some((d) => d.score > 0) && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_24px_90px_rgba(59,130,246,0.14)]">
          <div className="absolute inset-x-5 top-5 h-1 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(148,163,184,0.06),transparent_45%)] opacity-20 pointer-events-none" />
          <div className="relative">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">
              <Target size={18} className="text-purple-400" /> Skill Radar
            </h3>
            <ResponsiveContainer width="100%" height={280}>
              <RadarChart data={data.radarData}>
                <PolarGrid stroke="#1e293b" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Score" dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.25} strokeWidth={2} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      )}

      {/* Achievements */}
      {achievements.length > 0 && (
        <div>
          <h3 className="text-lg font-bold mb-4 flex items-center gap-2 text-white">
            <Trophy size={18} className="text-yellow-400" /> Achievements
          </h3>
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
            {achievements.map((a, i) => (
              <AchievementBadge key={a.id} emoji={a.emoji} label={a.label} unlocked={a.unlocked} delay={i * 0.06} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
