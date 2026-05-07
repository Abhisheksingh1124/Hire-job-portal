import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, Clock } from "lucide-react"

function QuizBoard({ questions, config, onSubmit }) {
  const [current, setCurrent] = useState(0)
  const [selected, setSelected] = useState(Array(questions.length).fill(null))
  const [timeLeft, setTimeLeft] = useState(30)

  const handleSubmit = useCallback(() => {
    onSubmit(selected)
  }, [selected, onSubmit])

  useEffect(() => {
    setTimeLeft(30)
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timer)
          if (current < questions.length - 1) {
            setCurrent((c) => c + 1)
          } else {
            handleSubmit()
          }
          return 30
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [current, questions.length, handleSubmit])

  const q = questions[current]
  const progress = ((current + 1) / questions.length) * 100
  const timerColor = timeLeft <= 10 ? "text-red-400" : timeLeft <= 20 ? "text-yellow-400" : "text-green-400"
  const timerBg = timeLeft <= 10 ? "bg-red-500" : timeLeft <= 20 ? "bg-yellow-500" : "bg-green-500"

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-3xl mx-auto">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-slate-400 text-sm">{config.language} · {config.difficulty} · {config.category}</p>
          <p className="text-white font-semibold mt-1">Question {current + 1} of {questions.length}</p>
        </div>
        <div className={`flex items-center gap-2 ${timerColor} font-bold text-xl`}>
          <Clock size={20} />
          {timeLeft}s
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-slate-800 rounded-full mb-8">
        <motion.div
          className="h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Timer bar */}
      <div className="h-1 bg-slate-800 rounded-full mb-6">
        <motion.div
          className={`h-1 ${timerBg} rounded-full`}
          animate={{ width: `${(timeLeft / 30) * 100}%` }}
          transition={{ duration: 1 }}
        />
      </div>

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
          className="bg-slate-800/50 backdrop-blur border border-slate-700 p-6 rounded-2xl"
        >
          <p className="text-white text-lg font-semibold leading-relaxed">{q.question}</p>

          <div className="mt-6 space-y-3">
            {q.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => {
                  const updated = [...selected]
                  updated[current] = opt
                  setSelected(updated)
                }}
                className={`w-full text-left p-4 rounded-xl border transition text-sm ${
                  selected[current] === opt
                    ? "border-blue-500 bg-blue-500/20 text-blue-200"
                    : "border-slate-700 text-slate-300 hover:border-slate-500 hover:bg-slate-700/50"
                }`}
              >
                <span className="font-bold mr-3 text-slate-500">{String.fromCharCode(65 + i)}.</span>
                {opt}
              </button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between items-center mt-6">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white disabled:opacity-30 transition text-sm"
        >
          <ChevronLeft size={16} /> Previous
        </button>

        <div className="flex gap-1">
          {questions.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-7 h-7 rounded-lg text-xs font-bold transition ${
                i === current
                  ? "bg-blue-600 text-white"
                  : selected[i]
                  ? "bg-green-600/40 text-green-300"
                  : "bg-slate-800 text-slate-500"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

        {current < questions.length - 1 ? (
          <button
            onClick={() => setCurrent((c) => c + 1)}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white transition text-sm"
          >
            Next <ChevronRight size={16} />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold transition text-sm"
          >
            Submit Quiz ✓
          </button>
        )}
      </div>
    </motion.div>
  )
}

export default QuizBoard
