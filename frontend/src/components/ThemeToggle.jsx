import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Palette, Check } from "lucide-react"
import { useTheme } from "../context/useTheme"
import { THEMES } from "../context/ThemeContext"

export default function ThemeToggle({ compact = false }) {
  const { theme, setAppTheme } = useTheme()
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false) }
    document.addEventListener("mousedown", handler)
    return () => document.removeEventListener("mousedown", handler)
  }, [])

  const current = THEMES.find((t) => t.id === theme) || THEMES[0]

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        title="Change theme"
        className={`flex items-center gap-2 rounded-xl border transition-all ${
          compact
            ? "p-2 border-white/10 hover:bg-white/5"
            : "px-3 py-2 border-white/10 hover:bg-white/5 text-sm"
        }`}
        style={{ color: "var(--text-muted)" }}
      >
        <Palette size={15} />
        {!compact && <span className="hidden sm:inline text-xs font-medium">{current.label}</span>}
        {/* Color dots */}
        <div className="flex gap-0.5">
          {current.colors.map((c, i) => (
            <div key={i} className="w-2 h-2 rounded-full" style={{ background: c }} />
          ))}
        </div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -6 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute bottom-full mb-2 right-0 w-52 rounded-2xl border overflow-hidden z-50 shadow-2xl"
            style={{
              background: "var(--bg-card)",
              backdropFilter: "blur(20px)",
              borderColor: "var(--border)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <div className="px-3 pt-3 pb-1">
              <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--text-faint)" }}>
                Theme
              </p>
            </div>
            {THEMES.map((t) => (
              <button
                key={t.id}
                onClick={() => { setAppTheme(t.id); setOpen(false) }}
                className="flex items-center gap-3 w-full px-3 py-2.5 transition-colors hover:bg-white/5 text-left"
              >
                {/* Color preview */}
                <div className="flex gap-1 shrink-0">
                  {t.colors.map((c, i) => (
                    <div key={i} className="w-3 h-3 rounded-full border border-white/10" style={{ background: c }} />
                  ))}
                </div>
                <span className="text-sm font-medium flex-1" style={{ color: "var(--text-primary)" }}>
                  {t.label}
                </span>
                {theme === t.id && (
                  <Check size={13} style={{ color: "var(--accent-1)" }} />
                )}
              </button>
            ))}
            <div className="h-2" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
