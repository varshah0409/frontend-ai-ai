import { Outlet, NavLink, useLocation } from 'react-router-dom'
import { Bell, ChevronRight, Compass, FileText, LayoutGrid, MessageSquareMore, Search, Settings, Sparkles, Users, Video, Brain, PanelLeftClose, PanelLeftOpen, MoonStar, SunMedium, PlusCircle, LogOut } from 'lucide-react'
import { useState } from 'react'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutGrid },
  { name: 'Meetings', href: '/meetings', icon: Video },
  { name: 'Documents', href: '/documents', icon: FileText },
  { name: 'Copilot', href: '/copilot', icon: MessageSquareMore },
  { name: 'Memory', href: '/memory', icon: Brain },
  { name: 'Analytics', href: '/analytics', icon: Compass },
  { name: 'Notifications', href: '/notifications', icon: Bell },
  { name: 'Integrations', href: '/integrations', icon: Sparkles },
  { name: 'Settings', href: '/settings', icon: Settings },
  { name: 'Admin', href: '/admin', icon: Users },
]

function AppLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const [darkMode, setDarkMode] = useState(true)
  const location = useLocation()

  const pageTitle = location.pathname.split('/')[1] || 'dashboard'
  const title = pageTitle.charAt(0).toUpperCase() + pageTitle.slice(1)

  return (
    <div className={`min-h-screen ${darkMode ? 'dark' : ''}`}>
      <div className="flex min-h-screen bg-slate-950 text-slate-100 dark:bg-slate-950 dark:text-slate-100">
        <aside className={`hidden border-r border-white/10 bg-slate-900/80 backdrop-blur-xl lg:flex lg:flex-col ${collapsed ? 'w-24' : 'w-72'}`}>
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-violet-500/20 p-2 text-violet-300">
                <Sparkles className="h-5 w-5" />
              </div>
              {!collapsed && <div>
                <p className="text-sm font-semibold">MeetMind AI</p>
                <p className="text-xs text-slate-400">Knowledge workspace</p>
              </div>}
            </div>
            <button onClick={() => setCollapsed(!collapsed)} className="rounded-lg p-2 text-slate-400 hover:bg-white/10">
              {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
            </button>
          </div>

          <nav className="flex-1 space-y-1 px-3 py-5">
            {navigation.map((item) => {
              const Icon = item.icon
              return (
                <NavLink
                  key={item.name}
                  to={item.href}
                  className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-3 py-3 text-sm transition ${isActive ? 'bg-violet-500/20 text-violet-200 shadow-lg shadow-violet-950/30' : 'text-slate-400 hover:bg-white/10 hover:text-white'}`}
                >
                  <Icon className="h-4 w-4" />
                  {!collapsed && <span>{item.name}</span>}
                </NavLink>
              )
            })}
          </nav>

          <div className="border-t border-white/10 p-4">
            <button className="flex w-full items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm text-slate-300 hover:bg-white/10">
              <LogOut className="h-4 w-4" />
              {!collapsed && <span>Sign out</span>}
            </button>
          </div>
        </aside>

        <div className="flex-1">
          <header className="border-b border-white/10 bg-slate-900/70 px-4 py-3 backdrop-blur-xl sm:px-6">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <span className="rounded-full border border-violet-400/30 bg-violet-500/10 px-3 py-1 text-violet-200">Enterprise HQ</span>
                <ChevronRight className="h-4 w-4" />
                <span className="capitalize">{title}</span>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <label className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-400">
                  <Search className="h-4 w-4" />
                  <input className="w-40 bg-transparent outline-none sm:w-56" placeholder="Search workspace" />
                </label>
                <button className="rounded-2xl border border-white/10 bg-white/5 p-2 text-slate-300">
                  <PlusCircle className="h-4 w-4" />
                </button>
                <button onClick={() => setDarkMode(!darkMode)} className="rounded-2xl border border-white/10 bg-white/5 p-2 text-slate-300">
                  {darkMode ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
                </button>
                <button className="rounded-2xl border border-white/10 bg-white/5 p-2 text-slate-300">
                  <Bell className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                  <div className="h-8 w-8 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400" />
                  <div className="text-left">
                    <p className="text-sm font-medium">Mina Chen</p>
                    <p className="text-xs text-slate-400">Ops Lead</p>
                  </div>
                </div>
              </div>
            </div>
          </header>

          <main className="p-4 sm:p-6 lg:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

export default AppLayout
