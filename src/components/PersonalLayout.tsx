import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard, Users, Dumbbell, Calendar, DollarSign,
  Rss, MessageCircle, Menu, X, Bell, LogOut, ChevronRight,
} from 'lucide-react'
import Logo from './Logo'
import { PERSONAL_INFO } from '../data/mockData'

const navItems = [
  { to: '/personal/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/personal/alunos', icon: Users, label: 'Alunos' },
  { to: '/personal/treinos', icon: Dumbbell, label: 'Fichas & Treinos' },
  { to: '/personal/agenda', icon: Calendar, label: 'Agenda' },
  { to: '/personal/financeiro', icon: DollarSign, label: 'Financeiro' },
  { to: '/personal/feed', icon: Rss, label: 'Feed dos Alunos' },
  { to: '/personal/chat', icon: MessageCircle, label: 'Chat' },
]

export default function PersonalLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <div className="flex h-screen bg-zinc-950 overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/70 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:static inset-y-0 left-0 z-30 w-64 bg-zinc-900 border-r border-zinc-800
          flex flex-col transition-transform duration-300
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between p-5 border-b border-zinc-800">
          <Logo size="md" />
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-zinc-400 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        {/* Role badge */}
        <div className="mx-4 mt-4 mb-2 px-3 py-1.5 bg-brand-500/10 border border-brand-500/20 rounded-lg">
          <p className="text-brand-400 text-xs font-semibold uppercase tracking-wider">Área do Personal</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group
                ${isActive
                  ? 'bg-brand-500/15 text-brand-400 border border-brand-500/20'
                  : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={18} className={isActive ? 'text-brand-400' : 'text-zinc-500 group-hover:text-zinc-300'} />
                  <span className="flex-1">{label}</span>
                  {isActive && <ChevronRight size={14} className="text-brand-400" />}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Profile */}
        <div className="p-4 border-t border-zinc-800">
          <div className="flex items-center gap-3">
            <img src={PERSONAL_INFO.avatar} alt={PERSONAL_INFO.name} className="w-9 h-9 rounded-full object-cover ring-2 ring-brand-500/40" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{PERSONAL_INFO.name}</p>
              <p className="text-xs text-zinc-500 truncate">{PERSONAL_INFO.cref}</p>
            </div>
          </div>
          <button
            onClick={() => navigate('/')}
            className="mt-3 flex items-center gap-2 w-full px-3 py-2 text-xs text-zinc-500 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
          >
            <LogOut size={14} />
            Trocar de App
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="h-14 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur flex items-center px-4 gap-3 shrink-0">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-zinc-400 hover:text-white"
          >
            <Menu size={20} />
          </button>
          <div className="flex-1" />
          <button className="relative p-2 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors">
            <Bell size={18} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full" />
          </button>
          <img src={PERSONAL_INFO.avatar} alt="" className="w-8 h-8 rounded-full object-cover" />
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
