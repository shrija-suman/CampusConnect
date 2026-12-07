import { useEffect, useState } from 'react'
import type { Club, EventItem } from '../types'
import { fmtD, inits } from '../lib/format'
import { Icon } from '../lib/icons'
import { RegButton } from './EventCard'

interface Props { club: Club; initialTab: 'details' | 'events'; events: EventItem[]; regs: Set<string>; onRegister: (id: string) => void; onClose: () => void }

export default function ClubModal({ club: c, initialTab, events, regs, onRegister, onClose }: Props) {
  const [tab, setTab] = useState(initialTab)
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  const list = events.filter(e => e.clubId === c.id).sort((a, b) => +new Date(a.eventDate) - +new Date(b.eventDate))
  const grid: [string, string | number][] = [['Founded', c.founded], ['Category', c.category], ['Members', c.memberCount], ['Status', 'Active ✓']]
  return (
    <div className="ov open" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="card modal">
        <div className="mh"><h3 className="serif">{c.name}</h3><button className="x" onClick={onClose}>✕</button></div>
        <div className="mb">
          <img className="mimg" src={c.logoUrl} alt={c.name} onError={e => e.currentTarget.removeAttribute('src')} />
          <div className="tabs" style={{ marginTop: 0 }}>
            <button className={'tab' + (tab === 'details' ? ' active' : '')} onClick={() => setTab('details')}>Club Details</button>
            <button className={'tab' + (tab === 'events' ? ' active' : '')} onClick={() => setTab('events')}>Browse Events</button>
          </div>
          {tab === 'details' ? (
            <div className="sec active">
              <p style={{ fontSize: '.9rem', color: 'var(--mu)', lineHeight: 1.7 }}>{c.description}</p>
              <div className="pres"><div className="av">{inits(c.president.name)}</div><div><small>Club President</small><b>{c.president.name}</b><span>{c.president.regNo} · {c.president.email}</span></div></div>
              <div className="dg">{grid.map(([l, v]) => <div className="db" key={l}><small>{l}</small><b>{v}</b></div>)}</div>
              <div className="contact"><Icon n="mail" /><span>{c.email}</span></div>
              <div className="contact"><Icon n="ig" /><span>{c.instagram}</span></div>
            </div>
          ) : (
            <div className="sec active">
              {list.length ? list.map(e => (
                <div className="ep" key={e.id}>
                  <div><b className="serif" style={{ fontSize: '1.3rem', fontWeight: 400 }}>{e.title}</b>
                    <div className="ep-m"><span><Icon n="cal" />{fmtD(e.eventDate)}</span><span><Icon n="pin" />{e.venue}</span><span><Icon n="users" />{e.currentRegistrations}/{e.registrationLimit}</span></div></div>
                  <div className="ep-r"><span className={'bdg c-' + e.category}>{e.category}</span>{e.status === 'approved' && <RegButton e={e} small reg={regs.has(e.id)} onRegister={onRegister} />}</div>
                </div>
              )) : <div className="empty" style={{ padding: '2rem 0' }}>No events scheduled yet.</div>}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
