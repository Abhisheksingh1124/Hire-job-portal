import { useEffect, useMemo, useRef, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import { AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion"
import { Canvas, useFrame } from "@react-three/fiber"
import {
  ArrowRight,
  BarChart3,
  Bot,
  Brain,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  FileText,
  GraduationCap,
  LineChart,
  Menu,
  MessageSquareText,
  Moon,
  Network,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  UserPlus,
  X,
} from "lucide-react"
import { useTheme } from "../context/useTheme"

const stats = [
  ["10K+", "Students"],
  ["500+", "Recruiters"],
  ["95%", "AI Accuracy"],
  ["24/7", "AI Support"],
]

const features = [
  {
    icon: Briefcase,
    title: "AI Job Matching",
    desc: "Role-fit scoring aligns student skills, projects, and preferences with verified opportunities.",
    tone: "from-blue-500 to-cyan-400",
  },
  {
    icon: Brain,
    title: "Resume Intelligence",
    desc: "ATS insights, keyword gaps, and AI-powered profile recommendations in one elegant flow.",
    tone: "from-violet-500 to-blue-500",
  },
  {
    icon: ShieldCheck,
    title: "AI Proctoring",
    desc: "Face-aware exam integrity with focused monitoring that feels modern and reliable.",
    tone: "from-cyan-500 to-teal-400",
  },
  {
    icon: MessageSquareText,
    title: "Interview Prep",
    desc: "Guided mock interviews, smart prompts, and actionable feedback for confident candidates.",
    tone: "from-indigo-500 to-sky-400",
  },
  {
    icon: ClipboardCheck,
    title: "Skill Assessment",
    desc: "Adaptive quizzes and progress signals reveal readiness across in-demand competencies.",
    tone: "from-fuchsia-500 to-violet-500",
  },
  {
    icon: LineChart,
    title: "Career Analytics",
    desc: "Clear learning trends, hiring signals, and next-step recommendations for every user.",
    tone: "from-blue-500 to-violet-500",
  },
]

const floatingCards = [
  { icon: FileText, label: "Resume score", value: "94%", className: "left-[4%] top-[23%] hidden lg:flex" },
  { icon: Network, label: "Skill graph", value: "+18 nodes", className: "right-[5%] top-[19%] hidden xl:flex" },
  { icon: Building2, label: "Recruiter match", value: "Live", className: "right-[8%] bottom-[21%] hidden lg:flex" },
  { icon: BarChart3, label: "Career signal", value: "Rising", className: "left-[7%] bottom-[18%] hidden xl:flex" },
]

function HamburgerMenu() {
  const [open, setOpen] = useState(false)
  const { darkMode, toggleTheme } = useTheme()
  const navigate = useNavigate()
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  const go = (path) => {
    setOpen(false)
    navigate(path)
  }

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/60 bg-white/65 text-slate-900 shadow-lg shadow-blue-900/5 backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-blue-200 hover:bg-white dark:border-white/10 dark:bg-slate-900/70 dark:text-white"
        aria-label="Menu"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X size={21} />
            </motion.span>
          ) : (
            <motion.span key="menu" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <Menu size={21} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="absolute right-0 top-14 z-50 w-72 overflow-hidden rounded-3xl border border-white/70 bg-white/85 shadow-2xl shadow-blue-950/15 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/90"
          >
            <div className="px-4 pt-4 pb-2">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-slate-400">Recruiter Access</p>
            </div>
            <button onClick={() => go("/recruiter-register")} className="flex w-full items-center gap-3 px-4 py-3 text-sm text-slate-700 transition hover:bg-blue-50/80 dark:text-slate-200 dark:hover:bg-white/5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-blue-200 bg-blue-500/10">
                <UserPlus size={16} className="text-blue-600 dark:text-blue-300" />
              </div>
              <div className="text-left">
                <p className="font-semibold">Recruiter Register</p>
                <p className="text-xs text-slate-500">Create a recruiter account</p>
              </div>
            </button>
            <div className="mx-4 my-2 border-t border-slate-200 dark:border-white/10" />
            <button onClick={toggleTheme} className="mb-2 flex w-full items-center gap-3 px-4 py-3 text-sm text-slate-700 transition hover:bg-blue-50/80 dark:text-slate-200 dark:hover:bg-white/5">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl border border-violet-200 bg-violet-500/10">
                {darkMode ? <Sun size={16} className="text-amber-400" /> : <Moon size={16} className="text-violet-600" />}
              </div>
              <div className="text-left">
                <p className="font-semibold">{darkMode ? "Light Mode" : "Dark Mode"}</p>
                <p className="text-xs text-slate-500">Switch visual theme</p>
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FloatingSphere({ position, color, scale = 1, speed = 0.4 }) {
  const mesh = useRef(null)

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime() * speed
    mesh.current.position.y = position[1] + Math.sin(t) * 0.18
    mesh.current.rotation.x = t * 0.22
    mesh.current.rotation.y = t * 0.32
  })

  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.18} transparent opacity={0.55} />
    </mesh>
  )
}

function ParticleField() {
  const points = useRef(null)
  const vertices = useMemo(() => {
    const data = new Float32Array(120 * 3)
    for (let i = 0; i < 120; i += 1) {
      const a = Math.sin(i * 12.9898) * 43758.5453
      const b = Math.sin((i + 17) * 78.233) * 24634.6345
      const c = Math.sin((i + 41) * 37.719) * 13542.349
      data[i * 3] = ((a - Math.floor(a)) - 0.5) * 8
      data[i * 3 + 1] = ((b - Math.floor(b)) - 0.5) * 4.5
      data[i * 3 + 2] = ((c - Math.floor(c)) - 0.5) * 3
    }
    return data
  }, [])

  useFrame(({ clock }) => {
    if (!points.current) return
    points.current.rotation.y = clock.getElapsedTime() * 0.035
    points.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.25) * 0.04
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[vertices, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#38bdf8" size={0.025} transparent opacity={0.5} sizeAttenuation />
    </points>
  )
}

function HeroCanvas() {
  return (
    <Canvas className="opacity-80" camera={{ position: [0, 0, 5.2], fov: 46 }} dpr={[1, 1.5]} performance={{ min: 0.7 }}>
      <ambientLight intensity={1.4} />
      <directionalLight position={[4, 5, 4]} intensity={1.2} />
      <ParticleField />
      <FloatingSphere position={[-2.4, 0.8, -0.5]} color="#60a5fa" scale={0.74} speed={0.45} />
      <FloatingSphere position={[2.2, -0.45, -0.7]} color="#a78bfa" scale={0.58} speed={0.56} />
      <FloatingSphere position={[0.9, 1.25, -1.1]} color="#67e8f9" scale={0.32} speed={0.7} />
    </Canvas>
  )
}

function CountUp({ value }) {
  const [count, setCount] = useState("0")

  useEffect(() => {
    const numeric = Number.parseInt(value, 10)
    let frame
    const start = performance.now()
    const suffix = value.replace(String(numeric), "")
    const tick = (now) => {
      const progress = Math.min((now - start) / 1200, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(`${Math.round(numeric * eased)}${suffix}`)
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [value])

  return count
}

function Home() {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const heroX = useTransform(mouseX, [-0.5, 0.5], [-18, 18])
  const heroY = useTransform(mouseY, [-0.5, 0.5], [-12, 12])

  const handleMouseMove = (event) => {
    mouseX.set(event.clientX / window.innerWidth - 0.5)
    mouseY.set(event.clientY / window.innerHeight - 0.5)
  }

  return (
    <div onMouseMove={handleMouseMove} className="relative min-h-screen overflow-x-hidden bg-slate-50 text-slate-950 transition duration-500 dark:bg-slate-950 dark:text-white">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.075)_1px,transparent_1px),linear-gradient(90deg,rgba(124,58,237,0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(circle_at_50%_12%,black,transparent_72%)]" />
        <div className="absolute left-[-12%] top-[-10%] h-[34rem] w-[34rem] rounded-full bg-blue-400/20 blur-3xl" />
        <div className="absolute right-[-10%] top-[12%] h-[30rem] w-[30rem] rounded-full bg-violet-400/20 blur-3xl" />
        <div className="absolute bottom-[-16%] left-[22%] h-[28rem] w-[28rem] rounded-full bg-cyan-300/18 blur-3xl" />
      </div>

      <nav className="sticky top-0 z-50 px-4 py-5 sm:px-6 md:px-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between rounded-[1.7rem] border border-white/70 bg-white/70 px-5 py-3.5 shadow-xl shadow-blue-950/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/70 sm:px-6">
          <Link to="/" className="group flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-violet-500 to-cyan-400 text-white shadow-lg shadow-blue-500/20">
              <Sparkles size={19} />
            </div>
            <div>
              <p className="text-lg font-black tracking-tight sm:text-xl">HireSense AI</p>
              <p className="hidden text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400 sm:block">Talent intelligence</p>
            </div>
          </Link>

          <div className="hidden items-center gap-3 md:flex">
            {["AI Matching", "Analytics", "Proctoring"].map((item) => (
              <a key={item} href={`#${item.toLowerCase().replace(" ", "-")}`} className="rounded-full px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-white hover:text-blue-600 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-cyan-200">
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden rounded-full px-4 py-2 text-sm font-bold text-slate-600 transition hover:bg-white hover:text-blue-600 dark:text-slate-300 dark:hover:bg-white/10 sm:inline-flex">
              Sign In
            </Link>
            <HamburgerMenu />
          </div>
        </div>
      </nav>

      <main>
        <section className="relative min-h-[calc(100vh-88px)] px-4 pb-20 pt-14 sm:px-6 md:px-8 lg:pb-28 lg:pt-20">
          <div className="absolute inset-x-0 top-8 h-[34rem] md:h-[42rem]">
            <HeroCanvas />
          </div>

          <motion.div style={{ x: heroX, y: heroY }} className="pointer-events-none absolute inset-0 mx-auto max-w-7xl">
            {floatingCards.map(({ icon: Icon, label, value, className }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + index * 0.12 }}
                className={`absolute items-center gap-3 rounded-3xl border border-white/70 bg-white/70 px-4 py-3 shadow-2xl shadow-blue-950/10 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/65 ${className}`}
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-violet-500 text-white">
                  <Icon size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">{label}</p>
                  <p className="text-sm font-black text-slate-900 dark:text-white">{value}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center text-center">
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-blue-700 shadow-lg shadow-blue-950/5 backdrop-blur-xl dark:border-cyan-300/20 dark:bg-white/10 dark:text-cyan-200">
              <Sparkles size={15} />
              AI Powered Hiring Revolution
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 34 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.14, duration: 0.7, ease: "easeOut" }}
              className="mt-9 max-w-6xl text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
            >
              <span className="block">Smart Hiring Meets</span>
              <span className="block bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 bg-clip-text text-transparent">AI Intelligence</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.28, duration: 0.65 }}
              className="mt-8 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg md:text-xl md:leading-9 dark:text-slate-300"
            >
              A premium AI job portal for resume intelligence, smart role matching, proctored assessments, interview preparation, and career analytics.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }} className="mt-11 flex w-full flex-col justify-center gap-5 px-2 sm:w-auto sm:flex-row sm:px-0">
              <Link to="/register" className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 via-violet-600 to-cyan-500 px-8 py-[1.125rem] text-base font-black text-white shadow-2xl shadow-blue-500/25 transition hover:-translate-y-1 hover:shadow-cyan-500/25">
                Launch Platform
                <ArrowRight size={18} className="transition group-hover:translate-x-1" />
              </Link>
              <Link to="/login" className="inline-flex items-center justify-center rounded-2xl border border-white/70 bg-white/75 px-8 py-[1.125rem] text-base font-black text-slate-800 shadow-xl shadow-blue-950/5 backdrop-blur-xl transition hover:-translate-y-1 hover:border-blue-200 hover:bg-white dark:border-white/10 dark:bg-white/10 dark:text-white dark:hover:bg-white/15">
                Sign In
              </Link>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.72 }} className="mt-16 grid w-full max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
              {["Resume AI", "Skill Graphs", "Live Matching", "Talent Signals"].map((item) => (
                <div key={item} className="rounded-2xl border border-white/70 bg-white/55 px-4 py-4 text-sm font-bold tracking-wide text-slate-600 shadow-lg shadow-blue-950/5 backdrop-blur-xl dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
                  {item}
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="analytics" className="relative mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 py-14 sm:grid-cols-2 sm:px-6 md:grid-cols-4 md:px-8 lg:gap-6 lg:py-20">
          {stats.map(([value, label], index) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ delay: index * 0.08, duration: 0.55 }}
              whileHover={{ y: -8, rotateX: 4, rotateY: -4 }}
              className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-7 text-center shadow-xl shadow-blue-950/5 backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 sm:p-8"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-violet-500/10 opacity-0 transition group-hover:opacity-100" />
              <h2 className="relative bg-gradient-to-r from-blue-600 to-violet-600 bg-clip-text text-3xl font-black text-transparent sm:text-4xl md:text-5xl">
                <CountUp value={value} />
              </h2>
              <p className="relative mt-3 text-sm font-bold tracking-wide text-slate-500 dark:text-slate-300 sm:text-base">{label}</p>
            </motion.div>
          ))}
        </section>

        <section id="ai-matching" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:px-8 lg:py-24">
          <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-black uppercase tracking-[0.3em] text-blue-600 dark:text-cyan-300">Platform intelligence</p>
            <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight sm:text-5xl">Everything judges expect from a modern AI hiring system.</h2>
          </motion.div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {features.map(({ icon: Icon, title, desc, tone }, index) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.06 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-[1px] shadow-xl shadow-blue-950/5 backdrop-blur-2xl dark:border-white/10 dark:bg-white/10"
              >
                <div className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${tone}`} />
                <div className="relative h-full rounded-3xl p-7 sm:p-8">
                  <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${tone} text-white shadow-lg shadow-blue-500/20 transition group-hover:scale-110`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-8 text-xl font-black tracking-tight">{title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{desc}</p>
                  <div className="mt-7 flex items-center gap-2 text-sm font-black text-blue-600 dark:text-cyan-300">
                    <CheckCircle2 size={16} />
                    AI optimized workflow
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="proctoring" className="px-4 py-16 sm:px-6 md:px-8 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-white/70 bg-white/70 p-7 shadow-2xl shadow-blue-950/10 backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 sm:p-10 lg:p-16"
          >
            <div className="absolute right-[-8rem] top-[-8rem] h-80 w-80 rounded-full bg-violet-400/25 blur-3xl" />
            <div className="absolute bottom-[-8rem] left-[-8rem] h-80 w-80 rounded-full bg-cyan-300/25 blur-3xl" />
            <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-14">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/60 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-blue-700 dark:border-cyan-300/20 dark:bg-white/10 dark:text-cyan-200">
                  <Bot size={15} />
                  Future of smart hiring
                </div>
                <h2 className="mt-7 text-3xl font-black leading-tight tracking-tight sm:text-5xl">Verify skills, surface talent, and connect opportunities with AI precision.</h2>
                <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:leading-8">
                  HireSense AI blends student growth tools with recruiter-grade intelligence, creating a clean end-to-end experience from assessment to placement.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Link to="/register" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-8 py-4 font-black text-white shadow-xl shadow-slate-950/20 transition hover:-translate-y-1 dark:bg-white dark:text-slate-950">
                    Get Started
                    <ArrowRight size={18} />
                  </Link>
                  <Link to="/login" className="inline-flex items-center justify-center rounded-2xl border border-white/70 bg-white/65 px-8 py-4 font-black text-slate-800 transition hover:-translate-y-1 hover:bg-white dark:border-white/10 dark:bg-white/10 dark:text-white">
                    Open Dashboard
                  </Link>
                </div>
              </div>

              <div className="relative min-h-[20rem] overflow-hidden rounded-[1.7rem] border border-white/70 bg-slate-950 p-6 text-white shadow-2xl shadow-blue-950/20 dark:border-white/10 sm:p-7">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(56,189,248,0.14)_1px,transparent_1px),linear-gradient(90deg,rgba(167,139,250,0.12)_1px,transparent_1px)] bg-[size:34px_34px]" />
                <div className="home-wave absolute inset-x-0 top-20 h-24 bg-gradient-to-r from-transparent via-cyan-300/25 to-transparent blur-xl" />
                <div className="relative space-y-5">
                  {[
                    ["Candidate readiness", "92%", GraduationCap],
                    ["Role match confidence", "High", Target],
                    ["Assessment integrity", "Verified", ShieldCheck],
                  ].map(([label, value, Icon], index) => (
                    <motion.div
                      key={label}
                      animate={{ y: [0, -8, 0] }}
                      transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-xl"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/10">
                          <Icon size={18} className="text-cyan-200" />
                        </div>
                        <p className="text-sm font-bold text-slate-200">{label}</p>
                      </div>
                      <p className="text-lg font-black">{value}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 px-4 py-10 text-center text-sm font-semibold tracking-wide text-slate-500 dark:border-white/10 dark:text-slate-400">
        Copyright 2026 HireSense AI. Powered by Artificial Intelligence.
      </footer>
    </div>
  )
}

export default Home
