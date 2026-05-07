import {
  Briefcase,
  Users,
  Star,
  Search
} from "lucide-react"

function Recruiter() {

  const candidates = [

    {
      name: "Aman Sharma",
      role: "Frontend Developer",
      match: "92%",
      skills: ["React", "JavaScript", "Tailwind"]
    },

    {
      name: "Priya Verma",
      role: "Full Stack Developer",
      match: "88%",
      skills: ["Node.js", "MongoDB", "React"]
    },

    {
      name: "Rahul Patil",
      role: "AI Engineer",
      match: "84%",
      skills: ["Python", "TensorFlow", "ML"]
    }

  ]

  return (

    <div className="min-h-screen bg-slate-950 text-white flex flex-col md:flex-row overflow-x-hidden">

      {/* Sidebar */}
      <div className="w-full md:w-64 bg-slate-900 border-b md:border-b-0 md:border-r border-slate-800 p-4 md:p-6">

        <h1 className="text-2xl md:text-3xl font-bold text-blue-500">
          Recruiter Panel
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-3 md:gap-4 mt-6 md:mt-10">

          <button className="w-full bg-blue-600 p-4 rounded-2xl flex items-center gap-3">

            <Briefcase />

            Job Posts

          </button>

          <button className="w-full hover:bg-slate-800 p-4 rounded-2xl flex items-center gap-3 transition">

            <Users />

            Candidates

          </button>

          <button className="w-full hover:bg-slate-800 p-4 rounded-2xl flex items-center gap-3 transition">

            <Star />

            Shortlisted

          </button>

        </div>

      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0 p-4 sm:p-6 lg:p-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">

          <div>

            <h1 className="text-3xl md:text-5xl font-bold">
              Recruiter Dashboard
            </h1>

            <p className="mt-3 text-slate-400">
              AI-powered candidate discovery
            </p>

          </div>

          <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 px-6 py-4 rounded-2xl">

            + Post Job

          </button>

        </div>

        {/* Search */}
        <div className="mt-10 bg-slate-900 p-4 md:p-6 rounded-3xl flex items-center gap-4 responsive-card">

          <Search className="text-slate-400" />

          <input
            type="text"
            placeholder="Search candidates by skills..."
            className="bg-transparent outline-none flex-1"
          />

        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">

          <div className="bg-slate-900 p-6 md:p-8 rounded-3xl responsive-card">

            <h2 className="text-4xl md:text-5xl font-bold text-blue-500">
              120
            </h2>

            <p className="mt-3 text-slate-400">
              Total Candidates
            </p>

          </div>

          <div className="bg-slate-900 p-6 md:p-8 rounded-3xl responsive-card">

            <h2 className="text-4xl md:text-5xl font-bold text-purple-500">
              24
            </h2>

            <p className="mt-3 text-slate-400">
              Active Jobs
            </p>

          </div>

          <div className="bg-slate-900 p-6 md:p-8 rounded-3xl responsive-card">

            <h2 className="text-4xl md:text-5xl font-bold text-cyan-500">
              89%
            </h2>

            <p className="mt-3 text-slate-400">
              AI Match Accuracy
            </p>

          </div>

        </div>

        {/* Candidates */}
        <div className="mt-12">

          <h2 className="text-2xl md:text-4xl font-bold">
            Recommended Candidates
          </h2>

          <div className="space-y-6 mt-8">

            {
              candidates.map((candidate, index) => (

                <div
                  key={index}
                  className="bg-slate-900 p-5 md:p-8 rounded-3xl border border-slate-800 flex flex-col lg:flex-row justify-between gap-6 lg:gap-8 responsive-card"
                >

                  <div>

                    <h3 className="text-xl md:text-3xl font-bold">

                      {candidate.name}

                    </h3>

                    <p className="mt-2 text-slate-400">

                      {candidate.role}

                    </p>

                    <div className="flex gap-3 mt-5 flex-wrap">

                      {
                        candidate.skills.map((skill, i) => (

                          <span
                            key={i}
                            className="bg-slate-800 px-4 py-2 rounded-xl"
                          >

                            {skill}

                          </span>

                        ))
                      }

                    </div>

                  </div>

                  <div className="flex flex-col items-start lg:items-end justify-between">

                    <div className="text-4xl md:text-5xl font-bold text-green-500">

                      {candidate.match}

                    </div>

                    <button className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-2xl mt-6 lg:mt-0">

                      View Profile

                    </button>

                  </div>

                </div>

              ))
            }

          </div>

        </div>

      </div>

    </div>

  )
}

export default Recruiter
