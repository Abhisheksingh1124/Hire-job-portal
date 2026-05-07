
import axios from "axios"

const API_KEY = import.meta.env.VITE_GEMINI_API

export const analyzeResume = async (resumeText) => {

  const prompt = `
  Analyze this resume.

  Give:
  1. ATS Score
  2. Skills detected
  3. Missing skills
  4. Career suggestions
  5. Best matching jobs

  Resume:
  ${resumeText}
  `

  const response = await axios.post(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${API_KEY}`,
    {
      contents: [
        {
          parts: [
            {
              text: prompt
            }
          ]
        }
      ]
    }
  )

  return response.data
}