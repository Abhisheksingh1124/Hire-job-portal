import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import {
  User, Briefcase, Brain, Cpu, BarChart2,
  FileText, LogOut, TrendingUp, Star,
  ChevronRight, Menu, X, Sparkles, Zap
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import InterviewPrep from "./InterviewPrep"
import ProgressDashboard from "./ProgressDashboard"
import JobMatchesPage from "./JobMatchesPage"
import ProfileModal from "../components/ProfileModal"
import SkillsSection from "../components/skills/SkillsSection"
import ResumeATS from "./ResumeATS"
import ThemeToggle from "../components/ThemeToggle"

import api from "../api"

const navItems = [
  { icon: User,      label: "Profile",        id: "profile"   },
  { icon: Briefcase, label: "Job Matches",    id: "jobs"      },
  { icon: Brain,     label: "Skills",         id: "skills"    },
  { icon: Cpu,       label: "Interview Prep", id: "interview" },
  { icon: FileText,  label: "Resume AI",      id: "resume"    },
  { icon: BarChart2, label: "Progress",       id: "progress"  },
]

/* ── Reusable premium card wrapper (matches internal pages) ── */
function GlassCard({ children, className = "" }) {
  return (
    <div className={`relative overflow-hidden rounded-[24px] border border-white/10 bg-slate-950/80 shadow-[0_24px_90px_rgba(59,130,246,0.10)] ${className}`}>
      <div className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.06),transparent_50%),radial-gradient(circle_at_bottom_right,rgba(139,92,246,0.04),transparent_50%)] pointer-events-none" />
      <div className="relative">{children}</div>
    </div>
  )
}

/* ── Stat card ───────────────────────────────────────────── */
function StatCard({ label, value, color, border, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.18 } }}
      className={`relative overflow-hidden rounded-[20px] border ${border} bg-slate-950/80 p-5 shadow-[0_16px_60px_rgba(59,130,246,0.10)] group cursor-default`}
    >
      <div className="absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.05),transparent_50%)] pointer-events-none" />
      <div className="relative">
        <p className={`text-3xl md:text-4xl font-bold ${color}`}>{value}</p>
        <p className="text-slate-500 mt-2 text-xs tracking-wide">{label}</p>
      </div>
    </motion.div>
  )
}

/* ── Profile Section ─────────────────────────────────────── */
function ProfileSection({ user, onOpenModal }) {
  const [skills, setSkills] = useState([])
  const [skillsLoading, setSkillsLoading] = useState(true)

  useEffect(() => {
    api.get("/skills")
      .then(({ data }) => setSkills(data.skills || []))
      .catch(() => setSkills([]))
      .finally(() => setSkillsLoading(false))
  }, [])

  const completion = (() => {
    let s = 0
    if (user?.name)        s += 20
    if (user?.email)       s += 20
    if (skills.length > 0) s += 20
    if (user?.education)   s += 20
    if (user?.experience)  s += 20
    return s
  })()

  return (
    <div className="space-y-6">
      {/* Page header */}
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
        <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">
          Welcome back, {user?.name?.split(" ")[0]} 👋
        </h2>
        <p className="text-slate-400 mt-1.5 text-sm md:text-base">Here's your career snapshot</p>
      </motion.div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard label="Profile Score" value={`${completion}%`}
          color="text-blue-400"   border="border-blue-500/20"   delay={0.05} />
        <StatCard label="Skills Added" value={skills.length}
          color="text-purple-400" border="border-purple-500/20" delay={0.10} />
        <StatCard label="ATS Score"    value="92%"
          color="text-cyan-400"   border="border-cyan-500/20"   delay={0.15} />
      </div>

      {/* Top Job Matches */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
          <Star size={13} className="text-yellow-400" /> Top Job Matches
        </h3>
        <div className="space-y-3">
          {[
            { title: "Frontend Developer",  company: "Google",   match: 92 },
            { title: "Full Stack Engineer", company: "Flipkart", match: 85 },
          ].map((job, i) => (
            <motion.div key={i}
              whileHover={{ x: 3, transition: { duration: 0.15 } }}
              className="relative overflow-hidden rounded-[18px] border border-white/8 bg-slate-950/80 px-5 py-4 flex justify-between items-center gap-4 responsive-card shadow-[0_8px_30px_rgba(59,130,246,0.07)] hover:border-white/15 transition-colors"
            >
              <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/20 to-transparent" />
              <div className="min-w-0 relative">
                <p className="font-semibold text-sm md:text-base text-white truncate">{job.title}</p>
                <p className="text-slate-400 text-xs mt-0.5">{job.company}</p>
              </div>
              <div className="text-right shrink-0 relative">
                <p className="text-emerald-400 font-bold text-lg md:text-xl">{job.match}%</p>
                <p className="text-slate-600 text-xs">match</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Skills preview */}
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
        <GlassCard className="p-5 md:p-6">
          <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest mb-5 flex items-center gap-2">
            <TrendingUp size={13} className="text-blue-400" /> My Skills
          </h3>
          {skillsLoading ? (
            <div className="flex items-center justify-center h-10">
              <div className="w-5 h-5 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
            </div>
          ) : skills.length === 0 ? (
            <p className="text-slate-500 text-sm">No skills added yet — go to the Skills section to add some.</p>
          ) : (
            <div className="space-y-4">
              {skills.slice(0, 4).map((skill, i) => (
                <div key={skill._id}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-300 truncate mr-2">{skill.skillName}</span>
                    <span className="text-slate-500 shrink-0">{skill.level}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-800/80 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.9, delay: i * 0.08, ease: "easeOut" }}
                      className="h-full rounded-full"
                      style={{
                        background: "linear-gradient(90deg, #3b82f6, #8b5cf6)",
                        boxShadow: "0 0 8px rgba(99,102,241,0.4)"
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </motion.div>

      {/* CTA */}
      <motion.button
        onClick={onOpenModal}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.01, y: -1 }} whileTap={{ scale: 0.99 }}
        className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 hover:from-blue-500 hover:via-purple-500 hover:to-cyan-400 p-4 rounded-2xl text-white font-semibold flex items-center justify-center gap-2 transition-all text-sm md:text-base shadow-lg shadow-blue-500/15"
      >
        <User size={15} /> View Full Profile
      </motion.button>
    </div>
  )
}

/* ── Sidebar ─────────────────────────────────────────────── */
function Sidebar({ active, setActive, user, onProfileOpen, onLogout, onClose }) {
  return (
    <div className="flex flex-col h-full bg-slate-950/95 backdrop-blur-xl border-r border-white/5">

      {/* Logo */}
      <div className="px-5 py-5 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-md shadow-blue-500/25">
            <Sparkles size={13} className="text-white" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-white leading-none tracking-tight">HireSense AI</h1>
            <p className="text-[10px] text-slate-500 mt-0.5">Student Portal</p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="md:hidden p-1.5 rounded-lg hover:bg-white/5 transition">
            <X size={16} className="text-slate-400" />
          </button>
        )}
      </div>

      {/* User card */}
      <button
        onClick={() => { onProfileOpen(); onClose?.() }}
        className="mx-4 mt-4 relative overflow-hidden rounded-[16px] border border-white/8 bg-slate-900/60 hover:bg-slate-900/80 hover:border-white/12 p-3.5 flex items-center gap-3 transition-all text-left group"
      >
        <div className="absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/20 to-transparent" />
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-sm shrink-0 shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
          {user?.name?.[0]?.toUpperCase() || "S"}
        </div>
        <div className="overflow-hidden flex-1 min-w-0">
          <p className="font-semibold truncate text-sm text-white">{user?.name || "Student"}</p>
          <p className="text-xs text-slate-500 truncate">{user?.email}</p>
        </div>
        <ChevronRight size={13} className="text-slate-600 group-hover:text-slate-300 transition shrink-0" />
      </button>

      {/* Nav */}
      <nav className="mt-4 px-3 space-y-0.5 flex-1 overflow-y-auto">
        {navItems.map(({ icon: Icon, label, id }) => (
          <button
            key={id}
            onClick={() => { setActive(id); onClose?.() }}
            className={`relative flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl transition-all text-sm font-medium group ${
              active === id
                ? "bg-gradient-to-r from-blue-600/90 to-purple-600/80 text-white shadow-md shadow-blue-500/15"
                : "text-slate-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            {active === id && (
              <div className="absolute inset-x-2 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            )}
            <Icon size={15} className={active === id ? "text-white" : "text-slate-500 group-hover:text-slate-300 transition"} />
            {label}
          </button>
        ))}
      </nav>

      {/* Logout + Theme */}
      <div className="px-3 py-4 border-t border-white/5 space-y-1">
        <ThemeToggle />
        <button
          onClick={onLogout}
          className="flex items-center gap-3 w-full px-3.5 py-2.5 rounded-xl text-slate-500 hover:bg-red-500/8 hover:text-red-400 transition-all text-sm font-medium"
        >
          <LogOut size={15} /> Logout
        </button>
      </div>
    </div>
  )
}

/* ── Main Dashboard ──────────────────────────────────────── */
export default function StudentDashboard() {
  const { user: authUser, logout, login } = useAuth()
  const navigate = useNavigate()
  const [active, setActive] = useState("profile")
  const [profileOpen, setProfileOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [user, setUser] = useState(authUser)

  const handleLogout = () => { logout(); navigate("/login") }
  const handleProfileUpdate = (u) => { setUser(u); login(u, localStorage.getItem("token")) }

  return (
    <div className="min-h-screen w-full max-w-full bg-slate-950 text-white flex overflow-x-hidden">

      {/* Subtle background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute -top-60 -left-60 w-[500px] h-[500px] rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)" }} />
        <div className="absolute top-1/2 -right-60 w-[400px] h-[400px] rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, rgba(139,92,246,0.10) 0%, transparent 70%)" }} />
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-60 lg:w-64 shrink-0 flex-col fixed inset-y-0 left-0 z-20">
        <Sidebar active={active} setActive={setActive} user={user}
          onProfileOpen={() => setProfileOpen(true)} onLogout={handleLogout} />
      </aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-30 md:hidden"
              onClick={() => setSidebarOpen(false)} />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 h-full w-64 max-w-full z-40 md:hidden overflow-hidden">
              <Sidebar active={active} setActive={setActive} user={user}
                onProfileOpen={() => setProfileOpen(true)} onLogout={handleLogout}
                onClose={() => setSidebarOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 min-w-0 md:pl-60 lg:pl-64 flex flex-col min-h-screen relative z-10">

        {/* Mobile Top Bar */}
        <div className="md:hidden flex items-center justify-between px-4 py-3.5 bg-slate-950/95 backdrop-blur-xl border-b border-white/5 sticky top-0 z-20">
          <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-xl hover:bg-white/5 transition">
            <Menu size={19} className="text-slate-300" />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Sparkles size={10} className="text-white" />
            </div>
            <span className="text-sm font-bold text-white">HireSense AI</span>
          </div>
          <button onClick={() => setProfileOpen(true)}
            className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-sm shadow-md shadow-blue-500/20">
            {user?.name?.[0]?.toUpperCase() || "S"}
          </button>
        </div>

        {/* Page Content */}
        <main className="flex-1 w-full max-w-full p-4 sm:p-6 md:p-8 overflow-y-auto overflow-x-hidden">
          <div className="w-full max-w-5xl mx-auto min-w-0">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
              >
                {active === "profile"   && <ProfileSection user={user} onOpenModal={() => setProfileOpen(true)} />}
                {active === "jobs"      && <JobMatchesPage />}
                {active === "skills"    && <SkillsSection />}
                {active === "interview" && <InterviewPrep />}
                {active === "resume"    && <ResumeATS />}
                {active === "progress"  && <ProgressDashboard />}
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>

      {profileOpen && (
        <ProfileModal user={user} onClose={() => setProfileOpen(false)}
          onUpdate={handleProfileUpdate}
          onNavigateToResume={() => { setActive("resume"); setProfileOpen(false) }} />
      )}
    </div>
  )
}
