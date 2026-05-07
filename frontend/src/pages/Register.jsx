import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, Eye, EyeOff, GraduationCap, Lock, Mail, Sparkles, User } from "lucide-react"
import api from "../api"
import { useAuth } from "../context/AuthContext"
import AuthVisualShell from "../components/AuthVisualShell"

function Register() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [form, setForm] = useState({ name: "", email: "", password: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")
    setLoading(true)
    try {
      const { data } = await api.post("/auth/register", { ...form, role: "student" })
      login(data.user, data.token)
      navigate("/student-dashboard")
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthVisualShell
      variant="student"
      eyebrow="Career builder"
      title="Start Your AI-Powered Career Journey"
      description="Create your student profile, grow verified skills, and unlock smarter opportunities through AI-driven guidance."
    >
      <motion.form
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        onSubmit={handleSubmit}
        className="relative w-full max-w-[480px] overflow-hidden rounded-[2rem] border border-white/70 bg-white/75 p-7 shadow-2xl shadow-blue-950/10 backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 sm:p-9"
      >
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-400" />
        <div className="mb-8">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-violet-500 to-cyan-400 text-white shadow-lg shadow-blue-500/20">
            <GraduationCap size={23} />
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/60 px-3 py-1.5 text-xs font-black uppercase tracking-[0.18em] text-blue-700 dark:border-cyan-300/20 dark:bg-white/10 dark:text-cyan-200">
            <Sparkles size={13} />
            Skill growth
          </div>
          <h1 className="mt-4 text-3xl font-black tracking-tight text-slate-950 dark:text-white sm:text-4xl">Start Your AI-Powered Career Journey</h1>
          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">Build your profile and connect with smarter opportunities from day one.</p>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="mb-5 rounded-2xl border border-red-200 bg-red-50/80 px-4 py-3 text-sm font-semibold text-red-600 backdrop-blur dark:border-red-400/30 dark:bg-red-500/10 dark:text-red-300">
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="space-y-5">
          <label className="group flex items-center gap-3 rounded-2xl border border-white/70 bg-white/65 px-5 py-4 shadow-lg shadow-blue-950/5 backdrop-blur-xl transition focus-within:border-violet-300 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-white/10 dark:bg-white/10">
            <User size={18} className="text-slate-400 group-focus-within:text-violet-600 dark:group-focus-within:text-cyan-300" />
            <input type="text" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} required className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400 dark:text-white" />
          </label>
          <label className="group flex items-center gap-3 rounded-2xl border border-white/70 bg-white/65 px-5 py-4 shadow-lg shadow-blue-950/5 backdrop-blur-xl transition focus-within:border-violet-300 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-white/10 dark:bg-white/10">
            <Mail size={18} className="text-slate-400 group-focus-within:text-violet-600 dark:group-focus-within:text-cyan-300" />
            <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400 dark:text-white" />
          </label>
          <label className="group flex items-center gap-3 rounded-2xl border border-white/70 bg-white/65 px-5 py-4 shadow-lg shadow-blue-950/5 backdrop-blur-xl transition focus-within:border-violet-300 focus-within:ring-4 focus-within:ring-violet-500/10 dark:border-white/10 dark:bg-white/10">
            <Lock size={18} className="text-slate-400 group-focus-within:text-violet-600 dark:group-focus-within:text-cyan-300" />
            <input type={showPassword ? "text" : "password"} name="password" placeholder="Password" value={form.password} onChange={handleChange} required className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400 dark:text-white" />
            <button type="button" onClick={() => setShowPassword((v) => !v)} className="text-slate-400 transition hover:text-violet-600 dark:hover:text-cyan-300" aria-label={showPassword ? "Hide password" : "Show password"}>
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </label>
        </div>

        <motion.button whileHover={{ y: -2, scale: 1.01 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading} className="mt-7 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 p-4 text-sm font-black text-white shadow-2xl shadow-violet-500/25 transition disabled:cursor-not-allowed disabled:opacity-60">
          {loading ? <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : null}
          {loading ? "Creating account..." : "Create Account"}
          {!loading && <ArrowRight size={18} />}
        </motion.button>

        <p className="mt-6 text-center text-sm font-semibold text-slate-500 dark:text-slate-300">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")} className="cursor-pointer text-violet-600 hover:underline dark:text-cyan-300">
            Sign In
          </span>
        </p>
      </motion.form>
    </AuthVisualShell>
  )
}

export default Register
