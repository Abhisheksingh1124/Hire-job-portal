import { useState, useRef, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, Bot, User, StopCircle } from "lucide-react"
import api from "../../api"

const languages = ["Java", "Python", "JavaScript", "C++", "React", "Node.js"]

function MockInterviewChat() {
  const [started, setStarted] = useState(false)
  const [language, setLanguage] = useState("JavaScript")
  const [history, setHistory] = useState([])
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [questionCount, setQuestionCount] = useState(0)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [history])

  const sendMessage = async (userText, currentHistory) => {
    setLoading(true)
    try {
      const { data } = await api.post("/interview/mock", {
        language,
        history: currentHistory,
      })
      setHistory((h) => [...h, { role: "ai", text: data.reply }])
      setQuestionCount((c) => c + 1)
    } catch {
      setHistory((h) => [...h, { role: "ai", text: "Sorry, I couldn't generate a question. Please try again." }])
    } finally {
      setLoading(false)
    }
  }

  const handleStart = async () => {
    setStarted(true)
    setHistory([])
    setQuestionCount(0)
    await sendMessage(null, [])
  }

  const handleSend = async () => {
    if (!input.trim() || loading) return
    const userMsg = { role: "user", text: input.trim() }
    const updated = [...history, userMsg]
    setHistory(updated)
    setInput("")
    await sendMessage(input.trim(), updated)
  }

  const handleEnd = () => {
    setStarted(false)
    setHistory([])
    setQuestionCount(0)
  }

  if (!started) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-white">Mock Interview</h2>
        <p className="text-slate-400 mt-1">AI-powered real-time interview simulation</p>

        <div className="mt-8 bg-slate-800/50 border border-slate-700 p-8 rounded-2xl">
          <p className="text-slate-300 font-semibold mb-4">Select Technology</p>
          <div className="flex flex-wrap gap-3 mb-8">
            {languages.map((l) => (
              <button
                key={l}
                onClick={() => setLanguage(l)}
                className={`px-4 py-2 rounded-xl border text-sm font-medium transition ${
                  language === l
                    ? "border-blue-500 bg-blue-500/20 text-blue-300"
                    : "border-slate-700 text-slate-400 hover:border-slate-500"
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          <div className="bg-slate-900/50 p-4 rounded-xl mb-6 text-sm text-slate-400 space-y-1">
            <p>🤖 AI will ask you interview questions one by one</p>
            <p>💬 Answer naturally — AI adapts follow-up questions</p>
            <p>⏱️ No time limit — take your time to think</p>
          </div>

          <button
            onClick={handleStart}
            className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 p-4 rounded-2xl font-semibold text-white transition"
          >
            🎤 Start Mock Interview
          </button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-2xl mx-auto flex flex-col min-h-96">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Bot size={20} className="text-blue-400" /> Mock Interview — {language}
          </h2>
          <p className="text-slate-500 text-xs mt-0.5">{questionCount} questions asked</p>
        </div>
        <button
          onClick={handleEnd}
          className="flex items-center gap-2 px-4 py-2 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition text-sm"
        >
          <StopCircle size={16} /> End Interview
        </button>
      </div>

      {/* Chat */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1">
        <AnimatePresence>
          {history.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === "ai" ? "bg-blue-600" : "bg-purple-600"
              }`}>
                {msg.role === "ai" ? <Bot size={16} /> : <User size={16} />}
              </div>
              <div className={`max-w-sm sm:max-w-md p-4 rounded-2xl text-sm leading-relaxed break-words ${
                msg.role === "ai"
                  ? "bg-slate-800 border border-slate-700 text-slate-200 rounded-tl-none"
                  : "bg-blue-600/20 border border-blue-500/30 text-blue-100 rounded-tr-none"
              }`}>
                {msg.text}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loading && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shrink-0">
              <Bot size={16} />
            </div>
            <div className="bg-slate-800 border border-slate-700 p-4 rounded-2xl rounded-tl-none">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="mt-4 flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type your answer..."
          disabled={loading}
          className="flex-1 bg-slate-800 border border-slate-700 text-white p-4 rounded-2xl outline-none focus:border-blue-500 transition text-sm disabled:opacity-50"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim() || loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:opacity-40 p-4 rounded-2xl transition"
        >
          <Send size={18} />
        </button>
      </div>
    </motion.div>
  )
}

export default MockInterviewChat
