import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js"

import {
  Bar,
  Doughnut
} from "react-chartjs-2"

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
)

function Analytics() {

  // Bar Chart
  const barData = {

    labels: [
      "React",
      "Node",
      "Python",
      "AI",
      "MongoDB"
    ],

    datasets: [
      {
        label: "Skill Performance",
        data: [85, 70, 92, 88, 75]
      }
    ]

  }

  // Doughnut Chart
  const doughnutData = {

    labels: [
      "Matched Jobs",
      "Missing Skills",
      "Completed Skills"
    ],

    datasets: [
      {
        data: [65, 20, 15]
      }
    ]

  }

  return (

    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-6 lg:p-10 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div>

        <h1 className="text-3xl md:text-5xl font-bold">
          AI Analytics Dashboard
        </h1>

        <p className="mt-4 text-slate-400 text-lg">
          Visual insights powered by AI
        </p>

      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8 mt-10">

        <div className="bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

          <h2 className="text-4xl md:text-5xl font-bold text-blue-500">
            92%
          </h2>

          <p className="mt-3 text-slate-400">
            ATS Score
          </p>

        </div>

        <div className="bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

          <h2 className="text-4xl md:text-5xl font-bold text-green-500">
            18
          </h2>

          <p className="mt-3 text-slate-400">
            Skills Detected
          </p>

        </div>

        <div className="bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

          <h2 className="text-4xl md:text-5xl font-bold text-purple-500">
            85%
          </h2>

          <p className="mt-3 text-slate-400">
            Job Match
          </p>

        </div>

        <div className="bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

          <h2 className="text-4xl md:text-5xl font-bold text-cyan-500">
            4
          </h2>

          <p className="mt-3 text-slate-400">
            Missing Skills
          </p>

        </div>

      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 mt-12">

        {/* Bar Chart */}
        <div className="bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            Skill Performance
          </h2>

          <div className="h-64 md:h-80">
            <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>

        </div>

        {/* Doughnut Chart */}
        <div className="bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

          <h2 className="text-2xl md:text-3xl font-bold mb-8">
            AI Skill Analysis
          </h2>

          <div className="h-64 md:h-80">
            <Doughnut data={doughnutData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>

        </div>

      </div>

      {/* Insights */}
      <div className="mt-12 bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

        <h2 className="text-2xl md:text-4xl font-bold text-blue-400">
          AI Insights
        </h2>

        <div className="space-y-5 mt-8">

          <div className="bg-slate-800 p-5 rounded-2xl">
            ✅ Strong performance in Python and AI
          </div>

          <div className="bg-slate-800 p-5 rounded-2xl">
            ⚠ Improve Node.js for Full Stack roles
          </div>

          <div className="bg-slate-800 p-5 rounded-2xl">
            🚀 Recommended career path: AI Engineer
          </div>

        </div>

      </div>

      </div>

    </div>

  )
}

export default Analytics
