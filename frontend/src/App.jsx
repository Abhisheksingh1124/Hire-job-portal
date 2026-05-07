import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import ProtectedRoute from "./components/ProtectedRoute"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import RecruiterLogin from "./pages/RecruiterLogin"
import RecruiterRegister from "./pages/RecruiterRegister"
import StudentDashboard from "./pages/StudentDashboard"
import RecruiterDashboard from "./pages/RecruiterDashboard"
import ResumeUpload from "./pages/ResumeUpload"
import JobMatch from "./pages/JobMatch"
import Proctoring from "./pages/Proctoring"
import SkillQuiz from "./pages/SkillQuiz"
import Chatbot from "./pages/Chatbot"
import Analytics from "./pages/Analytics"
import Roadmap from "./pages/Roadmap"
import Leaderboard from "./pages/Leaderboard"

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/recruiter-login" element={<RecruiterLogin />} />
          <Route path="/recruiter-register" element={<RecruiterRegister />} />

          <Route
            path="/student-dashboard"
            element={
              <ProtectedRoute role="student">
                <StudentDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/recruiter-dashboard"
            element={
              <ProtectedRoute role="recruiter">
                <RecruiterDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="/resume" element={<ResumeUpload />} />
          <Route path="/jobmatch" element={<JobMatch />} />
          <Route path="/proctoring" element={<Proctoring />} />
          <Route path="/chatbot" element={<Chatbot />} />
          <Route path="/quiz" element={<SkillQuiz />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App
