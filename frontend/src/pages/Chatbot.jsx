import { useState } from "react"
import axios from "axios"
import { Bot, Send } from "lucide-react"

function Chatbot() {

  const [message, setMessage] = useState("")

  const [chat, setChat] = useState([])

  const [loading, setLoading] = useState(false)

  const API_KEY = import.meta.env.VITE_GEMINI_API

  const sendMessage = async () => {

    if (!message) return

    const userMessage = {
      role: "user",
      text: message
    }

    setChat((prev) => [...prev, userMessage])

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
                  You are an AI career assistant.

                  Help students with:
                  - career guidance
                  - interview preparation
                  - learning roadmap
                  - coding skills
                  - resume improvement

                  User Question:
                  ${message}
                  `
                }
              ]
            }
          ]
        }
      )

      const aiText =
        response.data.candidates[0].content.parts[0].text

      const botMessage = {
        role: "bot",
        text: aiText
      }

      setChat((prev) => [...prev, botMessage])

    } catch (error) {

      console.log(error)

      alert("AI Error")

    }

    setLoading(false)

    setMessage("")

  }

  return (

    <div className="min-h-screen bg-slate-950 text-white flex flex-col overflow-x-hidden">

      {/* Header */}
      <div className="border-b border-slate-800 p-4 md:p-6 flex items-center gap-4">

        <div className="bg-blue-600 p-4 rounded-2xl">

          <Bot size={35} />

        </div>

        <div>

          <h1 className="text-2xl md:text-4xl font-bold">
            AI Career Assistant
          </h1>

          <p className="text-slate-400 mt-1">
            Ask anything about careers, skills, or interviews
          </p>

        </div>

      </div>

      {/* Chat Area */}
      <div className="flex-1 p-4 md:p-8 overflow-y-auto overflow-x-hidden">

        <div className="max-w-4xl mx-auto space-y-6">

          {
            chat.map((msg, index) => (

              <div
                key={index}
                className={`p-4 md:p-5 rounded-3xl max-w-full md:max-w-3xl whitespace-pre-wrap break-words ${
                  msg.role === "user"
                    ? "bg-blue-600 ml-auto"
                    : "bg-slate-800"
                }`}
              >

                {msg.text}

              </div>

            ))
          }

          {
            loading && (

              <div className="bg-slate-800 p-5 rounded-3xl w-fit">

                AI is typing...

              </div>

            )
          }

        </div>

      </div>

      {/* Input */}
      <div className="border-t border-slate-800 p-4 md:p-6">

        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row gap-3 md:gap-4">

          <input
            type="text"
            placeholder="Ask AI anything..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 min-w-0 bg-slate-900 p-4 md:p-5 rounded-2xl outline-none"
          />

          <button
            onClick={sendMessage}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 px-8 py-4 sm:py-0 rounded-2xl flex items-center justify-center gap-3"
          >

            <Send />

            Send

          </button>

        </div>

      </div>

    </div>

  )
}

export default Chatbot
