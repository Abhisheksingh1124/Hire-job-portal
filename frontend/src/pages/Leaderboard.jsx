import {
  Trophy,
  Medal,
  Star,
  Crown
} from "lucide-react"

function Leaderboard() {

  const students = [

    {
      rank: 1,
      name: "Aman Sharma",
      score: 980,
      badge: "AI Master"
    },

    {
      rank: 2,
      name: "Priya Verma",
      score: 920,
      badge: "Full Stack Pro"
    },

    {
      rank: 3,
      name: "Rahul Patil",
      score: 880,
      badge: "Frontend Expert"
    },

    {
      rank: 4,
      name: "Sneha Reddy",
      score: 840,
      badge: "Python Wizard"
    },

    {
      rank: 5,
      name: "Arjun Kumar",
      score: 790,
      badge: "React Ninja"
    }

  ]

  return (

    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-6 lg:p-10 overflow-x-hidden">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4 max-w-7xl mx-auto">

        <div className="bg-yellow-500 p-4 rounded-2xl">

          <Trophy size={35} />

        </div>

        <div>

          <h1 className="text-3xl md:text-5xl font-bold">
            Skill Leaderboard
          </h1>

          <p className="mt-2 text-slate-400">
            Top performing students ranked by AI
          </p>

        </div>

      </div>

      {/* Top Cards */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-8 mt-10 md:mt-12">

        {/* Rank 1 */}
        <div className="bg-gradient-to-br from-yellow-500 to-yellow-700 p-6 md:p-8 rounded-3xl text-black responsive-card">

          <div className="flex justify-between items-center">

            <Crown size={40} />

            <span className="text-4xl font-bold">
              #1
            </span>

          </div>

          <h2 className="text-2xl md:text-4xl font-bold mt-8 md:mt-10">
            Aman Sharma
          </h2>

          <p className="mt-3 text-lg">
            AI Master
          </p>

          <p className="mt-6 md:mt-8 text-4xl md:text-5xl font-bold">
            980
          </p>

        </div>

        {/* Rank 2 */}
        <div className="bg-gradient-to-br from-slate-300 to-slate-500 p-6 md:p-8 rounded-3xl text-black responsive-card">

          <div className="flex justify-between items-center">

            <Medal size={40} />

            <span className="text-4xl font-bold">
              #2
            </span>

          </div>

          <h2 className="text-2xl md:text-4xl font-bold mt-8 md:mt-10">
            Priya Verma
          </h2>

          <p className="mt-3 text-lg">
            Full Stack Pro
          </p>

          <p className="mt-6 md:mt-8 text-4xl md:text-5xl font-bold">
            920
          </p>

        </div>

        {/* Rank 3 */}
        <div className="bg-gradient-to-br from-orange-500 to-orange-700 p-6 md:p-8 rounded-3xl text-black responsive-card">

          <div className="flex justify-between items-center">

            <Star size={40} />

            <span className="text-4xl font-bold">
              #3
            </span>

          </div>

          <h2 className="text-2xl md:text-4xl font-bold mt-8 md:mt-10">
            Rahul Patil
          </h2>

          <p className="mt-3 text-lg">
            Frontend Expert
          </p>

          <p className="mt-6 md:mt-8 text-4xl md:text-5xl font-bold">
            880
          </p>

        </div>

      </div>

      {/* Table */}
      <div className="max-w-7xl mx-auto mt-10 md:mt-14 bg-slate-900 rounded-3xl overflow-hidden border border-slate-800">

        {/* Table Header */}
        <div className="grid grid-cols-[0.7fr_1.2fr_1fr_0.8fr] bg-slate-800 p-4 md:p-6 text-sm md:text-xl font-semibold gap-3">

          <div>Rank</div>

          <div>Name</div>

          <div>Badge</div>

          <div>Score</div>

        </div>

        {/* Students */}
        {
          students.map((student, index) => (

            <div
              key={index}
              className="grid grid-cols-[0.7fr_1.2fr_1fr_0.8fr] gap-3 p-4 md:p-6 border-t border-slate-800 hover:bg-slate-800 transition text-sm md:text-base"
            >

              <div className="font-bold text-yellow-400">
                #{student.rank}
              </div>

              <div>
                {student.name}
              </div>

              <div>
                {student.badge}
              </div>

              <div className="text-cyan-400 font-bold">
                {student.score}
              </div>

            </div>

          ))
        }

      </div>

      {/* AI Insights */}
      <div className="max-w-7xl mx-auto mt-12 bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

        <h2 className="text-2xl md:text-4xl font-bold text-blue-400">
          AI Insights
        </h2>

        <div className="space-y-5 mt-8">

          <div className="bg-slate-800 p-5 rounded-2xl">
            🚀 Students with strong React + AI skills have highest rankings
          </div>

          <div className="bg-slate-800 p-5 rounded-2xl">
            📈 Skill assessment scores improved by 42%
          </div>

          <div className="bg-slate-800 p-5 rounded-2xl">
            🏆 Competitive learning increases engagement
          </div>

        </div>

      </div>

    </div>

  )
}

export default Leaderboard
