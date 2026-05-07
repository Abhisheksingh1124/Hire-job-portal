import {
  Briefcase,
  Brain,
  TrendingUp,
  BookOpen
} from "lucide-react"

function JobMatch() {
  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-6 lg:p-10 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div>

        <h1 className="text-3xl md:text-5xl font-bold">
          AI Job Matching
        </h1>

        <p className="mt-4 text-slate-400 text-lg">
          AI analyzes your skills and finds the best career opportunities
        </p>

      </div>

      {/* Search */}
      <div className="mt-10 bg-slate-900 p-5 md:p-8 rounded-3xl border border-slate-800 responsive-card">

        <h2 className="text-2xl font-bold">
          Search Your Dream Role
        </h2>

        <div className="flex flex-col md:flex-row gap-4 mt-6">

          <input
            type="text"
            placeholder="Enter skills (React, Node.js, Python)"
            className="flex-1 p-4 rounded-2xl bg-slate-800 outline-none"
          />

          <button className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 px-8 py-4 rounded-2xl">
            Analyze
          </button>

        </div>

      </div>

      {/* AI Match Results */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 mt-12">

        {/* Match Card */}
        <div className="bg-slate-900 p-5 md:p-8 rounded-3xl border border-slate-800 responsive-card">

          <div className="flex items-center gap-4 min-w-0">

            <div className="bg-blue-600 p-4 rounded-2xl">
              <Briefcase />
            </div>

            <div className="min-w-0">

              <h2 className="text-2xl md:text-3xl font-bold break-words">
                Frontend Developer
              </h2>

              <p className="text-slate-400 mt-1">
                85% Match
              </p>

            </div>

          </div>

          <div className="mt-8">

            <h3 className="text-xl font-semibold">
              Missing Skills
            </h3>

            <div className="flex gap-3 mt-4 flex-wrap">

              <span className="bg-slate-800 px-4 py-2 rounded-xl">
                TypeScript
              </span>

              <span className="bg-slate-800 px-4 py-2 rounded-xl">
                Next.js
              </span>

            </div>

          </div>

        </div>

        {/* AI Recommendation */}
        <div className="bg-slate-900 p-5 md:p-8 rounded-3xl border border-slate-800 responsive-card">

          <div className="flex items-center gap-4 min-w-0">

            <div className="bg-purple-600 p-4 rounded-2xl">
              <Brain />
            </div>

            <div className="min-w-0">

              <h2 className="text-2xl md:text-3xl font-bold break-words">
                AI Recommendation
              </h2>

              <p className="text-slate-400 mt-1">
                Personalized career insights
              </p>

            </div>

          </div>

          <div className="mt-8 space-y-4">

            <div className="bg-slate-800 p-4 rounded-2xl">
              Learn TypeScript for better frontend opportunities
            </div>

            <div className="bg-slate-800 p-4 rounded-2xl">
              Build 2 React projects to improve your portfolio
            </div>

            <div className="bg-slate-800 p-4 rounded-2xl">
              Practice DSA to improve interview performance
            </div>

          </div>

        </div>

      </div>

      {/* Career Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 mt-12">

        <div className="bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

          <div className="flex items-center gap-4 min-w-0">

            <TrendingUp className="text-green-500" />

            <h2 className="text-2xl font-bold">
              Career Growth
            </h2>

          </div>

          <p className="mt-6 text-4xl md:text-5xl font-bold text-green-500">
            +78%
          </p>

          <p className="mt-3 text-slate-400">
            Improved job readiness
          </p>

        </div>

        <div className="bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

          <div className="flex items-center gap-4 min-w-0">

            <BookOpen className="text-cyan-500" />

            <h2 className="text-2xl font-bold">
              Courses Suggested
            </h2>

          </div>

          <p className="mt-6 text-4xl md:text-5xl font-bold text-cyan-500">
            12
          </p>

          <p className="mt-3 text-slate-400">
            Personalized recommendations
          </p>

        </div>

        <div className="bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

          <div className="flex items-center gap-4 min-w-0">

            <Brain className="text-purple-500" />

            <h2 className="text-2xl font-bold">
              AI Confidence
            </h2>

          </div>

          <p className="mt-6 text-4xl md:text-5xl font-bold text-purple-500">
            91%
          </p>

          <p className="mt-3 text-slate-400">
            Match prediction accuracy
          </p>

        </div>

      </div>

      </div>

    </div>
  )
}

export default JobMatch
