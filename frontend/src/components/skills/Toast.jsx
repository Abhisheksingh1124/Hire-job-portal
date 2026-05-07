import { useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle, XCircle, Info, X } from "lucide-react"

const icons = {
  success: <CheckCircle size={16} className="text-green-400" />,
  error:   <XCircle    size={16} className="text-red-400"   />,
  info:    <Info       size={16} className="text-blue-400"  />,
}

const colors = {
  success: "border-green-500/30 bg-green-500/10",
  error:   "border-red-500/30   bg-red-500/10",
  info:    "border-blue-500/30  bg-blue-500/10",
}

export function Toast({ toasts, remove }) {
  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0,  scale: 1   }}
            exit={{    opacity: 0, x: 60, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl border backdrop-blur shadow-xl w-full sm:w-auto sm:min-w-56 max-w-full ${colors[t.type] || colors.info}`}
          >
            {icons[t.type] || icons.info}
            <p className="text-white text-sm font-medium flex-1">{t.message}</p>
            <button onClick={() => remove(t.id)} className="text-slate-500 hover:text-white transition">
              <X size={14} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

// Hook
let _id = 0
export function useToast() {
  const [toasts, setToasts] = [
    ...(typeof window !== "undefined" ? [] : []),
  ]

  // We'll manage state in the parent; just export the adder factory
  return null
}
