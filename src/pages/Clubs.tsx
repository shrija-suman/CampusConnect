import { useState } from 'react'
import type { Club, EventItem } from '../types'
import ClubCard from '../components/ClubCard'
import { Icon } from '../lib/icons'

interface Props { clubs: Club[]; events: EventItem[]; onOpen: (id: string, tab: 'details' | 'events') => void }

export default function Clubs({ clubs, events, onOpen }: Props) {
  const [q, setQ] = useState('')
  const list = clubs.filter(c => c.isActive && c.name.toLowerCase().includes(q.toLowerCase())).sort((a, b) => b.memberCount - a.memberCount)
  return (
    <div className="page active"><div className="wrap">
      <div className="hero">
        <div className="tag">Clubs &amp; Societies</div>
        <h1 className="serif">Find your <em>community.</em></h1>
        <p>Explore active clubs, meet the leadership, and discover their events.</p>
      </div>
      <div className="card filters" style={{ gridTemplateColumns: '1fr' }}>
        <div className="fw"><Icon n="search" /><input className="inp" placeholder="Search clubs…" value={q} onChange={e => setQ(e.target.value)} /></div>
      </div>
      <div className="grid">
        {list.length ? list.map(c => <ClubCard key={c.id} c={c} eventCount={events.filter(e => e.clubId === c.id).length} onOpen={onOpen} />)
          : <div className="empty"><h3 className="serif">No clubs found</h3><p>Try another search.</p></div>}
      </div>
    </div></div>
  )
}
