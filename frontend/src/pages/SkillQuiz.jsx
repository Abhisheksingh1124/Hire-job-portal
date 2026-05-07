import { useState } from "react"
import {
  Brain,
  CheckCircle,
  Trophy
} from "lucide-react"

function SkillQuiz() {

  const questions = [

    {
      question: "What is React?",
      options: [
        "Database",
        "Library",
        "Programming Language",
        "Server"
      ],
      answer: "Library"
    },

    {
      question: "Which hook is used for state?",
      options: [
        "useFetch",
        "useState",
        "useRouter",
        "useNode"
      ],
      answer: "useState"
    },

    {
      question: "Which company developed React?",
      options: [
        "Google",
        "Facebook",
        "Amazon",
        "Microsoft"
      ],
      answer: "Facebook"
    }

  ]

  const [currentQuestion, setCurrentQuestion] = useState(0)

  const [score, setScore] = useState(0)

  const [finished, setFinished] = useState(false)

  const handleAnswer = (option) => {

    if (
      option === questions[currentQuestion].answer
    ) {

      setScore(score + 1)

    }

    const nextQuestion = currentQuestion + 1

    if (nextQuestion < questions.length) {

      setCurrentQuestion(nextQuestion)

    } else {

      setFinished(true)

    }

  }

  return (

    <div className="min-h-screen bg-slate-950 text-white p-4 sm:p-6 lg:p-10 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">

        <div className="bg-purple-600 p-4 rounded-2xl">

          <Brain size={35} />

        </div>

        <div>

          <h1 className="text-3xl md:text-5xl font-bold">
            AI Skill Assessment
          </h1>

          <p className="mt-2 text-slate-400">
            Evaluate technical skills intelligently
          </p>

        </div>

      </div>

      {/* Quiz Box */}
      <div className="max-w-3xl mx-auto mt-16">

        <div className="bg-slate-900 p-5 md:p-10 rounded-3xl border border-slate-800 responsive-card">

          {
            finished ? (

              <div className="text-center">

                <div className="flex justify-center">

                  <div className="bg-yellow-500 p-5 rounded-full">

                    <Trophy size={50} />

                  </div>

                </div>

                <h2 className="text-3xl md:text-5xl font-bold mt-8">
                  Quiz Completed
                </h2>

                <p className="mt-6 text-2xl md:text-3xl text-blue-400">

                  Score: {score} / {questions.length}

                </p>

                <div className="mt-10 bg-slate-800 p-6 rounded-2xl">

                  {
                    score >= 2
                      ? "✅ Strong React Knowledge"
                      : "⚠ Needs Improvement"
                  }

                </div>

              </div>

            ) : (

              <div>

                {/* Progress */}
                <div className="flex justify-between gap-4 mb-8">

                  <p className="text-slate-400">

                    Question {currentQuestion + 1}
                    / {questions.length}

                  </p>

                  <CheckCircle className="text-green-500" />

                </div>

                {/* Question */}
                <h2 className="text-2xl md:text-4xl font-bold leading-snug break-words">

                  {
                    questions[currentQuestion].question
                  }

                </h2>

                {/* Options */}
                <div className="mt-10 space-y-5">

                  {
                    questions[currentQuestion].options.map(
                      (option, index) => (

                        <button
                          key={index}
                          onClick={() => handleAnswer(option)}
                          className="w-full bg-slate-800 hover:bg-blue-600 transition p-5 rounded-2xl text-left text-lg"
                        >

                          {option}

                        </button>

                      )
                    )
                  }

                </div>

              </div>

            )
          }

        </div>

      </div>
      </div>

    </div>
  )
}

export default SkillQuiz
