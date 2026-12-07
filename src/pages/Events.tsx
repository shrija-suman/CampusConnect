import { useState } from 'react'
import type { Club, EventItem, User } from '../types'
import EventCard from '../components/EventCard'
import { Icon } from '../lib/icons'

interface Props { events: EventItem[]; clubs: Club[]; regs: Set<string>; user: User; onRegister: (id: string) => void; onShowRegs: () => void }

export default function Events({ events, clubs, regs, user, onRegister, onShowRegs }: Props) {
  const [q, setQ] = useState(''), [cat, setCat] = useState(''), [club, setClub] = useState(''), [date, setDate] = useState('')
  const list = events.filter(e =>
    (e.title + e.description + e.venue).toLowerCase().includes(q.toLowerCase()) &&
    (!cat || e.category === cat) && (!club || e.clubId === club) &&
    (!date || new Date(e.eventDate).toDateString() === new Date(date + 'T00:00').toDateString()))
  const h = new Date().getHours(), greet = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
  return (
    <div className="page active"><div className="wrap">
      <div className="hero">
        <div className="tag">Campus Events 2026</div>
        <h1 className="serif">{greet}, {user.firstName}! <em>What's happening today?</em></h1>
        <p>All your campus events in one place — no more scrolling through group chats.</p>
      </div>
      <div className="stats">
        <div className="chip"><b>{events.filter(e => e.status === 'approved').length}</b> active events</div>
        <div className="chip"><b>{clubs.filter(c => c.isActive).length}</b> clubs</div>
        <button className="chip" onClick={onShowRegs}>my registrations </button>
      </div>
      <div className="card filters">
        <div className="fw"><Icon n="search" /><input className="inp" placeholder="Search events…" value={q} onChange={e => setQ(e.target.value)} /></div>
        <div className="fw"><Icon n="filter" />
          <select className="inp" value={cat} onChange={e => setCat(e.target.value)}>
            <option value="">All Categories</option>
            {['academic', 'sports', 'cultural', 'technical', 'social'].map(c => <option key={c} value={c}>{c[0].toUpperCase() + c.slice(1)}</option>)}
          </select></div>
        <div className="fw"><Icon n="users" />
          <select className="inp" value={club} onChange={e => setClub(e.target.value)}>
            <option value="">All Clubs</option>{clubs.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select></div>
        <div className="fw"><Icon n="cal" /><input className="inp" type="date" value={date} onChange={e => setDate(e.target.value)} /></div>
      </div>
      <div className="grid">
        {list.length ? list.map(e => <EventCard key={e.id} e={e} clubName={clubs.find(c => c.id === e.clubId)?.name} reg={regs.has(e.id)} onRegister={onRegister} />)
          : <div className="empty"><h3 className="serif">No events found</h3><p>Try adjusting your filters.</p></div>}
      </div>
    </div></div>
  )
}