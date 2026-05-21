import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { useState, useEffect, useCallback } from 'react'
import { getUser, logout } from '@netlify/identity'
import { AdminSidebar } from './index.js'

export const Route = createFileRoute('/admin/offers')({
  component: AdminOffersPage,
})

type Offer = {
  id: number
  title: string
  subtitle: string
  description: string
  icon: string
  color: string
  features: string[]
  isActive: boolean
  displayOrder: number
}

const emptyOffer: Omit<Offer, 'id'> = {
  title: '',
  subtitle: '',
  description: '',
  icon: '',
  color: '#194a9a',
  features: [],
  isActive: true,
  displayOrder: 0,
}

const PRESET_COLORS = ['#194a9a', '#e30613', '#1a9a52', '#d4a843', '#7c3aed', '#0891b2', '#ea580c', '#0f2e62']

export default function AdminOffersPage() {
  const navigate = useNavigate()
  const [user, setUser] = useState<{ email: string } | null>(null)
  const [offers, setOffers] = useState<Offer[]>([])
  const [loading, setLoading] = useState(true)
  const [modal, setModal] = useState<{ open: boolean; offer: Partial<Offer> & { id?: number } }>({ open: false, offer: emptyOffer })
  const [saving, setSaving] = useState(false)
  const [featureInput, setFeatureInput] = useState('')
  const [deleteConfirm, setDeleteConfirm] = useState<number | null>(null)

  useEffect(() => {
    getUser().then(u => {
      if (!u) { navigate({ to: '/admin/login' }); return }
      const roles: string[] = u.app_metadata?.roles ?? []
      if (!roles.includes('admin')) { navigate({ to: '/admin/login' }); return }
      setUser({ email: u.email ?? '' })
    })
  }, [navigate])

  const fetchOffers = useCallback(() => {
    fetch('/api/offers', { credentials: 'include' })
      .then(r => r.json())
      .then(data => { setOffers(data); setLoading(false) })
  }, [])

  useEffect(() => { if (user) fetchOffers() }, [user, fetchOffers])

  function openCreate() {
    setFeatureInput('')
    setModal({ open: true, offer: { ...emptyOffer } })
  }

  function openEdit(offer: Offer) {
    setFeatureInput('')
    setModal({ open: true, offer: { ...offer } })
  }

  function closeModal() {
    setModal({ open: false, offer: emptyOffer })
    setFeatureInput('')
  }

  function setField<K extends keyof Offer>(key: K, value: Offer[K]) {
    setModal(m => ({ ...m, offer: { ...m.offer, [key]: value } }))
  }

  function addFeature() {
    const f = featureInput.trim()
    if (!f) return
    const current = modal.offer.features ?? []
    if (!current.includes(f)) setField('features', [...current, f])
    setFeatureInput('')
  }

  function removeFeature(feat: string) {
    setField('features', (modal.offer.features ?? []).filter(f => f !== feat))
  }

  async function handleSave() {
    const { id, ...body } = modal.offer
    setSaving(true)
    const url = id ? `/api/offers/${id}` : '/api/offers'
    const method = id ? 'PUT' : 'POST'
    await fetch(url, {
      method,
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    })
    setSaving(false)
    closeModal()
    fetchOffers()
  }

  async function handleDelete(id: number) {
    await fetch(`/api/offers/${id}`, { method: 'DELETE', credentials: 'include' })
    setDeleteConfirm(null)
    fetchOffers()
  }

  async function handleToggle(offer: Offer) {
    await fetch(`/api/offers/${offer.id}`, {
      method: 'PUT',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...offer, isActive: !offer.isActive }),
    })
    fetchOffers()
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
              <h1 className="font-display text-2xl font-bold text-[#0f2e62]">Service Offerings</h1>
              <p className="text-gray-500 text-sm mt-1">Manage the business sectors shown on the Offers page</p>
            </div>
            <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 bg-[#194a9a] text-white text-sm font-semibold rounded-xl hover:bg-[#0f2e62] transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              Add Offer
            </button>
          </div>

          {loading ? (
            <div className="flex items-center justify-center h-40">
              <div className="w-8 h-8 border-4 border-[#194a9a] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : offers.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-2xl border border-[#e8eeff]">
              <p className="text-gray-400 mb-4">No service offerings yet.</p>
              <button onClick={openCreate} className="btn-blue text-sm">Add First Offer</button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-4">
              {offers.map(offer => (
                <div key={offer.id} className="bg-white rounded-xl border border-[#e8eeff] p-5">
                  <div className="flex items-start gap-3 mb-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                      style={{ background: `${offer.color}18`, border: `1px solid ${offer.color}30` }}
                    >
                      {offer.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-bold text-[#0f2e62]">{offer.title}</h3>
                        {!offer.isActive && <span className="px-2 py-0.5 text-xs rounded-full bg-gray-100 text-gray-400">Inactive</span>}
                      </div>
                      <p className="text-xs font-semibold" style={{ color: offer.color }}>{offer.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-3">{offer.description}</p>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {offer.features.slice(0, 3).map(f => (
                      <span key={f} className="px-2 py-0.5 bg-[#f0f4ff] text-[#194a9a] text-xs rounded-full">{f}</span>
                    ))}
                    {offer.features.length > 3 && <span className="px-2 py-0.5 bg-gray-100 text-gray-400 text-xs rounded-full">+{offer.features.length - 3} more</span>}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggle(offer)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${offer.isActive ? 'bg-green-50 text-green-700 hover:bg-green-100' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}
                    >
                      {offer.isActive ? 'Active' : 'Inactive'}
                    </button>
                    <button onClick={() => openEdit(offer)} className="p-1.5 text-gray-400 hover:text-[#194a9a] hover:bg-[#f0f4ff] rounded-lg transition-colors">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    </button>
                    <button onClick={() => setDeleteConfirm(offer.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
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
            <h3 className="font-bold text-[#0f2e62] mb-2">Delete this offering?</h3>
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
              <h2 className="font-bold text-[#0f2e62] text-lg">{modal.offer.id ? 'Edit Offering' : 'New Service Offering'}</h2>
              <button onClick={closeModal} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-[#0f2e62] mb-1">Title</label>
                  <input value={modal.offer.title ?? ''} onChange={e => setField('title', e.target.value)} className="w-full px-3 py-2.5 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a]" placeholder="e.g. Logistics & Freight" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0f2e62] mb-1">Subtitle</label>
                  <input value={modal.offer.subtitle ?? ''} onChange={e => setField('subtitle', e.target.value)} className="w-full px-3 py-2.5 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a]" placeholder="e.g. Global Supply Chain Solutions" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0f2e62] mb-1">Icon (emoji)</label>
                  <input value={modal.offer.icon ?? ''} onChange={e => setField('icon', e.target.value)} className="w-full px-3 py-2.5 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a]" placeholder="e.g. 🚢" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0f2e62] mb-1">Accent Color</label>
                <div className="flex items-center gap-3">
                  <div className="flex gap-2 flex-wrap">
                    {PRESET_COLORS.map(c => (
                      <button
                        key={c}
                        onClick={() => setField('color', c)}
                        className="w-7 h-7 rounded-full border-2 transition-transform hover:scale-110"
                        style={{ backgroundColor: c, borderColor: modal.offer.color === c ? '#0f2e62' : 'transparent' }}
                      />
                    ))}
                  </div>
                  <input
                    type="color"
                    value={modal.offer.color ?? '#194a9a'}
                    onChange={e => setField('color', e.target.value)}
                    className="w-8 h-8 rounded-lg cursor-pointer border border-[#e8eeff]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0f2e62] mb-1">Description</label>
                <textarea value={modal.offer.description ?? ''} onChange={e => setField('description', e.target.value)} rows={3} className="w-full px-3 py-2.5 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a] resize-none" placeholder="Describe the service offering..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0f2e62] mb-1">Feature Bullets</label>
                <div className="flex gap-2 mb-2">
                  <input
                    value={featureInput}
                    onChange={e => setFeatureInput(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addFeature() } }}
                    className="flex-1 px-3 py-2 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a]"
                    placeholder="Type a feature and press Enter"
                  />
                  <button onClick={addFeature} className="px-4 py-2 bg-[#f0f4ff] text-[#194a9a] text-sm font-semibold rounded-xl hover:bg-[#194a9a] hover:text-white transition-colors">Add</button>
                </div>
                <div className="space-y-1.5">
                  {(modal.offer.features ?? []).map((f, i) => (
                    <div key={f} className="flex items-center gap-2 px-3 py-1.5 bg-[#f8faff] rounded-lg text-sm text-gray-600">
                      <span className="text-[#194a9a] font-bold text-xs w-4">{i + 1}.</span>
                      <span className="flex-1">{f}</span>
                      <button onClick={() => removeFeature(f)} className="text-gray-400 hover:text-red-500">×</button>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#0f2e62] mb-1">Display Order</label>
                <input type="number" value={modal.offer.displayOrder ?? 0} onChange={e => setField('displayOrder', parseInt(e.target.value) || 0)} className="w-32 px-3 py-2.5 border border-[#e8eeff] rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#194a9a]/30 focus:border-[#194a9a]" />
              </div>
              <div className="flex items-center gap-3">
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={modal.offer.isActive ?? true} onChange={e => setField('isActive', e.target.checked)} className="sr-only peer" />
                  <div className="w-10 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-5 peer-checked:bg-[#194a9a] after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all"></div>
                </label>
                <span className="text-sm text-gray-600">Active (visible on the Offers page)</span>
              </div>
            </div>
            <div className="flex gap-3 p-6 border-t border-[#e8eeff]">
              <button onClick={closeModal} className="flex-1 py-2.5 border border-[#e8eeff] rounded-xl text-sm text-gray-600 hover:bg-gray-50">Cancel</button>
              <button onClick={handleSave} disabled={saving || !modal.offer.title || !modal.offer.description} className="flex-1 py-2.5 bg-[#194a9a] text-white rounded-xl text-sm font-semibold hover:bg-[#0f2e62] transition-colors disabled:opacity-50">
                {saving ? 'Saving…' : modal.offer.id ? 'Save Changes' : 'Create Offering'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
