import { useEffect, useState } from 'react'
import type { Club, EventItem, Page } from './types'
import { api } from './lib/api'
import { useAuth } from './hooks/useAuth'
import { useTheme } from './hooks/useTheme'
import { useToast } from './hooks/useToast'
import Auth from './pages/Auth'
import Events from './pages/Events'
import Clubs from './pages/Clubs'
import Outreach from './pages/Outreach'
import Navbar from './components/Navbar'
import ClubModal from './components/ClubModal'
import RegistrationsModal from './components/RegistrationsModal'
import ThemePicker from './components/ThemePicker'

export default function App() {
  const { toasts, toast } = useToast()
  const auth = useAuth(toast)
  const theme = useTheme()
  const [clubs, setClubs] = useState<Club[]>([])
  const [events, setEvents] = useState<EventItem[]>([])
  const [regs, setRegs] = useState<Set<string>>(new Set())
  const [page, setPage] = useState<Page>('events')
  const [modal, setModal] = useState<{ id: string; tab: 'details' | 'events' } | null>(null)
  const [showRegs, setShowRegs] = useState(false)

  useEffect(() => {
    if (!auth.user) return
    Promise.all([api<Club[]>('/clubs'), api<EventItem[]>('/events'), api<{ eventId: string }[]>('/registrations')])
      .then(([c, e, r]) => { setClubs(c); setEvents(e); setRegs(new Set(r.map(x => x.eventId))) })
      .catch(e => toast(e.message, 'error'))
  }, [auth.user]) // eslint-disable-line

  const register = async (id: string) => {
    if (regs.has(id)) return toast('Already registered!', 'error')
    try {
      const updated = await api<EventItem>('/registrations', { method: 'POST', body: { eventId: id } })
      setRegs(new Set(regs).add(id))
      setEvents(events.map(e => (e.id === id ? updated : e)))
      toast(`Registered for ${updated.title}! See you there 🎉`)
    } catch (e) { toast((e as Error).message, 'error') }
  }
  const logout = () => { auth.logout(); setModal(null); setShowRegs(false); setRegs(new Set()); toast('Signed out. See you soon!') }
  const club = modal ? clubs.find(c => c.id === modal.id) : undefined

  if (!auth.ready) return null
  return (
    <>
      {!auth.user ? <Auth auth={auth} /> : (
        <div id="app" className="on">
          <Navbar page={page} setPage={setPage} evCount={events.length} clCount={clubs.length} user={auth.user} onLogout={logout} />
          {page === 'events' && <Events events={events} clubs={clubs} regs={regs} user={auth.user} onRegister={register} onShowRegs={() => setShowRegs(true)} />}
          {page === 'clubs' && <Clubs clubs={clubs} events={events} onOpen={(id, tab) => setModal({ id, tab })} />}
          {page === 'outhouse' && <Outreach toast={toast} />}
          <footer>© 2026 CampusConnect — your campus, all in one place.</footer>
        </div>
      )}
      {club && modal && <ClubModal key={club.id + modal.tab} club={club} initialTab={modal.tab} events={events} regs={regs} onRegister={register} onClose={() => setModal(null)} />}
      {showRegs && <RegistrationsModal events={events.filter(e => regs.has(e.id))} onClose={() => setShowRegs(false)} />}
      <ThemePicker current={theme.key} onPick={theme.setKey} />
      <div id="toasts">{toasts.map(t => <div key={t.id} className={'toast ' + t.type}>{t.msg}</div>)}</div>
    </>
  )
}