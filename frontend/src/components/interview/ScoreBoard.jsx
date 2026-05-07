import { motion } from "framer-motion"
import { CheckCircle, XCircle, RotateCcw, BookOpen } from "lucide-react"

const resources = {
  DSA: ["LeetCode", "GeeksforGeeks", "NeetCode.io"],
  Frontend: ["MDN Web Docs", "Frontend Masters", "CSS-Tricks"],
  Backend: ["Node.js Docs", "Express Guide", "System Design Primer"],
  Database: ["MongoDB University", "SQLZoo", "Use The Index, Luke"],
  HR: ["Glassdoor Interview Tips", "Big Interview", "STAR Method Guide"],
  Aptitude: ["IndiaBix", "PrepInsta", "Quantitative Aptitude by RS Aggarwal"],
}

function ScoreBoard({ questions, selected, config, onRetry }) {
  const score = questions.reduce((acc, q, i) => acc + (selected[i] === q.answer ? 1 : 0), 0)
  const percentage = Math.round((score / questions.length) * 100)
  const wrongQuestions = questions.filter((q, i) => selected[i] !== q.answer)
  const weakTopics = [...new Set(wrongQuestions.map(() => config.category))]

  const grade =
    percentage >= 80 ? { label: "Excellent!", color: "text-green-400", emoji: "🏆" }
    : percentage >= 60 ? { label: "Good Job!", color: "text-blue-400", emoji: "👍" }
    : percentage >= 40 ? { label: "Keep Practicing", color: "text-yellow-400", emoji: "📚" }
    : { label: "Needs Improvement", color: "text-red-400", emoji: "💪" }

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="max-w-3xl mx-auto">

      {/* Score Card */}
      <div className="bg-slate-800/50 backdrop-blur border border-slate-700 p-8 rounded-2xl text-center">
        <p className="text-6xl mb-3">{grade.emoji}</p>
        <h2 className={`text-3xl font-bold ${grade.color}`}>{grade.label}</h2>
        <p className="text-7xl font-bold text-white mt-4">{percentage}%</p>
        <p className="text-slate-400 mt-2">{score} / {questions.length} correct</p>

        <div className="flex justify-center gap-6 mt-6">
          {[
            { label: "Language", value: config.language, color: "text-blue-400" },
            { label: "Difficulty", value: config.difficulty, color: "text-yellow-400" },
            { label: "Category", value: config.category, color: "text-purple-400" },
          ].map((item) => (
            <div key={item.label} className="bg-slate-900 px-4 py-3 rounded-xl">
              <p className={`font-bold ${item.color}`}>{item.value}</p>
              <p className="text-slate-500 text-xs mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* AI Recommendations */}
      {wrongQuestions.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-6 bg-yellow-500/5 border border-yellow-500/20 p-6 rounded-2xl"
        >
          <h3 className="text-lg font-bold text-yellow-400 flex items-center gap-2">
            <BookOpen size={18} /> AI Recommendations
          </h3>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-sm font-semibold text-slate-300 mb-2">Weak Areas</p>
              {weakTopics.map((t) => (
                <span key={t} className="inline-block bg-red-500/10 text-red-400 border border-red-500/20 px-3 py-1 rounded-lg text-sm mr-2 mb-2">
                  {t}
                </span>
              ))}
              <p className="text-slate-400 text-sm mt-2">
                You missed {wrongQuestions.length} question{wrongQuestions.length > 1 ? "s" : ""}. Focus on {config.category} concepts.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-300 mb-2">Recommended Resources</p>
              {(resources[config.category] || []).map((r) => (
                <p key={r} className="text-blue-400 text-sm mb-1">→ {r}</p>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      {/* Answer Review */}
      <div className="mt-6">
        <h3 className="text-xl font-bold text-white mb-4">Answer Review</h3>
        <div className="space-y-4">
          {questions.map((q, i) => {
            const isCorrect = selected[i] === q.answer
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`border p-5 rounded-2xl ${isCorrect ? "border-green-500/30 bg-green-500/5" : "border-red-500/30 bg-red-500/5"}`}
              >
                <div className="flex items-start gap-3">
                  {isCorrect
                    ? <CheckCircle size={20} className="text-green-400 mt-0.5 shrink-0" />
                    : <XCircle size={20} className="text-red-400 mt-0.5 shrink-0" />
                  }
                  <div className="flex-1">
                    <p className="text-white font-medium text-sm">{q.question}</p>
                    {!isCorrect && (
                      <div className="mt-2 space-y-1">
                        <p className="text-red-400 text-xs">Your answer: {selected[i] || "Not answered"}</p>
                        <p className="text-green-400 text-xs">Correct: {q.answer}</p>
                      </div>
                    )}
                    {q.explanation && (
                      <p className="text-slate-400 text-xs mt-2 bg-slate-800/50 p-2 rounded-lg">
                        💡 {q.explanation}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <button
        onClick={onRetry}
        className="mt-8 w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 p-4 rounded-2xl font-semibold text-white transition"
      >
        <RotateCcw size={18} /> Try Another Quiz
      </button>
    </motion.div>
  )
}

export default ScoreBoard
