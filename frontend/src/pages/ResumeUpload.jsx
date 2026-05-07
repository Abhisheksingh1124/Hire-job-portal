import { useState } from "react"
import axios from "axios"
import {
  Upload,
  FileText,
  Brain
} from "lucide-react"

function ResumeUpload() {

  const [file, setFile] = useState(null)

  const [result, setResult] = useState("")

  const [loading, setLoading] = useState(false)

  const handleUpload = async () => {

    if (!file) {

      alert("Upload PDF Resume")

      return

    }

    const formData = new FormData()

    formData.append("resume", file)

    setLoading(true)

    try {

      // Upload PDF
      const response = await axios.post(
        "http://localhost:5000/api/resume/upload",
        formData
      )

      const extractedText =
        response.data.extractedText

      setResult(extractedText)

    } catch (error) {

      console.log(error)

      alert("Upload Error")

    }

    setLoading(false)

  }

  return (

    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-6 lg:p-10 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">

        <div className="bg-blue-600 p-4 rounded-2xl">

          <FileText size={35} />

        </div>

        <div>

          <h1 className="text-3xl md:text-5xl font-bold">
            PDF Resume Analyzer
          </h1>

          <p className="mt-2 text-slate-400">
            Upload resumes and extract skills using AI
          </p>

        </div>

      </div>

      {/* Upload Box */}
      <div className="mt-10 md:mt-12 bg-slate-900 p-5 md:p-10 rounded-3xl responsive-card">

        <div className="flex flex-col sm:flex-row sm:items-center gap-4">

          <Upload className="text-cyan-400" size={35} />

          <h2 className="text-2xl md:text-3xl font-bold">
            Upload Resume PDF
          </h2>

        </div>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setFile(e.target.files[0])}
          className="mt-8"
        />

        <button
          onClick={handleUpload}
          className="w-full sm:w-auto mt-8 bg-cyan-600 hover:bg-cyan-700 px-8 py-4 rounded-2xl flex items-center justify-center gap-3"
        >

          <Brain />

          {
            loading
              ? "Analyzing..."
              : "Upload & Analyze"
          }

        </button>

      </div>

      {/* Result */}
      {
        result && (

          <div className="mt-12 bg-slate-900 p-5 md:p-8 rounded-3xl responsive-card">

            <h2 className="text-2xl md:text-4xl font-bold text-blue-400">
              Extracted Resume Text
            </h2>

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

export default ResumeUpload
