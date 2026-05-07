import { useState } from "react"
import axios from "axios"
import {
  Brain,
  Map,
  Rocket
} from "lucide-react"

function Roadmap() {

  const [goal, setGoal] = useState("")

  const [result, setResult] = useState("")

  const [loading, setLoading] = useState(false)

  const API_KEY = import.meta.env.VITE_GEMINI_API

  const generateRoadmap = async () => {

    if (!goal) {

      alert("Enter career goal")

      return

    }

    setLoading(true)

    try {

      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`,
        {
          contents: [
            {
              parts: [
                {
                  text: `
                  Create a detailed learning roadmap.

                  Career Goal:
                  ${goal}

                  Include:
                  - beginner to advanced roadmap
                  - technologies to learn
                  - projects to build
                  - interview preparation
                  - certifications
                  - timeline

                  Make response structured and easy to read.
                  `
                }
              ]
            }
          ]
        }
      )

      const aiText =
        response.data.candidates[0].content.parts[0].text

      setResult(aiText)

    } catch (error) {

      console.log(error)

      alert("AI Error")

    }

    setLoading(false)

  }

  return (

    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-6 lg:p-10 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">

        <div className="bg-cyan-600 p-4 rounded-2xl">

          <Map size={35} />

        </div>

        <div>

          <h1 className="text-3xl md:text-5xl font-bold">
            AI Roadmap Generator
          </h1>

          <p className="mt-2 text-slate-400">
            Generate personalized career learning paths
          </p>

        </div>

      </div>

      {/* Input */}
      <div className="mt-10 md:mt-12 bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

        <h2 className="text-2xl md:text-3xl font-bold">
          Enter Career Goal
        </h2>

        <div className="flex flex-col lg:flex-row gap-5 mt-8">

          <input
            type="text"
            placeholder="Example: Full Stack Developer"
            value={goal}
            onChange={(e) => setGoal(e.target.value)}
            className="flex-1 bg-slate-800 p-5 rounded-2xl outline-none"
          />

          <button
            onClick={generateRoadmap}
            className="w-full lg:w-auto bg-cyan-600 hover:bg-cyan-700 px-8 py-5 rounded-2xl flex items-center justify-center gap-3"
          >

            <Rocket />

            {
              loading
                ? "Generating..."
                : "Generate Roadmap"
            }

          </button>

        </div>

      </div>

      {/* AI Result */}
      {
        result && (

          <div className="mt-12 bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">

              <Brain className="text-blue-400" size={35} />

              <h2 className="text-2xl md:text-4xl font-bold">
                AI Generated Roadmap
              </h2>

            </div>

            <div className="mt-8 whitespace-pre-wrap leading-8 text-slate-300 break-words">

              {result}

            </div>

          </div>

        )
      }

      </div>
    </div>
  )
}

export default Roadmap
