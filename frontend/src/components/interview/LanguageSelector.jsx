import { motion } from "framer-motion"

const languages = ["Java", "Python", "JavaScript", "C", "C++", "React", "Node.js", "MongoDB"]
const difficulties = ["Easy", "Medium", "Hard"]
const categories = ["DSA", "Frontend", "Backend", "Database", "HR", "Aptitude"]

const difficultyColor = {
  Easy: "border-green-500 bg-green-500/10 text-green-400",
  Medium: "border-yellow-500 bg-yellow-500/10 text-yellow-400",
  Hard: "border-red-500 bg-red-500/10 text-red-400",
}

function LanguageSelector({ config, setConfig, onStart, loading }) {
  const ready = config.language && config.difficulty && config.category

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto"
    >
      <h2 className="text-3xl font-bold text-white">Interview Preparation</h2>
      <p className="text-slate-400 mt-1">Select your preferences to generate AI-powered questions</p>

      {/* Language */}
      <div className="mt-8">
        <p className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Technology / Language</p>
        <div className="flex flex-wrap gap-3">
          {languages.map((lang) => (
            <button
              key={lang}
              onClick={() => setConfig({ ...config, language: lang })}
              className={`px-4 py-2 rounded-xl border text-sm font-medium transition ${
                config.language === lang
                  ? "border-blue-500 bg-blue-500/20 text-blue-300"
                  : "border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white"
              }`}
            >
              {lang}
            </button>
          ))}
        </div>
      </div>

      {/* Difficulty */}
      <div className="mt-8">
        <p className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Difficulty</p>
        <div className="flex gap-3">
          {difficulties.map((d) => (
            <button
              key={d}
              onClick={() => setConfig({ ...config, difficulty: d })}
              className={`px-5 py-2 rounded-xl border text-sm font-medium transition ${
                config.difficulty === d
                  ? difficultyColor[d]
                  : "border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      {/* Category */}
      <div className="mt-8">
        <p className="text-sm font-semibold text-slate-300 mb-3 uppercase tracking-wider">Category</p>
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setConfig({ ...config, category: cat })}
              className={`px-4 py-2 rounded-xl border text-sm font-medium transition ${
                config.category === cat
                  ? "border-purple-500 bg-purple-500/20 text-purple-300"
                  : "border-slate-700 text-slate-400 hover:border-slate-500 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Summary */}
      {ready && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 bg-slate-800/50 backdrop-blur border border-slate-700 p-4 rounded-2xl flex flex-wrap gap-3 items-center"
        >
          <span className="text-slate-400 text-sm">Selected:</span>
          <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-lg text-sm">{config.language}</span>
          <span className={`px-3 py-1 rounded-lg text-sm ${difficultyColor[config.difficulty]}`}>{config.difficulty}</span>
          <span className="bg-purple-500/20 text-purple-300 px-3 py-1 rounded-lg text-sm">{config.category}</span>
        </motion.div>
      )}

      <button
        onClick={onStart}
        disabled={!ready || loading}
        className="mt-6 w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:opacity-40 disabled:cursor-not-allowed p-4 rounded-2xl font-semibold text-white transition flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Generating Questions...
          </>
        ) : (
          "🚀 Start Quiz"
        )}
      </button>
    </motion.div>
  )
}

export default LanguageSelector
