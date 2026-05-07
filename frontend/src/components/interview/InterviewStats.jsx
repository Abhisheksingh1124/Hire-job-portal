import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { BarChart2, Trophy, Target, Zap, Flame } from "lucide-react"
import api from "../../api"

function InterviewStats() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get("/interview/stats")
      .then(({ data }) => setStats(data))
      .catch(() => setStats(null))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-48">
        <span className="w-8 h-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
      </div>
    )
  }

  if (!stats || stats.quizzesCompleted === 0) {
    return (
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-white">Interview Statistics</h2>
        <div className="mt-8 bg-slate-800/50 border border-slate-700 p-10 rounded-2xl text-center">
          <p className="text-5xl mb-4">📊</p>
          <p className="text-slate-400">No quiz history yet. Complete a quiz to see your stats!</p>
        </div>
      </div>
    )
  }

  const statCards = [
    { icon: BarChart2, label: "Quizzes Completed", value: stats.quizzesCompleted, color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20" },
    { icon: Target, label: "Average Score", value: `${stats.averageScore}%`, color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20" },
    { icon: Trophy, label: "Strongest Skill", value: stats.strongest, color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20" },
    { icon: Zap, label: "Weakest Skill", value: stats.weakest, color: "text-red-400", bg: "bg-red-500/10 border-red-500/20" },
    { icon: Flame, label: "Accuracy", value: `${stats.accuracy}%`, color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20" },
  ]

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto">
      <h2 className="text-3xl font-bold text-white">Interview Statistics</h2>
      <p className="text-slate-400 mt-1">Your performance overview</p>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
        {statCards.map(({ icon: Icon, label, value, color, bg }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className={`border ${bg} p-5 rounded-2xl`}
          >
            <Icon size={20} className={`${color} mb-3`} />
            <p className={`text-2xl font-bold ${color}`}>{value}</p>
            <p className="text-slate-400 text-xs mt-1">{label}</p>
          </motion.div>
        ))}
      </div>

      {/* History */}
      <div className="mt-8">
        <h3 className="text-xl font-bold text-white mb-4">Recent Quiz History</h3>
        <div className="space-y-3">
          {stats.history.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl flex justify-between items-center"
            >
              <div>
                <p className="text-white font-medium text-sm">{r.language} · {r.category}</p>
                <p className="text-slate-500 text-xs mt-1">{r.difficulty} · {new Date(r.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="text-right">
                <p className={`font-bold text-lg ${r.percentage >= 70 ? "text-green-400" : r.percentage >= 40 ? "text-yellow-400" : "text-red-400"}`}>
                  {r.percentage}%
                </p>
                <p className="text-slate-500 text-xs">{r.score}/{r.total}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Leaderboard */}
      <div className="mt-8 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 p-6 rounded-2xl">
        <h3 className="text-xl font-bold text-yellow-400 flex items-center gap-2 mb-4">
          <Trophy size={20} /> Leaderboard
        </h3>
        <div className="space-y-3">
          {[
            { rank: 1, name: "You", score: stats.averageScore, streak: 5 },
            { rank: 2, name: "Top Performer", score: 94, streak: 12 },
            { rank: 3, name: "Rising Star", score: 88, streak: 7 },
          ].map((entry) => (
            <div key={entry.rank} className="flex items-center justify-between bg-slate-900/50 p-3 rounded-xl">
              <div className="flex items-center gap-3">
                <span className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${
                  entry.rank === 1 ? "bg-yellow-500 text-black" : entry.rank === 2 ? "bg-slate-400 text-black" : "bg-orange-700 text-white"
                }`}>
                  {entry.rank}
                </span>
                <p className="text-white text-sm font-medium">{entry.name}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-orange-400 text-sm flex items-center gap-1">
                  <Flame size={14} /> {entry.streak}d
                </span>
                <span className="text-green-400 font-bold">{entry.score}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default InterviewStats
