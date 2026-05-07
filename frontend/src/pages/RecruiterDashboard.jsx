import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import {
  Briefcase, Users, Star, BarChart2,
  LogOut, Plus,
  Eye, CheckCircle, XCircle, Trash2,
  RefreshCw,
  Menu, X
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import api from "../api"
import ThemeToggle from "../components/ThemeToggle"


const navItems = [
  { icon: BarChart2, label: "Overview", id: "overview" },
  { icon: Briefcase, label: "Post a Job", id: "post" },
  { icon: Briefcase, label: "My Jobs", id: "jobs" },
  { icon: Users, label: "Candidates", id: "candidates" },
  { icon: Star, label: "Shortlisted", id: "shortlisted" },
]

const candidates = [
  { name: "Aman Sharma", role: "Frontend Developer", match: 92, skills: ["React", "JavaScript", "Tailwind"], shortlisted: false },
  { name: "Priya Verma", role: "Full Stack Developer", match: 88, skills: ["Node.js", "MongoDB", "React"], shortlisted: true },
  { name: "Rahul Patil", role: "AI Engineer", match: 84, skills: ["Python", "TensorFlow", "ML"], shortlisted: false },
  { name: "Sneha Iyer", role: "Backend Developer", match: 79, skills: ["Java", "Spring Boot", "SQL"], shortlisted: false },
]

const postedJobs = [
  { title: "Frontend Developer", applicants: 24, status: "Active", posted: "2 days ago" },
  { title: "Backend Engineer", applicants: 18, status: "Active", posted: "5 days ago" },
  { title: "ML Engineer", applicants: 9, status: "Closed", posted: "2 weeks ago" },
]

function RecruiterDashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [active, setActive] = useState("overview")
  const [search, setSearch] = useState("")
  const [jobForm, setJobForm] = useState({ title: "", company: "", description: "", skills: "", location: "" })
  const [sidebarOpen, setSidebarOpen] = useState(false)


  const [jobPosted, setJobPosted] = useState(false)
  const [myJobs, setMyJobs] = useState([])
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(false)
  const [filter, setFilter] = useState("All")
  const [selectedJob, setSelectedJob] = useState(null)
  const [showDetails, setShowDetails] = useState(false)

  useEffect(() => {
    if (active === "jobs") loadMyJobs()
    if (active === "candidates" || active === "shortlisted") loadApplications()
  }, [active])

  const loadMyJobs = async () => {
    try {
      const { data } = await api.get("/jobs/mine")
      setMyJobs(data.jobs || [])
    } catch (err) {
      console.error("Failed to load jobs:", err)
      setMyJobs([])
    }
  }

  const shortlistedCandidates = applications.filter((app) => app.status === "Accepted")

  const loadApplications = async () => {
    try {
      const { data } = await api.get("/applications/recruiter")
      setApplications(data.applications || [])
    } catch (err) {
      console.error("Failed to load applications:", err)
      setApplications([])
    }
  }

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  const handlePostJob = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const skills = jobForm.skills.split(",").map(s => s.trim()).filter(Boolean)
      await api.post("/jobs/create", {
        title: jobForm.title,
        company: jobForm.company,
        description: jobForm.description,
        skills,
        location: jobForm.location
      })
      setJobPosted(true)
      setJobForm({ title: "", company: "", description: "", skills: "", location: "" })
      setTimeout(() => setJobPosted(false), 3000)
      if (active === "jobs") loadMyJobs()
    } catch (err) {
      alert(err.response?.data?.message || "Failed to post job")
    } finally {
      setLoading(false)
    }
  }

  const handleJobAction = async (jobId, action) => {
    try {
      if (action === "delete") {
        if (!confirm("Are you sure you want to delete this job?")) return
        await api.delete(`/jobs/delete/${jobId}`)
      } else if (action === "toggle") {
        const job = myJobs.find(j => j._id === jobId)
        await api.put(`/jobs/update/${jobId}`, { status: job.status === "Active" ? "Closed" : "Active" })
      }
      loadMyJobs()
    } catch (err) {
      alert(err.response?.data?.message || "Action failed")
    }
  }

  const handleApplicationAction = async (appId, status) => {
    try {
      await api.put(`/applications/status/${appId}`, { status })
      loadApplications()
    } catch (err) {
      alert(err.response?.data?.message || "Failed to update status")
    }
  }

  const viewJobDetails = (job) => {
    setSelectedJob(job)
    setShowDetails(true)
  }

  const filtered = candidates.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.role.toLowerCase().includes(search.toLowerCase()) ||
      c.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="min-h-screen w-full max-w-full bg-slate-950 text-white flex overflow-x-hidden">

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col bg-slate-900 border-r border-slate-800 p-7 fixed inset-y-0 left-0 z-30">
        <div>
          <h1 className="text-2xl font-bold text-blue-500">HireSense</h1>
          <p className="text-xs text-slate-500 mt-1">Recruiter Portal</p>
        </div>

        {/* User Info */}
        <div className="mt-9 bg-slate-800 p-5 rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center font-bold text-lg shrink-0">
            {user?.name?.[0]?.toUpperCase() || "R"}
          </div>
          <div className="overflow-hidden min-w-0">
            <p className="font-semibold truncate">{user?.name || "Recruiter"}</p>
            <p className="text-xs text-slate-400 truncate">{user?.email}</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="mt-9 space-y-3 flex-1 overflow-y-auto">
          {navItems.map(({ icon: Icon, label, id }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`flex items-center gap-3 w-full p-3.5 rounded-xl transition text-sm font-medium ${
                active === id
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={18} />
              <span className="truncate">{label}</span>
            </button>
          ))}
        </nav>

        <div className="space-y-1">
          <ThemeToggle />
          <button
          onClick={handleLogout}
          className="flex items-center gap-3 p-3.5 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition text-sm font-medium"
        >
          <LogOut size={18} />
          Logout
        </button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 h-full w-64 max-w-full z-50 md:hidden bg-slate-900 border-r border-slate-800 overflow-hidden"
            >
              <div className="h-full flex flex-col p-7">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h1 className="text-2xl font-bold text-blue-500">HireSense</h1>
                    <p className="text-xs text-slate-500 mt-1">Recruiter Portal</p>
                  </div>
                  <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-2 rounded-lg hover:bg-slate-800 transition md:hidden"
                    aria-label="Close sidebar"
                  >
                    <X size={20} className="text-slate-300" />
                  </button>
                </div>

                <div className="mt-9 bg-slate-800 p-5 rounded-2xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center font-bold text-lg shrink-0">
                    {user?.name?.[0]?.toUpperCase() || "R"}
                  </div>
                  <div className="overflow-hidden min-w-0">
                    <p className="font-semibold truncate">{user?.name || "Recruiter"}</p>
                    <p className="text-xs text-slate-400 truncate">{user?.email}</p>
                  </div>
                </div>

                <nav className="mt-9 space-y-3 flex-1 overflow-y-auto">
                  {navItems.map(({ icon: Icon, label, id }) => (
                    <button
                      key={id}
                      onClick={() => {
                        setActive(id)
                        setSidebarOpen(false)
                      }}
                      className={`flex items-center gap-3 w-full p-3.5 rounded-xl transition text-sm font-medium ${
                        active === id
                          ? "bg-blue-600 text-white"
                          : "text-slate-400 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <Icon size={18} />
                      <span className="truncate">{label}</span>
                    </button>
                  ))}
                </nav>

                <div className="space-y-1">
                  <ThemeToggle />
                  <button
                  onClick={async () => {
                    setSidebarOpen(false)
                    handleLogout()
                  }}
                  className="flex items-center gap-3 p-3.5 rounded-xl text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition text-sm font-medium"
                >
                  <LogOut size={18} />
                  Logout
                </button>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 min-w-0 md:pl-64 flex flex-col min-h-screen">
        <div className="md:hidden sticky top-0 z-20 flex items-center justify-between px-4 py-4 bg-slate-900 border-b border-slate-800 sm:px-6">
          <button onClick={() => setSidebarOpen(true)} className="p-2 rounded-lg hover:bg-slate-800 transition" aria-label="Open sidebar">
            <Menu size={20} className="text-slate-300" />
          </button>
          <h1 className="text-base font-bold text-blue-500 truncate">HireSense</h1>
          <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center font-bold text-sm shrink-0">
            {user?.name?.[0]?.toUpperCase() || "R"}
          </div>
        </div>
        <main className="flex-1 w-full max-w-full p-5 sm:p-6 md:p-8 lg:p-10 overflow-y-auto overflow-x-hidden">
        <div className="w-full max-w-7xl mx-auto min-w-0">


        {/* Overview */}
        {active === "overview" && (
          <div>
            <h2 className="text-2xl md:text-3xl font-bold leading-tight break-words">Welcome, {user?.name?.split(" ")[0]} 👋</h2>
            <p className="text-slate-400 mt-2 text-sm md:text-base leading-relaxed">AI-powered recruitment dashboard</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">

              {[
                { label: "Total Applications", value: applications.length.toString(), color: "text-blue-500", bg: "bg-blue-500/10" },
                { label: "Active Jobs", value: myJobs.filter(j => j.status === "Active").length.toString(), color: "text-purple-500", bg: "bg-purple-500/10" },
                { label: "Accepted Candidates", value: applications.filter(a => a.status === "Accepted").length.toString(), color: "text-green-500", bg: "bg-green-500/10" },
              ].map((card) => (
                <div key={card.label} className={`${card.bg} border border-slate-800 p-6 md:p-7 rounded-2xl responsive-card`}>
                  <p className={`text-3xl md:text-4xl font-bold ${card.color}`}>{card.value}</p>
                  <p className="text-slate-400 mt-3 text-sm tracking-wide">{card.label}</p>
                </div>
              ))}
            </div>

            {/* Recent Jobs */}
            <div className="mt-10">
              <h3 className="text-xl font-bold mb-5">Recent Job Posts</h3>
              <div className="space-y-4">
                {myJobs.slice(0, 3).map((job) => (
                  <div key={job._id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-5 responsive-card">
                    <div className="min-w-0">
                      <p className="font-semibold break-words">{job.title}</p>
                      <p className="text-slate-400 text-sm mt-1">{job.company} • {new Date(job.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div className="text-left sm:text-right shrink-0">
                      <p className="text-blue-400 font-bold">{job.applicantCount || 0} applicants</p>
                      <span className={`text-xs px-2 py-1 rounded-full mt-1 inline-block ${
                        job.status === "Active" ? "bg-green-500/20 text-green-400" : "bg-slate-700 text-slate-400"
                      }`}>
                        {job.status}
                      </span>
                    </div>
                  </div>
                ))}
                {myJobs.length === 0 && (
                  <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-2xl text-center text-slate-400 responsive-card">
                    No jobs posted yet. Create your first job posting!
                  </div>
                )}
              </div>
            </div>

            {/* Recent Applications */}
            <div className="mt-10">
              <h3 className="text-xl font-bold mb-5">Recent Applications</h3>
              <div className="space-y-4">
                {applications.slice(0, 3).map((app) => (
                  <div key={app._id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-5 responsive-card">
                    <div className="min-w-0">
                      <p className="font-semibold break-words">{app.studentId?.name || "Student"}</p>
                      <p className="text-slate-400 text-sm mt-1">Applied for {app.jobId?.title}</p>
                    </div>
                    <div className="text-left sm:text-right shrink-0">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        app.status === "Accepted" ? "bg-green-500/20 text-green-400" :
                        app.status === "Declined" ? "bg-red-500/20 text-red-400" :
                        "bg-yellow-500/20 text-yellow-400"
                      }`}>
                        {app.status}
                      </span>
                    </div>
                  </div>
                ))}
                {applications.length === 0 && (
                  <div className="bg-slate-900 border border-slate-800 p-6 md:p-8 rounded-2xl text-center text-slate-400 responsive-card">
                    No applications received yet.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Post a Job */}
        {active === "post" && (
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Post a Job</h2>
            <p className="text-slate-400 mt-2 leading-relaxed">Fill in the details to find the best candidates</p>

            {jobPosted && (
              <div className="mt-4 bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-xl text-sm">
                ✅ Job posted successfully!
              </div>
            )}

            <form onSubmit={handlePostJob} className="mt-8 bg-slate-900 border border-slate-800 p-6 md:p-9 rounded-2xl space-y-6 responsive-card">
              <div>
                <label className="text-sm text-slate-400 mb-3 block">Job Title</label>
                <input
                  type="text"
                  placeholder="e.g. Frontend Developer"
                  value={jobForm.title}
                  onChange={(e) => setJobForm({ ...jobForm, title: e.target.value })}
                  required
                  className="w-full p-4 rounded-xl bg-slate-800 text-white outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
              <div>
                <label className="text-sm text-slate-400 mb-3 block">Company Name</label>
                <input
                  type="text"
                  placeholder="e.g. TechCorp Inc."
                  value={jobForm.company}
                  onChange={(e) => setJobForm({ ...jobForm, company: e.target.value })}
                  required
                  className="w-full p-4 rounded-xl bg-slate-800 text-white outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
              <div>
                <label className="text-sm text-slate-400 mb-3 block">Job Description</label>
                <textarea
                  placeholder="Describe the role and responsibilities..."
                  value={jobForm.description}
                  onChange={(e) => setJobForm({ ...jobForm, description: e.target.value })}
                  required
                  rows={4}
                  className="w-full p-4 rounded-xl bg-slate-800 text-white outline-none focus:ring-2 focus:ring-blue-500 transition resize-none"
                />
              </div>
              <div>
                <label className="text-sm text-slate-400 mb-3 block">Required Skills (comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. React, Node.js, MongoDB"
                  value={jobForm.skills}
                  onChange={(e) => setJobForm({ ...jobForm, skills: e.target.value })}
                  required
                  className="w-full p-4 rounded-xl bg-slate-800 text-white outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
              <div>
                <label className="text-sm text-slate-400 mb-3 block">Location</label>
                <input
                  type="text"
                  placeholder="e.g. Bangalore / Remote"
                  value={jobForm.location}
                  onChange={(e) => setJobForm({ ...jobForm, location: e.target.value })}
                  required
                  className="w-full p-4 rounded-xl bg-slate-800 text-white outline-none focus:ring-2 focus:ring-blue-500 transition"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 p-4 md:p-5 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
              >
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <><Plus size={18} /> Post Job</>
                )}
              </button>
            </form>
          </div>
        )}

        {/* My Jobs */}
        {active === "jobs" && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">
              <div className="min-w-0">
                <h2 className="text-2xl md:text-3xl font-bold">My Job Posts</h2>
                <p className="text-slate-400 mt-2 leading-relaxed">Manage your active and closed listings</p>
              </div>
              <button onClick={loadMyJobs} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white text-sm transition">
                <RefreshCw size={14} /> Refresh
              </button>
            </div>

            {myJobs.length > 0 && (
              <div className="flex gap-2 mb-6 flex-wrap">
                {["All", "Active", "Closed"].map((f) => (
                  <button key={f} onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                      filter === f ? "bg-blue-500/20 border-blue-500/40 text-blue-300" : "border-slate-700 text-slate-500 hover:border-slate-500"
                    }`}>
                    {f}
                  </button>
                ))}
              </div>
            )}

            <div className="space-y-6">
              {myJobs.filter(job => filter === "All" || job.status === filter).map((job) => (
                <div key={job._id} className="bg-slate-900 border border-slate-800 p-6 md:p-7 rounded-2xl responsive-card">
                  <div className="flex flex-col lg:flex-row justify-between items-start gap-5">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-bold break-words">{job.title}</h3>
                      <p className="text-slate-400 text-sm mt-1">{job.company} • {job.location}</p>
                      <p className="text-slate-500 text-sm mt-2 line-clamp-2">{job.description}</p>
                      <div className="flex gap-2 mt-3 flex-wrap">
                        {job.skills.slice(0, 4).map((s, j) => (
                          <span key={j} className="bg-slate-800 px-3 py-1 rounded-lg text-sm">{s}</span>
                        ))}
                        {job.skills.length > 4 && (
                          <span className="bg-slate-800 px-3 py-1 rounded-lg text-sm text-slate-500">+{job.skills.length - 4} more</span>
                        )}
                      </div>
                      <p className="text-slate-400 text-xs mt-2">
                        Posted {new Date(job.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex flex-col items-start lg:items-end gap-3 w-full lg:w-auto shrink-0">
                      <div className="text-left lg:text-right">
                        <p className="text-blue-400 font-semibold">{job.applicantCount || 0} applicants</p>
                        <span className={`text-xs px-3 py-1 rounded-full mt-1 inline-block ${
                          job.status === "Active" ? "bg-green-500/20 text-green-400" : "bg-slate-700 text-slate-400"
                        }`}>
                          {job.status}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2 w-full lg:w-auto">
                        <button
                          onClick={() => viewJobDetails(job)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white text-sm transition"
                        >
                          <Eye size={14} /> View
                        </button>
                        <button
                          onClick={() => handleJobAction(job._id, "toggle")}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition ${
                            job.status === "Active"
                              ? "bg-red-500/10 hover:bg-red-500/20 text-red-400"
                              : "bg-green-500/10 hover:bg-green-500/20 text-green-400"
                          }`}
                        >
                          {job.status === "Active" ? <XCircle size={14} /> : <CheckCircle size={14} />}
                          {job.status === "Active" ? "Close" : "Open"}
                        </button>
                        <button
                          onClick={() => handleJobAction(job._id, "delete")}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm transition"
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {myJobs.length === 0 && (
              <div className="bg-slate-900 border border-slate-800 p-6 md:p-12 rounded-2xl text-center responsive-card">
                <p className="text-4xl mb-3">💼</p>
                <p className="text-slate-400">No jobs posted yet. Create your first job posting!</p>
              </div>
            )}
          </div>
        )}

        {/* Candidates */}
        {active === "candidates" && (
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">
              <div className="min-w-0">
                <h2 className="text-2xl md:text-3xl font-bold">Applications</h2>
                <p className="text-slate-400 mt-2 leading-relaxed">Manage applications for your job posts</p>
              </div>
              <button onClick={loadApplications} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white text-sm transition">
                <RefreshCw size={14} /> Refresh
              </button>
            </div>

            <div className="flex gap-2 mb-6 flex-wrap">
              {["All", "Pending", "Accepted", "Declined"].map((f) => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
                    filter === f ? "bg-blue-500/20 border-blue-500/40 text-blue-300" : "border-slate-700 text-slate-500 hover:border-slate-500"
                  }`}>
                  {f}
                </button>
              ))}
            </div>

            <div className="space-y-6">
              {applications.filter(app => filter === "All" || app.status === filter).map((app) => (
                <div key={app._id} className="bg-slate-900 border border-slate-800 p-6 md:p-7 rounded-2xl responsive-card">
                  <div className="flex flex-col lg:flex-row justify-between items-start gap-5">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-bold shrink-0">
                          {app.studentId?.name?.[0]?.toUpperCase() || "S"}
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold truncate">{app.studentId?.name || "Student"}</p>
                          <p className="text-slate-400 text-sm truncate">{app.studentId?.email}</p>
                        </div>
                      </div>
                      <p className="text-slate-500 text-sm mt-2">
                        Applied for: <span className="text-blue-400">{app.jobId?.title}</span> at {app.jobId?.company}
                      </p>
                      <div className="flex gap-2 mt-3 flex-wrap">
                        {(app.studentSkills || []).slice(0, 4).map((s, j) => (
                          <span key={j} className="bg-slate-800 px-3 py-1 rounded-lg text-sm">{s.skillName}</span>
                        ))}
                        {(app.studentSkills || []).length > 4 && (
                          <span className="bg-slate-800 px-3 py-1 rounded-lg text-sm text-slate-500">+{(app.studentSkills || []).length - 4} more</span>
                        )}
                      </div>
                      <div className="flex flex-wrap items-center gap-3 md:gap-4 mt-3 text-sm">
                        <span className="text-green-400">Match: {app.match || 0}%</span>
                        <span className="text-slate-400">Applied: {new Date(app.createdAt).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-start lg:items-end gap-3 w-full lg:w-auto shrink-0">
                      <span className={`text-xs px-3 py-1.5 rounded-full font-medium ${
                        app.status === "Accepted" ? "bg-green-500/20 text-green-400" :
                        app.status === "Declined" ? "bg-red-500/20 text-red-400" :
                        "bg-yellow-500/20 text-yellow-400"
                      }`}>
                        {app.status}
                      </span>
                      <div className="flex flex-wrap gap-2 w-full lg:w-auto">
                        {app.status === "Pending" && (
                          <>
                            <button
                              onClick={() => handleApplicationAction(app._id, "Accepted")}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-500/10 hover:bg-green-500/20 text-green-400 text-sm transition"
                            >
                              <CheckCircle size={14} /> Accept
                            </button>
                            <button
                              onClick={() => handleApplicationAction(app._id, "Declined")}
                              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm transition"
                            >
                              <XCircle size={14} /> Decline
                            </button>
                          </>
                        )}
                        <button
                          onClick={() => viewJobDetails(app)}
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white text-sm transition"
                        >
                          <Eye size={14} /> View
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {applications.length === 0 && (
              <div className="bg-slate-900 border border-slate-800 p-6 md:p-12 rounded-2xl text-center responsive-card">
                <p className="text-4xl mb-3">📋</p>
                <p className="text-slate-400">No applications received yet. Applications will appear here when students apply to your jobs.</p>
              </div>
            )}
          </div>
        )}

        {/* Shortlisted */}
        {active === "shortlisted" && (
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Shortlisted Candidates</h2>
            <p className="text-slate-400 mt-2 leading-relaxed">Candidates you have accepted for the next stage</p>
            <div className="space-y-6 mt-8">
              {shortlistedCandidates.length === 0 ? (
                <div className="bg-slate-900 border border-slate-800 p-6 md:p-10 rounded-2xl text-center text-slate-400 responsive-card">
                  No accepted candidates yet. Accept applications to add them here.
                </div>
              ) : (
                shortlistedCandidates.map((app, i) => (
                  <div key={app._id} className="bg-slate-900 border border-slate-800 p-6 md:p-7 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-5 responsive-card">
                    <div className="min-w-0">
                      <p className="font-bold">{app.studentId?.name || "Candidate"}</p>
                      <p className="text-slate-400 text-sm">Applied for {app.jobId?.title || "a role"} at {app.jobId?.company}</p>
                      <p className="text-slate-400 text-xs mt-2">Email: {app.studentId?.email}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="text-green-400 font-bold">Accepted</span>
                      <span className="text-slate-400 text-sm">Match: {app.match || 0}%</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* View Details Modal */}
        {showDetails && selectedJob && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                <h3 className="text-xl font-bold">Application Details</h3>
                <button
                  onClick={() => setShowDetails(false)}
                  className="text-slate-400 hover:text-white transition"
                >
                  ✕
                </button>
              </div>
              <div className="p-6 space-y-6">
                {selectedJob.studentId ? (
                  // Application details
                  <>
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center font-bold text-xl">
                        {selectedJob.studentId.name?.[0]?.toUpperCase() || "S"}
                      </div>
                      <div>
                        <h4 className="text-lg font-bold">{selectedJob.studentId.name}</h4>
                        <p className="text-slate-400">{selectedJob.studentId.email}</p>
                        <p className="text-green-400 text-sm mt-1">Match: {selectedJob.match || 0}%</p>
                      </div>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-2">Applied for:</h5>
                      <p className="text-slate-400">{selectedJob.jobId?.title} at {selectedJob.jobId?.company}</p>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-2">Skills:</h5>
                      <div className="flex gap-2 flex-wrap">
                        {(selectedJob.studentSkills || []).map((s, j) => (
                          <span key={j} className="bg-slate-800 px-3 py-1 rounded-lg text-sm">{s.skillName} (Level {s.level})</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-2">Application Status:</h5>
                      <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                        selectedJob.status === "Accepted" ? "bg-green-500/20 text-green-400" :
                        selectedJob.status === "Declined" ? "bg-red-500/20 text-red-400" :
                        "bg-yellow-500/20 text-yellow-400"
                      }`}>
                        {selectedJob.status}
                      </span>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-2">Applied on:</h5>
                      <p className="text-slate-400">{new Date(selectedJob.createdAt).toLocaleDateString()}</p>
                    </div>
                  </>
                ) : (
                  // Job details
                  <>
                    <div>
                      <h4 className="text-xl font-bold">{selectedJob.title}</h4>
                      <p className="text-slate-400">{selectedJob.company} • {selectedJob.location}</p>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-2">Description:</h5>
                      <p className="text-slate-400">{selectedJob.description}</p>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-2">Required Skills:</h5>
                      <div className="flex gap-2 flex-wrap">
                        {selectedJob.skills.map((s, j) => (
                          <span key={j} className="bg-slate-800 px-3 py-1 rounded-lg text-sm">{s}</span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-2">Status:</h5>
                      <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                        selectedJob.status === "Active" ? "bg-green-500/20 text-green-400" : "bg-slate-700 text-slate-400"
                      }`}>
                        {selectedJob.status}
                      </span>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-2">Posted on:</h5>
                      <p className="text-slate-400">{new Date(selectedJob.createdAt).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <h5 className="font-semibold mb-2">Applications:</h5>
                      <p className="text-blue-400">{selectedJob.applicantCount || 0} applicants</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        )}

        </div>
        </main>
      </div>
    </div>
  )
}

export default RecruiterDashboard
