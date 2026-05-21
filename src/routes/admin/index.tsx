import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { getUser, logout } from '@netlify/identity'

export const Route = createFileRoute('/admin/')({
  component: AdminDashboard,
})

export default function AdminDashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState<{ email: string } | null>(null)
  const [stats, setStats] = useState({ totalJobs: 0, activeJobs: 0, totalOffers: 0, activeOffers: 0 })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getUser().then(u => {
      if (!u) { navigate({ to: '/admin/login' }); return }
      const roles: string[] = u.app_metadata?.roles ?? []
      if (!roles.includes('admin')) { navigate({ to: '/admin/login' }); return }
      setUser({ email: u.email ?? '' })
    })
  }, [navigate])

  useEffect(() => {
    if (!user) return
    Promise.all([
      fetch('/api/jobs', { credentials: 'include' }).then(r => r.json()),
      fetch('/api/offers', { credentials: 'include' }).then(r => r.json()),
    ]).then(([jobs, offers]) => {
      setStats({
        totalJobs: jobs.length,
        activeJobs: jobs.filter((j: { isActive: boolean }) => j.isActive).length,
        totalOffers: offers.length,
        activeOffers: offers.filter((o: { isActive: boolean }) => o.isActive).length,
      })
      setLoading(false)
    })
  }, [user])

  async function handleLogout() {
    await logout()
    navigate({ to: '/admin/login' })
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-[#f8faff] flex">
      <AdminSidebar user={user} onLogout={handleLogout} />
      <main className="flex-1 p-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="font-display text-2xl font-bold text-[#0f2e62]">Dashboard</h1>
            <p className="text-gray-500 text-sm mt-1">Overview of your content</p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-40">
              <div className="w-8 h-8 border-4 border-[#194a9a] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                {[
                  { label: 'Total Jobs', value: stats.totalJobs, color: '#194a9a' },
                  { label: 'Active Jobs', value: stats.activeJobs, color: '#1a9a52' },
                  { label: 'Total Offers', value: stats.totalOffers, color: '#194a9a' },
                  { label: 'Active Offers', value: stats.activeOffers, color: '#1a9a52' },
                ].map(s => (
                  <div key={s.label} className="bg-white rounded-xl border border-[#e8eeff] p-5">
                    <div className="text-3xl font-bold mb-1" style={{ color: s.color }}>{s.value}</div>
                    <div className="text-gray-500 text-sm">{s.label}</div>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <Link to="/admin/careers" className="block bg-white rounded-xl border border-[#e8eeff] p-6 hover:border-[#194a9a]/40 hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-[#f0f4ff] flex items-center justify-center mb-4 group-hover:bg-[#194a9a]/10 transition-colors">
                    <svg className="w-6 h-6 text-[#194a9a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-[#0f2e62] mb-1">Manage Careers</h3>
                  <p className="text-gray-500 text-sm">Add, edit, or remove job listings. {stats.activeJobs} active positions.</p>
                </Link>

                <Link to="/admin/offers" className="block bg-white rounded-xl border border-[#e8eeff] p-6 hover:border-[#194a9a]/40 hover:shadow-md transition-all group">
                  <div className="w-12 h-12 rounded-xl bg-[#f0f4ff] flex items-center justify-center mb-4 group-hover:bg-[#194a9a]/10 transition-colors">
                    <svg className="w-6 h-6 text-[#194a9a]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                  </div>
                  <h3 className="font-bold text-[#0f2e62] mb-1">Manage Offers</h3>
                  <p className="text-gray-500 text-sm">Update service offerings and details. {stats.activeOffers} active services.</p>
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}

export function AdminSidebar({ user, onLogout }: { user: { email: string }; onLogout: () => void }) {
  return (
    <aside className="w-56 bg-[#0f2e62] flex flex-col min-h-screen">
      <div className="p-5 border-b border-white/10">
        <div className="font-display text-white font-bold text-lg leading-tight">Leptis</div>
        <div className="text-white/50 text-xs">Admin Portal</div>
      </div>
      <nav className="flex-1 p-4 space-y-1">
        <SidebarLink to="/admin" label="Dashboard" icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" /></svg>
        } />
        <SidebarLink to="/admin/careers" label="Careers" icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2-2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
        } />
        <SidebarLink to="/admin/offers" label="Offers" icon={
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
        } />
        <div className="border-t border-white/10 pt-3 mt-3">
          <a href="/" className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-white/60 hover:text-white hover:bg-white/10 text-sm transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
            View Site
          </a>
        </div>
      </nav>
      <div className="p-4 border-t border-white/10">
        <div className="text-white/50 text-xs mb-1 truncate">{user.email}</div>
        <button
          onClick={onLogout}
          className="text-white/60 hover:text-white text-xs flex items-center gap-1.5 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
          Sign out
        </button>
      </div>
    </aside>
  )
}

function SidebarLink({ to, label, icon }: { to: string; label: string; icon: React.ReactNode }) {
  return (
    <Link
      to={to}
      className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-white/70 hover:text-white hover:bg-white/10 text-sm transition-colors [&.active]:bg-white/15 [&.active]:text-white"
    >
      {icon}
      {label}
    </Link>
  )
}
