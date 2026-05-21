import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState, useEffect, useCallback } from 'react'
import { getUser, logout } from '@netlify/identity'
import { AdminSidebar } from './index.js'

export const Route = createFileRoute('/admin/careers')({
  component: AdminCareersPage,
})

type Job = {
  id: number
  title: string
  department: string
  type: string
  location: string
  description: string
  skills: string[]
  isActive: boolean
  displayOrder: number
}

const emptyJob: Omit<Job, 'id'> = {
  title: '',
  department: '',
  type: 'Full-Time',
  location: '',
  description: '',
  skills: [],
  isActive: true,
  displayOrder: 0,
}

export default function AdminCareersPage() {
  const navigate = useNavigate()
  const [user, setUser] = useState<{ email: string } | null>(null)
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<{ open: boolean; job: Partial<Job> & { id?: number } }>({ open: false, job: emptyJob })
  const [saving, setSaving] = useState(false)
  const [skillInput, setSkillInput] = useState('')
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)

  useEffect(() => {
    getUser().then(u => {
      if (!u) { navigate({ to: '/admin/login' }); return }
      const roles: string[] = u.app_metadata?.roles ?? []
      if (!roles.includes('admin')) { navigate({ to: '/admin/login' }); return }
      setUser({ email: u.email ?? '' })
    })
  }, [navigate])

  const fetchJobs = useCallback(() => {
    fetch('/api/jobs', { credentials: 'include' })
      .then(r => r.json())
      .then(data => { setJobs(data); setLoading(false) })
  }, [])

  useEffect(() => { if (user) fetchJobs() }, [user, fetchJobs])

  function openCreate() {
    setSkillInput('')
    setModal({ open: true, job: { ...emptyJob } })
  }

  function openEdit(job: Job) {
    setSkillInput('')
    setModal({ open: true, job: { ...job } })
  }

  function closeModal() {
    setModal({ open: false, job: emptyJob })
    setSkillInput('')
  }

  function setField<K extends keyof Job>(key: K, value: Job[K]) {
    setModal(m => ({ ...m, job: { ...m.job, [key]: value } }))
  }

  function addSkill() {
    const s = skillInput.trim()
    if (!s) return
    const current = modal.job.skills ?? []
    if (!current.includes(s)) setField('skills', [...current, s])
    setSkillInput('')
  }

  function removeSkill(skill: string) {
    setField('skills', (modal.job.skills ?? []).filter(s => s !== skill))
  }

  async function handleSave() {
    const { id, ...body } = modal.job
    setSaving(true)
    const url = id ? `/api/jobs/${id}` : '/api/jobs'
    const method = id ? 'PUT' : 'POST'
    await fetch(url, {
      method,
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    setSaving(false)
    closeModal()
    fetchJobs()
  }

  async function handleDelete(id: number) {
    await fetch(`/api/jobs/${id}`, { method: 'DELETE', credentials: 'include' })
    setDeleteConfirm(null)
    fetchJobs()
  }

  async function handleToggle(job: Job) {
    await fetch(`/api/jobs/${job.id}`, {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...job, isActive: !job.isActive }),
    })
    fetchJobs()
  }

  async function handleLogout() {
    await logout()
    navigate({ to: '/admin/login' })
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-[#f8faff] flex">
      <AdminSidebar user={user} onLogout={handleLogout} />
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-display text-2xl font-bold text-[#0f2e62]">Career Listings</h1>
              <p className="text-gray-500 text-sm mt-1">Manage job openings displayed on the Careers page</p>
            </div>
            <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 bg-[#194a9a] text-white text-sm font-semibold rounded-xl hover:bg-[#0f2e62] transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              Add Job
            </button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-40">
              <div className="w-8 h-8 border-4 border-[#194a9a] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-[#e8eeff]">
              <p className="text-gray-400 mb-4">No job listings yet.</p>
              <button onClick={openCreate} className="btn-blue text-sm">Add First Job</button>
            </div>
          ) : (
            <div className="space-y-3">
              {jobs.map(job => (
                <div key={job.id} className="bg-white rounded-xl border border-[#e8eeff] p-5 flex items-start gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <h3 className="font-bold text-[#0f2e62]">{job.title}</h3>
                      <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-[#194a9a] text-white">{job.type}</span>
                      {!job.isActive && <span className="px-2 py-0.5 text-xs font-semibold rounded-full bg-gray-100 text-gray-500">Inactive</span>}
                    </div>
                    <p className="text-sm text-[#194a9a] font-medium">{job.department} · {job.location}</p>
                    <p className="text-gray-500 text-sm mt-1 line-clamp-2">{job.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {job.skills.map(s => (
                        <span key={s} className="px-2 py-0.5 bg-[#f0f4ff] text-[#194a9a] text-xs rounded-full">{s}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => handleToggle(job)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${job.isActive ? 'bg-green-50 text-green-700 hover:bg-green-100' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                    >
                      {job.isActive ? 'Active' : 'Inactive'}
                    </button>
                    <button onClick={() => openEdit(job)} className="p-2 text-gray-400 hover:text-[#194a9a] hover:bg-[#f0f4ff] rounded-lg transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    </button>
                    <button onClick={() => setDeleteConfirm(job.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Delete confirm */}
      {deleteConfirm !== null && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-xl">
            <h3 className="font-bold text-[#0f2e62] mb-2">Delete this job listing?</h3>
            <p className="text-gray-500 text-sm mb-5">This action cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteConfirm(null)} className="flex-1 py-2 border border-[#e8eeff] rounded-xl text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={() => handleDelete(deleteConfirm)} className="flex-1 py-2 bg-red-600 text-white rounded-xl text-sm font-semibold hover:bg-red-700">Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit/Create modal */}
      {modal.open && (
        <div className="fixed inset-0 bg-black/50 flex items-start justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl my-8 shadow-xl">
            <div className="flex items-center justify-between p-6 border-b border-[#e8eeff]">
              <h2 className="font-bold text-[#0f2e62] text-lg">{modal.job.id ? 'Edit Job' : 'New Job Listing'}</h2>
              <button onClick={closeModal} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-[#0f2e62] mb-1">Job Title</label>
                  <input value={modal.job.title ?? ''} onChange={e => setField('title', e.target.value)} className="w-full px-3 py-2.5 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a]" placeholder="e.g. Logistics Coordinator" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0f2e62] mb-1">Department</label>
                  <input value={modal.job.department ?? ''} onChange={e => setField('department', e.target.value)} className="w-full px-3 py-2.5 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a]" placeholder="e.g. Logistics & Freight" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0f2e62] mb-1">Location</label>
                  <input value={modal.job.location ?? ''} onChange={e => setField('location', e.target.value)} className="w-full px-3 py-2.5 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a]" placeholder="e.g. Dubai, UAE" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0f2e62] mb-1">Job Type</label>
                  <select value={modal.job.type ?? 'Full-Time'} onChange={e => setField('type', e.target.value)} className="w-full px-3 py-2.5 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a]">
                    <option>Full-Time</option>
                    <option>Part-Time</option>
                    <option>Contract</option>
                    <option>Internship</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0f2e62] mb-1">Display Order</label>
                  <input type="number" value={modal.job.displayOrder ?? 0} onChange={e => setField('displayOrder', parseInt(e.target.value) || 0)} className="w-full px-3 py-2.5 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a]" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0f2e62] mb-1">Description</label>
                <textarea value={modal.job.description ?? ''} onChange={e => setField('description', e.target.value)} rows={3} className="w-full px-3 py-2.5 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a] resize-none" placeholder="Describe the role and responsibilities..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0f2e62] mb-1">Skills / Requirements</label>
                <div className="flex gap-2 mb-2">
                  <input
                    value={skillInput}
                    onChange={e => setSkillInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addSkill() } }}
                    className="flex-1 px-3 py-2 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a]"
                    placeholder="Type a skill and press Enter"
                  />
                  <button onClick={addSkill} className="px-4 py-2 bg-[#f0f4ff] text-[#194a9a] text-sm font-semibold rounded-xl hover:bg-[#194a9a] hover:text-white transition-colors">Add</button>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(modal.job.skills ?? []).map(s => (
                    <span key={s} className="flex items-center gap-1 px-2.5 py-1 bg-[#f0f4ff] text-[#194a9a] text-xs rounded-full">
                      {s}
                      <button onClick={() => removeSkill(s)} className="text-[#194a9a]/60 hover:text-red-500 ml-0.5">×</button>
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={modal.job.isActive ?? true} onChange={e => setField('isActive', e.target.checked)} className="sr-only peer" />
                  <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-5 peer-checked:bg-[#194a9a] after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
                </label>
                <span className="text-sm text-gray-600">Active (visible on the Careers page)</span>
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t border-[#e8eeff]">
              <button onClick={closeModal} className="flex-1 py-2.5 border border-[#e8eeff] rounded-xl text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} disabled={saving || !modal.job.title || !modal.job.department || !modal.job.location || !modal.job.description} className="flex-1 py-2.5 bg-[#194a9a] text-white rounded-xl text-sm font-semibold hover:bg-[#0f2e62] transition-colors disabled:opacity-50">
                {saving ? 'Saving…' : modal.job.id ? 'Save Changes' : 'Create Job'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
