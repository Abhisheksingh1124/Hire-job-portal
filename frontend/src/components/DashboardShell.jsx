import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { LogOut, Zap, ChevronRight, Menu, X } from "lucide-react"

function SidebarContent({ user, navItems, active, onNav, onLogout, accent, onClose }) {
  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-6 py-6 border-b border-slate-200/60 dark:border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/30">
            <Zap size={15} className="text-white" />
          </div>
          <span className="font-bold font-display text-slate-800 dark:text-white text-base">HireSense AI</span>
        </div>
      </div>

      {/* User card */}
      <div className="px-5 py-5 border-b border-slate-200/60 dark:border-white/5">
        <div className="flex items-center gap-3 p-4 rounded-xl bg-slate-50 dark:bg-white/4 hover:bg-slate-100 dark:hover:bg-white/6 transition cursor-pointer group">
          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${accent.avatar} flex items-center justify-center font-bold text-white text-sm shrink-0 shadow-md`}>
            {user?.name?.[0]?.toUpperCase() || "U"}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-slate-800 dark:text-white text-sm truncate">{user?.name || "User"}</p>
            <p className="text-slate-400 text-xs truncate">{user?.email}</p>
          </div>
          <ChevronRight size={14} className="text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-200 transition shrink-0" />
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-5 space-y-2 overflow-y-auto">
        {navItems.map(({ icon: Icon, label, id }) => (
          <motion.button
            key={id}
            onClick={() => { onNav(id); onClose?.() }}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.98 }}
            className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium transition ${
              active === id
                ? accent.active
                : "text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-800 dark:hover:text-white"
            }`}
          >
            <Icon size={17} />
            {label}
          </motion.button>
        ))}
      </nav>

      {/* Logout */}
      <div className="px-4 py-5 border-t border-slate-200/60 dark:border-white/5">
        <motion.button
          onClick={onLogout}
          whileHover={{ x: 2 }}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-500/8 hover:text-red-600 dark:hover:text-red-400 transition"
        >
          <LogOut size={17} />
          Sign Out
        </motion.button>
      </div>
    </div>
  )
}

export default function DashboardShell({ user, navItems, active, onNav, onLogout, accentColor = "indigo", children }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const accent = {
    indigo: { active: "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20", avatar: "from-indigo-500 to-purple-600" },
    purple: { active: "bg-purple-600 text-white shadow-lg shadow-purple-500/20", avatar: "from-purple-500 to-pink-600" },
  }[accentColor] || { active: "bg-indigo-600 text-white", avatar: "from-indigo-500 to-purple-600" }

  return (
    <div className="min-h-screen w-full max-w-full bg-[#f8fafc] dark:bg-[#0a0f1e] flex overflow-x-hidden">

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 shrink-0 flex-col bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-r border-slate-200/60 dark:border-white/5 fixed inset-y-0 left-0 z-30">
        <SidebarContent user={user} navItems={navItems} active={active} onNav={onNav} onLogout={onLogout} accent={accent} />
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden"
              onClick={() => setMobileOpen(false)} />
            <motion.aside
              initial={{ x: -280 }} animate={{ x: 0 }} exit={{ x: -280 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed left-0 top-0 h-full w-64 bg-white dark:bg-slate-900 border-r border-slate-200/60 dark:border-white/5 z-50 md:hidden overflow-hidden"
            >
              <SidebarContent user={user} navItems={navItems} active={active} onNav={onNav} onLogout={onLogout} accent={accent} onClose={() => setMobileOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 min-w-0 md:pl-64 flex flex-col min-h-screen">
        {/* Mobile top bar */}
        <div className="md:hidden flex items-center justify-between px-4 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200/60 dark:border-white/5 sticky top-0 z-20 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
              <Zap size={13} className="text-white" />
            </div>
            <span className="font-bold font-display text-sm gradient-text">HireSense AI</span>
          </div>
          <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-white/5 transition">
            {mobileOpen ? <X size={20} className="text-slate-600 dark:text-slate-300" /> : <Menu size={20} className="text-slate-600 dark:text-slate-300" />}
          </button>
        </div>

        {/* Page content */}
        <main className="flex-1 w-full max-w-full p-5 sm:p-6 md:p-8 lg:p-10 overflow-y-auto overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="w-full max-w-7xl mx-auto min-w-0"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
