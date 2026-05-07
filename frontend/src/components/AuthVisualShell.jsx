import { useMemo, useRef } from "react"
import { Link } from "react-router-dom"
import { motion, useMotionValue, useTransform } from "framer-motion"
import { Canvas, useFrame } from "@react-three/fiber"
import {
  BarChart3,
  Briefcase,
  FileText,
  GraduationCap,
  Network,
  Sparkles,
  Target,
} from "lucide-react"

function FloatingSphere({ position, color, scale = 1, speed = 0.45 }) {
  const mesh = useRef(null)

  useFrame(({ clock }) => {
    if (!mesh.current) return
    const t = clock.getElapsedTime() * speed
    mesh.current.position.y = position[1] + Math.sin(t) * 0.14
    mesh.current.rotation.x = t * 0.18
    mesh.current.rotation.y = t * 0.28
  })

  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <sphereGeometry args={[1, 28, 28]} />
      <meshStandardMaterial color={color} roughness={0.38} metalness={0.16} transparent opacity={0.58} />
    </mesh>
  )
}

function AuthParticles() {
  const points = useRef(null)
  const vertices = useMemo(() => {
    const data = new Float32Array(82 * 3)
    for (let i = 0; i < 82; i += 1) {
      const a = Math.sin(i * 19.17) * 32145.456
      const b = Math.sin((i + 13) * 51.91) * 19283.761
      const c = Math.sin((i + 29) * 27.31) * 28491.183
      data[i * 3] = ((a - Math.floor(a)) - 0.5) * 6.2
      data[i * 3 + 1] = ((b - Math.floor(b)) - 0.5) * 4.2
      data[i * 3 + 2] = ((c - Math.floor(c)) - 0.5) * 2.6
    }
    return data
  }, [])

  useFrame(({ clock }) => {
    if (!points.current) return
    points.current.rotation.y = clock.getElapsedTime() * 0.04
  })

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[vertices, 3]} />
      </bufferGeometry>
      <pointsMaterial color="#38bdf8" size={0.027} transparent opacity={0.48} sizeAttenuation />
    </points>
  )
}

function AuthCanvas() {
  return (
    <Canvas camera={{ position: [0, 0, 5.2], fov: 48 }} dpr={[1, 1.35]} performance={{ min: 0.75 }}>
      <ambientLight intensity={1.45} />
      <directionalLight position={[3, 4, 4]} intensity={1.15} />
      <AuthParticles />
      <FloatingSphere position={[-1.8, 0.65, -0.6]} color="#60a5fa" scale={0.62} />
      <FloatingSphere position={[1.55, -0.32, -0.8]} color="#a78bfa" scale={0.46} speed={0.58} />
      <FloatingSphere position={[0.35, 1.12, -1.1]} color="#67e8f9" scale={0.28} speed={0.72} />
    </Canvas>
  )
}

const visualCards = [
  { icon: FileText, label: "Resume AI", value: "94%", x: "left-[7%]", y: "top-[22%]" },
  { icon: Network, label: "Skill graph", value: "+18", x: "right-[8%]", y: "top-[30%]" },
  { icon: Briefcase, label: "Job match", value: "Live", x: "left-[12%]", y: "bottom-[24%]" },
  { icon: BarChart3, label: "Readiness", value: "High", x: "right-[12%]", y: "bottom-[18%]" },
]

function AuthVisual({ eyebrow, title, description, variant = "student" }) {
  const flow = variant === "recruiter"
    ? [
        ["Talent pool scanned", "2.4K profiles", Target],
        ["AI shortlist prepared", "38 candidates", Briefcase],
        ["Hiring signal", "Ready", BarChart3],
      ]
    : [
        ["Career profile built", "82% complete", GraduationCap],
        ["Resume intelligence", "ATS ready", FileText],
        ["Opportunity signal", "Rising", Target],
      ]

  return (
    <div className="relative hidden min-h-[44rem] overflow-hidden rounded-[2rem] border border-white/70 bg-white/55 p-10 shadow-2xl shadow-blue-950/10 backdrop-blur-2xl dark:border-white/10 dark:bg-white/10 xl:p-12 lg:block">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.09)_1px,transparent_1px),linear-gradient(90deg,rgba(124,58,237,0.08)_1px,transparent_1px)] bg-[size:42px_42px] [mask-image:radial-gradient(circle_at_50%_34%,black,transparent_76%)]" />
      <div className="absolute inset-0">
        <AuthCanvas />
      </div>

      {visualCards.map(({ icon: Icon, label, value, x, y }, index) => (
        <motion.div
          key={label}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 + index * 0.11 }}
          className={`absolute ${x} ${y} flex items-center gap-3 rounded-3xl border border-white/70 bg-white/70 px-4 py-3 shadow-2xl shadow-blue-950/10 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/55`}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-violet-500 to-cyan-400 text-white">
            <Icon size={18} />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{label}</p>
            <p className="text-sm font-black text-slate-900 dark:text-white">{value}</p>
          </div>
        </motion.div>
      ))}

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <Link to="/" className="inline-flex items-center gap-3 rounded-full border border-white/70 bg-white/65 px-4 py-2 text-sm font-black text-slate-800 shadow-lg shadow-blue-950/5 backdrop-blur-xl transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10 dark:text-white">
            <Sparkles size={16} className="text-blue-600 dark:text-cyan-300" />
            HireSense AI
          </Link>
        </div>

        <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.14 }} className="max-w-xl">
          <p className="text-sm font-black uppercase tracking-[0.3em] text-blue-600 dark:text-cyan-300">{eyebrow}</p>
          <h1 className="mt-6 text-5xl font-black leading-tight tracking-tight">
            <span className="bg-gradient-to-r from-slate-950 via-blue-700 to-violet-700 bg-clip-text text-transparent dark:from-white dark:via-cyan-100 dark:to-violet-200">
              {title}
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 dark:text-slate-300">{description}</p>
        </motion.div>

        <div className="relative z-10 space-y-4">
          {flow.map(([label, value, Icon], index) => (
            <motion.div
              key={label}
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4 + index, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center justify-between gap-4 rounded-2xl border border-white/70 bg-white/65 p-5 shadow-lg shadow-blue-950/5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/45"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/15 to-violet-500/15 text-blue-600 dark:text-cyan-200">
                  <Icon size={18} />
                </div>
                <p className="text-sm font-bold text-slate-700 dark:text-slate-200">{label}</p>
              </div>
              <p className="text-sm font-black text-slate-950 dark:text-white">{value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

function AuthVisualShell({ children, eyebrow, title, description, variant }) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const lightX = useTransform(mouseX, [-0.5, 0.5], ["35%", "65%"])
  const lightY = useTransform(mouseY, [-0.5, 0.5], ["18%", "42%"])

  const handleMouseMove = (event) => {
    mouseX.set(event.clientX / window.innerWidth - 0.5)
    mouseY.set(event.clientY / window.innerHeight - 0.5)
  }

  return (
    <div onMouseMove={handleMouseMove} className="relative min-h-screen overflow-x-hidden bg-slate-50 px-4 py-8 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-6 md:px-8 lg:px-10">
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.075)_1px,transparent_1px),linear-gradient(90deg,rgba(124,58,237,0.07)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(circle_at_50%_12%,black,transparent_72%)]" />
        <motion.div style={{ left: lightX, top: lightY }} className="absolute h-[26rem] w-[26rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/20 blur-3xl" />
        <div className="absolute left-[-10%] top-[-10%] h-[34rem] w-[34rem] rounded-full bg-blue-400/20 blur-3xl" />
        <div className="absolute bottom-[-16%] right-[-10%] h-[32rem] w-[32rem] rounded-full bg-violet-400/20 blur-3xl" />
      </div>

      <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-8 lg:grid-cols-[1.05fr_0.95fr] xl:gap-10">
        <AuthVisual eyebrow={eyebrow} title={title} description={description} variant={variant} />
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center py-10 lg:min-h-0 lg:py-0">
          {children}
        </div>
      </div>
    </div>
  )
}

export default AuthVisualShell
