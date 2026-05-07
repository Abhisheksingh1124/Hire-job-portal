import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts"
import {
  Upload, Brain, FileText, CheckCircle, XCircle, Zap,
  RefreshCw, Trash2, AlertTriangle, TrendingUp, Star, BookOpen
} from "lucide-react"
import axios from "axios"
import api from "../api"

/* ── Circular ATS Meter ──────────────────────────────────── */
function ATSMeter({ score }) {
  const r = 54
  const circ = 2 * Math.PI * r
  const dash = (score / 100) * circ
  const color = score >= 75 ? "#22c55e" : score >= 50 ? "#f59e0b" : "#ef4444"
  const label = score >= 75 ? "Excellent" : score >= 50 ? "Good" : "Needs Work"

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-36 h-36">
        {/* Glow */}
        <div className="absolute inset-0 rounded-full blur-xl opacity-20" style={{ background: color }} />
        <svg className="w-36 h-36 -rotate-90" viewBox="0 0 128 128">
          <circle cx="64" cy="64" r={r} fill="none" stroke="#1e293b" strokeWidth="10" />
          <motion.circle
            cx="64" cy="64" r={r} fill="none" strokeWidth="10"
            stroke={color} strokeLinecap="round"
            strokeDasharray={`${circ}`}
            initial={{ strokeDashoffset: circ }}
            animate={{ strokeDashoffset: circ - dash }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ filter: `drop-shadow(0 0 6px ${color})` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            className="text-3xl font-black" style={{ color }}
          >{score}</motion.span>
          <span className="text-xs text-slate-400">/ 100</span>
        </div>
      </div>
      <span className="mt-2 text-sm font-bold" style={{ color }}>{label}</span>
      <span className="text-xs text-slate-500 mt-0.5">ATS Compatible</span>
    </div>
  )
}

/* ── Section Score Bar ───────────────────────────────────── */
function SectionBar({ label, value }) {
  const color = value >= 70 ? "#22c55e" : value >= 40 ? "#f59e0b" : "#ef4444"
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-slate-400">{label}</span>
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

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null
  return (
    <div className="bg-slate-900 border border-slate-700 px-3 py-2 rounded-xl text-xs">
      <p className="text-slate-400 mb-1">{label}</p>
      <p className="text-blue-400 font-bold">{payload[0].value}%</p>
    </div>
  )
}

/* ── Main ATS Dashboard ──────────────────────────────────── */
export default function ResumeATS() {
  const [resume,    setResume]    = useState(null)
  const [file,      setFile]      = useState(null)
  const [loading,   setLoading]   = useState(false)
  const [fetching,  setFetching]  = useState(true)
  const [analyzing, setAnalyzing] = useState(false)
  const [status,    setStatus]    = useState("")
  const fileRef = useRef()

  useEffect(() => { loadResume() }, [])

  const loadResume = async () => {
    setFetching(true)
    try {
      const { data } = await api.get("/resume/mine")
      setResume(data.resume)
    } catch { setResume(null) }
    finally { setFetching(false) }
  }

  const handleUpload = async () => {
    if (!file) return
    const formData = new FormData()
    formData.append("resume", file)
    setLoading(true)
    setStatus("Uploading & analyzing with AI...")
    try {
      const token = localStorage.getItem("token")
      const { data } = await axios.post("/api/resume/upload", formData, {
        headers: { "Content-Type": "multipart/form-data", Authorization: `Bearer ${token}` },
      })
      setResume(data.resume)
      setFile(null)
      if (fileRef.current) fileRef.current.value = ""
      setStatus("✅ Analysis complete!")
      setTimeout(() => setStatus(""), 3000)
    } catch (err) {
      setStatus("❌ " + (err.response?.data?.message || "Upload failed"))
      setTimeout(() => setStatus(""), 4000)
    } finally { setLoading(false) }
  }

  const handleReanalyze = async () => {
    setAnalyzing(true)
    try {
      const { data } = await api.post("/resume/analyze")
      setResume(data.resume)
    } catch (err) {
      alert(err.response?.data?.message || "Re-analysis failed")
    } finally { setAnalyzing(false) }
  }

  const handleDelete = async () => {
    if (!confirm("Delete your resume?")) return
    try {
      await api.delete("/resume/delete")
      setResume(null)
    } catch (err) { alert(err.response?.data?.message || "Delete failed") }
  }

  // Radar data from section scores
  const radarData = resume ? [
    { subject: "Contact",    score: resume.sectionScores?.contact    || 0 },
    { subject: "Education",  score: resume.sectionScores?.education  || 0 },
    { subject: "Experience", score: resume.sectionScores?.experience || 0 },
    { subject: "Skills",     score: resume.sectionScores?.skills     || 0 },
    { subject: "Projects",   score: resume.sectionScores?.projects   || 0 },
    { subject: "Formatting", score: resume.sectionScores?.formatting || 0 },
  ] : []

  const barData = resume?.skills?.slice(0, 8).map((s) => ({ name: s, value: Math.floor(Math.random() * 40) + 60 })) || []

  if (fetching) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h2 className="text-3xl font-bold text-white">Resume AI & ATS Analyzer</h2>
          <p className="text-slate-400 mt-1">Upload your resume for AI-powered ATS analysis and optimization tips.</p>
        </div>
        {resume && (
          <div className="flex gap-2">
            <button onClick={handleReanalyze} disabled={analyzing}
              className="inline-flex items-center gap-2 rounded-3xl bg-slate-900/85 border border-slate-800 px-5 py-3 text-sm text-slate-300 hover:bg-slate-900 transition shadow-[0_18px_40px_rgba(15,23,42,0.22)] disabled:opacity-50">
              <RefreshCw size={14} className={analyzing ? "animate-spin" : ""} />
              {analyzing ? "Analyzing..." : "Re-analyze"}
            </button>
            <button onClick={handleDelete}
              className="inline-flex items-center gap-2 rounded-3xl bg-red-500/10 border border-red-500/20 px-5 py-3 text-sm text-red-400 hover:bg-red-500/20 transition">
              <Trash2 size={14} /> Delete
            </button>
          </div>
        )}
      </div>

      {/* Upload Card */}
      <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_24px_90px_rgba(59,130,246,0.14)]">
        <div className="absolute inset-x-5 top-5 h-1 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(148,163,184,0.06),transparent_45%)] opacity-20 pointer-events-none" />
        <div className="relative flex items-center gap-3 mb-4">
          <Upload size={20} className="text-cyan-400" />
          <h3 className="font-semibold text-white">{resume ? "Replace Resume" : "Upload Resume PDF"}</h3>
        </div>
        <div className="relative flex flex-wrap items-center gap-4">
          <input ref={fileRef} type="file" accept=".pdf"
            onChange={(e) => setFile(e.target.files[0])}
            className="text-slate-300 text-sm file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:bg-slate-700 file:text-white hover:file:bg-slate-600 transition" />
          <button onClick={handleUpload} disabled={!file || loading}
            className="flex items-center gap-2 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:opacity-40 px-5 py-2.5 rounded-xl text-sm font-semibold transition">
            {loading
              ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Analyzing...</>
              : <><Brain size={15} /> Upload & Analyze</>}
          </button>
        </div>
        <AnimatePresence>
          {status && (
            <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="mt-3 text-sm text-slate-400">{status}</motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* No resume yet */}
      {!resume && !loading && (
        <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-12 shadow-[0_24px_90px_rgba(59,130,246,0.14)] text-center">
          <div className="absolute inset-x-5 top-5 h-1 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-xl" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(148,163,184,0.06),transparent_45%)] opacity-20 pointer-events-none" />
          <div className="relative">
            <FileText size={48} className="text-slate-700 mx-auto mb-4" />
            <p className="text-slate-400">No resume uploaded yet. Upload a PDF to get your ATS score.</p>
          </div>
        </div>
      )}

      {/* ATS Results */}
      {resume && (
        <AnimatePresence>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">

            {/* File info bar */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-5 shadow-[0_24px_90px_rgba(59,130,246,0.14)]">
              <div className="absolute inset-x-5 top-5 h-1 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-xl" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(148,163,184,0.06),transparent_45%)] opacity-20 pointer-events-none" />
              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-green-500/20 border border-green-500/30 flex items-center justify-center">
                    <FileText size={16} className="text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{resume.fileName}</p>
                    <p className="text-xs text-slate-500">
                      {resume.jobCategory} · Uploaded {new Date(resume.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <button onClick={() => window.open(`http://localhost:5000${resume.filePath}`, "_blank")}
                  className="text-xs text-blue-400 hover:underline">View PDF</button>
              </div>
            </div>

            {/* Score + Section Scores */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* ATS Meter */}
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_24px_90px_rgba(59,130,246,0.14)] flex flex-col items-center justify-center gap-4">
                <div className="absolute inset-x-5 top-5 h-1 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-xl" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(148,163,184,0.06),transparent_45%)] opacity-20 pointer-events-none" />
                <div className="relative">
                  <ATSMeter score={resume.atsScore || 0} />
                  {resume.aiSummary && (
                    <p className="text-slate-400 text-sm text-center leading-relaxed max-w-xs">{resume.aiSummary}</p>
                  )}
                </div>
              </div>

              {/* Section Scores */}
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_24px_90px_rgba(59,130,246,0.14)] space-y-4">
                <div className="absolute inset-x-5 top-5 h-1 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-xl" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(148,163,184,0.06),transparent_45%)] opacity-20 pointer-events-none" />
                <div className="relative">
                  <h3 className="font-bold text-white flex items-center gap-2">
                    <TrendingUp size={16} className="text-blue-400" /> Section Scores
                  </h3>
                  {Object.entries(resume.sectionScores || {}).map(([key, val]) => (
                    <SectionBar key={key} label={key.charAt(0).toUpperCase() + key.slice(1)} value={val} />
                  ))}
                </div>
              </div>
            </div>

            {/* Radar Chart */}
            {radarData.length > 0 && (
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_24px_90px_rgba(59,130,246,0.14)]">
                <div className="absolute inset-x-5 top-5 h-1 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-xl" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(148,163,184,0.06),transparent_45%)] opacity-20 pointer-events-none" />
                <div className="relative">
                  <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                    <Zap size={16} className="text-purple-400" /> Resume Quality Radar
                  </h3>
                  <ResponsiveContainer width="100%" height={240}>
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="#1e293b" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                      <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar dataKey="score" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.25} strokeWidth={2} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {/* Skills Bar Chart */}
            {barData.length > 0 && (
              <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-slate-950/80 p-6 shadow-[0_24px_90px_rgba(59,130,246,0.14)]">
                <div className="absolute inset-x-5 top-5 h-1 rounded-full bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 opacity-40 blur-xl" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_45%),radial-gradient(circle_at_bottom_right,rgba(148,163,184,0.06),transparent_45%)] opacity-20 pointer-events-none" />
                <div className="relative">
                  <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                    <Brain size={16} className="text-cyan-400" /> Detected Skills
                  </h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={barData} barSize={28}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="name" tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <YAxis domain={[0, 100]} tick={{ fill: "#64748b", fontSize: 11 }} axisLine={false} tickLine={false} />
                      <Tooltip content={<CustomTooltip />} />
                      <Bar dataKey="value" fill="#3b82f6" radius={[6, 6, 0, 0]}
                        style={{ filter: "drop-shadow(0 0 4px #3b82f660)" }} />
                    </BarChart>
                  </ResponsiveContainer>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {(resume.skills || []).map((s, i) => (
                      <span key={i} className="bg-slate-900/65 border border-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs font-medium">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Insights Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

              {/* Strong Points */}
              {resume.strongPoints?.length > 0 && (
                <div className="bg-green-500/5 border border-green-500/20 rounded-2xl p-5">
                  <h3 className="font-bold text-green-400 flex items-center gap-2 mb-3">
                    <CheckCircle size={16} /> Strong Points
                  </h3>
                  <ul className="space-y-2">
                    {resume.strongPoints.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                        <Star size={13} className="text-green-400 mt-0.5 shrink-0" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Weak Points */}
              {resume.weakPoints?.length > 0 && (
                <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-5">
                  <h3 className="font-bold text-red-400 flex items-center gap-2 mb-3">
                    <AlertTriangle size={16} /> Weak Points
                  </h3>
                  <ul className="space-y-2">
                    {resume.weakPoints.map((p, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                        <XCircle size={13} className="text-red-400 mt-0.5 shrink-0" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Missing Keywords */}
              {resume.missingKeywords?.length > 0 && (
                <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-2xl p-5">
                  <h3 className="font-bold text-yellow-400 flex items-center gap-2 mb-3">
                    <BookOpen size={16} /> Missing Keywords
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {resume.missingKeywords.map((k, i) => (
                      <span key={i} className="bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 px-3 py-1 rounded-lg text-xs">✘ {k}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* AI Suggestions */}
              {resume.suggestions?.length > 0 && (
                <div className="bg-blue-500/5 border border-blue-500/20 rounded-2xl p-5">
                  <h3 className="font-bold text-blue-400 flex items-center gap-2 mb-3">
                    <Zap size={16} /> AI Suggestions
                  </h3>
                  <ul className="space-y-2">
                    {resume.suggestions.map((s, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                        <span className="text-blue-400 mt-0.5 shrink-0">→</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Auto-sync notice */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
              className="flex items-start gap-3 bg-purple-500/5 border border-purple-500/20 p-4 rounded-2xl text-sm">
              <Zap size={16} className="text-purple-400 mt-0.5 shrink-0" />
              <p className="text-slate-400">
                Detected skills have been automatically added to your <span className="text-purple-400">Skills Dashboard</span>.
                Job Matches and Interview Prep are now updated based on your resume.
              </p>
            </motion.div>

          </motion.div>
        </AnimatePresence>
      )}
    </div>
  )
}
