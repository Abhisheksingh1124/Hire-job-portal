import {
  Briefcase,
  FileText,
  Brain,
  ShieldCheck,
  BookOpen,
  User
} from "lucide-react"

function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col md:flex-row overflow-x-hidden">

      {/* Sidebar */}
      <div className="w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 p-4 md:p-6">

        <h1 className="text-2xl md:text-3xl font-bold text-blue-500">
          HireSense
        </h1>

        <div className="mt-6 md:mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-3 md:gap-4">

          <button className="flex items-center gap-3 w-full bg-blue-600 p-4 rounded-2xl">
            <User />
            Dashboard
          </button>

          <button className="flex items-center gap-3 w-full hover:bg-slate-800 p-4 rounded-2xl transition">
            <Briefcase />
            Job Matches
          </button>

          <button className="flex items-center gap-3 w-full hover:bg-slate-800 p-4 rounded-2xl transition">
            <FileText />
            Resume Analyzer
          </button>

          <button className="flex items-center gap-3 w-full hover:bg-slate-800 p-4 rounded-2xl transition">
            <Brain />
            Skill Assessment
          </button>

          <button className="flex items-center gap-3 w-full hover:bg-slate-800 p-4 rounded-2xl transition">
            <ShieldCheck />
            AI Proctoring
          </button>

          <button className="flex items-center gap-3 w-full hover:bg-slate-800 p-4 rounded-2xl transition">
            <BookOpen />
            Learning Paths
          </button>

        </div>

      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-10">

        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-5">

          <div>
            <h1 className="text-3xl md:text-5xl font-bold">
              Welcome Back 👋
            </h1>

            <p className="mt-2 text-slate-400">
              AI-powered career insights and job matching
            </p>
          </div>

          <div className="bg-slate-900 px-5 md:px-6 py-4 rounded-2xl responsive-card">
            <h2 className="text-xl font-bold">
              Profile Score
            </h2>

            <p className="text-3xl text-blue-500 mt-2">
              85%
            </p>
          </div>

        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">

          <div className="bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-800 responsive-card">

            <h2 className="text-4xl font-bold text-blue-500">
              12
            </h2>

            <p className="mt-3 text-slate-400">
              Skills Completed
            </p>

          </div>

          <div className="bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-800 responsive-card">

            <h2 className="text-4xl font-bold text-purple-500">
              4
            </h2>

            <p className="mt-3 text-slate-400">
              Recommended Jobs
            </p>

          </div>

          <div className="bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-800 responsive-card">

            <h2 className="text-4xl font-bold text-cyan-500">
              92%
            </h2>

            <p className="mt-3 text-slate-400">
              ATS Resume Score
            </p>

          </div>

        </div>

        {/* AI Suggestions */}
        <div className="mt-12 bg-slate-900 p-6 md:p-8 rounded-3xl border border-slate-800 responsive-card">

          <h2 className="text-3xl font-bold text-blue-400">
            AI Career Suggestions
          </h2>

          <div className="mt-6 space-y-4">

            <div className="bg-slate-800 p-5 rounded-2xl">
              <h3 className="text-xl font-semibold">
                Frontend Developer → 85% Match
              </h3>

              <p className="mt-2 text-slate-400">
                Missing Skills: TypeScript, Next.js
              </p>
            </div>

            <div className="bg-slate-800 p-5 rounded-2xl">
              <h3 className="text-xl font-semibold">
                Full Stack Developer → 72% Match
              </h3>

              <p className="mt-2 text-slate-400">
                Missing Skills: Node.js, MongoDB
              </p>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}

export default Dashboard
