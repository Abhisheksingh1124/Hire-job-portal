import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Brain, BarChart2, MessageSquare } from "lucide-react"
import LanguageSelector from "../components/interview/LanguageSelector"
import QuizBoard from "../components/interview/QuizBoard"
import ScoreBoard from "../components/interview/ScoreBoard"
import InterviewStats from "../components/interview/InterviewStats"
import MockInterviewChat from "../components/interview/MockInterviewChat"
import api from "../api"

const tabs = [
  { id: "quiz", label: "Quiz", icon: Brain },
  { id: "stats", label: "Statistics", icon: BarChart2 },
  { id: "mock", label: "Mock Interview", icon: MessageSquare },
]

function InterviewPrep() {
  const [tab, setTab] = useState("quiz")
  const [quizState, setQuizState] = useState("select") // select | quiz | score
  const [config, setConfig] = useState({ language: "", difficulty: "", category: "" })
  const [questions, setQuestions] = useState([])
  const [selected, setSelected] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleStart = async () => {
    setError("")
    setLoading(true)
    try {
      const { data } = await api.post("/interview/generate", config)
      setQuestions(data.questions)
      setSelected(Array(data.questions.length).fill(null))
      setQuizState("quiz")
    } catch {
      setError("Failed to generate questions. Please check your API key or try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (answers) => {
    setSelected(answers)
    setQuizState("score")
    const score = questions.reduce((acc, q, i) => acc + (answers[i] === q.answer ? 1 : 0), 0)
    const wrongQuestions = questions.filter((q, i) => answers[i] !== q.answer)
    const weakTopics = wrongQuestions.length > 0 ? [config.category] : []
    try {
      await api.post("/interview/save-result", {
        ...config,
        score,
        total: questions.length,
        weakTopics,
      })
    } catch {
      // silently fail — stats save is non-critical
    }
  }

  const handleRetry = () => {
    setQuizState("select")
    setQuestions([])
    setSelected([])
    setConfig({ language: "", difficulty: "", category: "" })
  }

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Interview Preparation</h2>
        <p className="text-slate-400">Practice coding interviews, track your progress, and simulate real interviews.</p>
      </div>

      <div className="flex flex-wrap gap-3 mb-8">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => { setTab(id); if (id === "quiz") handleRetry() }}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition ${
              tab === id
                ? "bg-gradient-to-r from-blue-500 via-purple-600 to-cyan-500 text-white shadow-lg shadow-blue-500/15"
                : "bg-slate-900/85 text-slate-400 hover:bg-slate-900 hover:text-white"
            }`}
          >
            <Icon size={16} /> {label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {tab === "quiz" && (
          <motion.div key="quiz" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {error && (
              <div className="mb-6 bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl text-sm">
                {error}
              </div>
            )}
            {quizState === "select" && (
              <LanguageSelector config={config} setConfig={setConfig} onStart={handleStart} loading={loading} />
            )}
            {quizState === "quiz" && (
              <QuizBoard questions={questions} config={config} onSubmit={handleSubmit} />
            )}
            {quizState === "score" && (
              <ScoreBoard questions={questions} selected={selected} config={config} onRetry={handleRetry} />
            )}
          </motion.div>
        )}

        {tab === "stats" && (
          <motion.div key="stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <InterviewStats />
          </motion.div>
        )}

        {tab === "mock" && (
          <motion.div key="mock" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <MockInterviewChat />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default InterviewPrep
