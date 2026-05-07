import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Briefcase, ChevronRight, Zap, BookOpen, RefreshCw, CheckCircle, Clock, XCircle, MapPin } from "lucide-react"
import api from "../api"

const STATUS_STYLE = {
  Pending:  { color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20", icon: Clock },
  Accepted: { color: "text-green-400",  bg: "bg-green-500/10 border-green-500/20",   icon: CheckCircle },
  Declined: { color: "text-red-400",    bg: "bg-red-500/10 border-red-500/20",        icon: XCircle },
}

function MatchBar({ value }) {
  const color = value >= 80 ? "#22c55e" : value >= 60 ? "#3b82f6" : value >= 40 ? "#f59e0b" : "#ef4444"
  return (
    <div className="mt-3">
      <div className="flex justify-between text-xs mb-1">
        <span className="text-slate-500">Match Score</span>
        <span className="font-bold" style={{ color }}>{value}%</span>
      </div>
      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}88, ${color})`, boxShadow: `0 0 6px ${color}60` }}
        />
      </div>
    </div>
  )
}

function JobCard({ job, onApply, applying }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_24px_90px_rgba(59,130,246,0.14)] transition hover:shadow-[0_30px_120px_rgba(59,130,246,0.16)]"
    >
      <div className="absolute inset-x-5 top-5 h-1 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-xl" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(148,163,184,0.06),transparent_45%)] opacity-20 pointer-events-none" />
      <div className="relative flex justify-between gap-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500/15 to-purple-600/15 border border-white/10 flex items-center justify-center shrink-0 shadow-[0_8px_28px_rgba(59,130,246,0.12)]">
              <Briefcase size={18} className="text-blue-300" />
            </div>
            <div className="min-w-0">
              <h3 className="text-lg font-semibold text-white truncate">{job.title}</h3>
              <div className="flex items-center gap-2 text-slate-400 text-sm">
                <span>{job.company}</span>
                {job.location && (
                  <><span>·</span><MapPin size={12} /><span>{job.location}</span></>
                )}
              </div>
            </div>
          </div>

          {job.description && (
            <p className="text-slate-400 text-sm mt-3 line-clamp-2">{job.description}</p>
          )}

          <div className="flex flex-wrap gap-2 mt-4">
            {(job.skills || []).map((s, j) => (
              <span key={j} className="bg-slate-900/65 border border-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs font-medium">{s}</span>
            ))}
          </div>

          {job.missing?.length > 0 && (
            <div className="mt-3 flex items-center gap-2 flex-wrap text-sm text-yellow-200">
              <BookOpen size={12} className="text-yellow-400 shrink-0" />
              <span className="font-medium">Learn to boost:</span>
              {job.missing.map((s, j) => (
                <span key={j} className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 px-2 py-0.5 rounded-lg text-xs">{s}</span>
              ))}
            </div>
          )}

          <MatchBar value={job.match || 50} />
        </div>

        <div className="shrink-0 flex flex-col items-end gap-3 mt-1">
          <div className="rounded-full border border-cyan-400/15 bg-slate-900/80 px-3 py-1 text-xs uppercase tracking-[0.24em] text-cyan-300 shadow-[0_0_20px_rgba(56,189,248,0.12)]">
            {job.match}% match
          </div>
          {job.applied ? (
            <span className="flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 text-green-400 px-4 py-2 rounded-2xl text-sm font-semibold">
              <CheckCircle size={14} /> Applied
            </span>
          ) : (
            <button
              onClick={() => onApply(job._id)}
              disabled={applying === job._id}
              className="flex items-center gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 hover:from-blue-500 hover:via-purple-500 hover:to-cyan-400 disabled:opacity-50 px-4 py-2 rounded-2xl text-sm font-semibold transition whitespace-nowrap shadow-blue-500/20"
            >
              {applying === job._id
                ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <><ChevronRight size={14} /> Apply</>}
            </button>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function JobMatchesPage() {
  const [tab, setTab]         = useState("matches")
  const [jobs, setJobs]       = useState([])
  const [myApps, setMyApps]   = useState([])
  const [loading, setLoading] = useState(true)
  const [applying, setApplying] = useState(null)
  const [filter, setFilter]   = useState("All")

  const loadJobs = async () => {
    setLoading(true)
    try {
      const { data } = await api.get("/jobs")
      setJobs(data.jobs || [])
    } catch {
      setJobs([])
    } finally {
      setLoading(false)
    }
  }

  const loadApplications = async () => {
    try {
      const { data } = await api.get("/applications/student")
      setMyApps(data.applications || [])
    } catch {
      setMyApps([])
    }
  }

  useEffect(() => {
    loadJobs()
    loadApplications()
  }, [])

  const handleApply = async (jobId) => {
    setApplying(jobId)
    try {
      await api.post(`/applications/apply/${jobId}`)
      setJobs((prev) => prev.map((j) => j._id === jobId ? { ...j, applied: true } : j))
      loadApplications()
    } catch (err) {
      alert(err.response?.data?.message || "Failed to apply")
    } finally {
      setApplying(null)
    }
  }

  const filteredJobs = filter === "All" ? jobs : jobs.filter((j) => {
    if (filter === "Applied")     return j.applied
    if (filter === "Not Applied") return !j.applied
    return true
  })

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
    </div>
  )

  return (
    <div>
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold text-white">Job Matches</h2>
          <p className="text-slate-400 mt-1">Live jobs posted by recruiters, ranked by your skill match.</p>
        </div>
        <button onClick={() => { loadJobs(); loadApplications() }}
          className="inline-flex items-center gap-2 rounded-3xl bg-slate-900/85 border border-slate-800 px-5 py-3 text-sm text-slate-300 hover:bg-slate-900 transition shadow-[0_18px_40px_rgba(15,23,42,0.22)]">
          <RefreshCw size={14} /> Refresh
        </button>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-3 mb-6">
        {["matches", "applied"].map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition capitalize ${
              tab === t
                ? "bg-gradient-to-r from-blue-500 via-purple-600 to-cyan-500 text-white shadow-lg shadow-blue-500/15"
                : "bg-slate-900/85 text-slate-400 hover:bg-slate-900 hover:text-white"
            }`}>
            {t === "matches" ? `Job Matches (${jobs.length})` : `My Applications (${myApps.length})`}
          </button>
        ))}
      </div>

      {/* Job Matches Tab */}
      {tab === "matches" && (
        <>
          {jobs.length > 0 && (
            <div className="flex gap-2 mb-4 flex-wrap">
              {["All", "Applied", "Not Applied"].map((f) => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                    filter === f ? "bg-blue-500/20 border-blue-500/40 text-blue-300" : "border-slate-700 text-slate-500 hover:border-slate-500"
                  }`}>
                  {f}
                </button>
              ))}
            </div>
          )}

          {filteredJobs.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 p-6 md:p-12 rounded-2xl text-center responsive-card">
              <p className="text-4xl mb-3">💼</p>
              <p className="text-slate-400">No jobs available yet. Check back soon!</p>
            </div>
          ) : (
            <div className="space-y-4">
              <AnimatePresence>
                {filteredJobs.map((job) => (
                  <JobCard key={job._id} job={job} onApply={handleApply} applying={applying} />
                ))}
              </AnimatePresence>
            </div>
          )}
        </>
      )}

      {/* My Applications Tab */}
      {tab === "applied" && (
        <div className="space-y-4">
          {myApps.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 p-12 rounded-2xl text-center">
              <p className="text-4xl mb-3">📋</p>
              <p className="text-slate-400">You haven't applied to any jobs yet.</p>
            </div>
          ) : (
            <AnimatePresence>
              {myApps.map((app, i) => {
                const s = STATUS_STYLE[app.status] || STATUS_STYLE.Pending
                const Icon = s.icon
                return (
                  <motion.div key={app._id}
                    initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                    className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-4 responsive-card">
                    <div className="flex-1 min-w-0">
                      <p className="font-bold truncate">{app.jobId?.title || "Job"}</p>
                      <p className="text-slate-400 text-sm">{app.jobId?.company}</p>
                      <div className="flex gap-2 mt-2 flex-wrap">
                        {(app.jobId?.skills || []).slice(0, 4).map((sk, j) => (
                          <span key={j} className="bg-slate-800 px-2 py-0.5 rounded-lg text-xs text-slate-400">{sk}</span>
                        ))}
                      </div>
                    </div>
                    <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-sm font-semibold self-start sm:self-center shrink-0 ${s.bg} ${s.color}`}>
                      <Icon size={14} /> {app.status}
                    </div>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          )}
        </div>
      )}

      {jobs.length > 0 && tab === "matches" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
          className="mt-6 flex items-start gap-3 bg-blue-500/5 border border-blue-500/20 p-4 rounded-2xl text-sm">
          <Zap size={16} className="text-blue-400 mt-0.5 shrink-0" />
          <p className="text-slate-400">
            Match % is calculated from your <span className="text-blue-400">Skills</span> vs job requirements. Add more skills to improve your match score.
          </p>
        </motion.div>
      )}
    </div>
  )
}
