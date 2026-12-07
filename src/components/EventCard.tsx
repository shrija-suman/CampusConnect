import type { EventItem } from '../types'
import { fmtD, fmtT } from '../lib/format'
import { Icon } from '../lib/icons'

export function RegButton({ e, reg, onRegister, small }: { e: EventItem; reg: boolean; onRegister: (id: string) => void; small?: boolean }) {
  const full = e.registrationLimit - e.currentRegistrations <= 0
  const cls = reg ? 'btn-done' : full ? 'btn-sc btn-full' : 'btn-sc'
  return (
    <button className={'btn ' + cls} style={small ? { padding: '.4rem .9rem', fontSize: '.72rem' } : undefined} disabled={reg || full} onClick={() => onRegister(e.id)}>
      {reg ? '✓ Registered' : full ? 'Full' : 'Register'}
    </button>
  )
}

interface Props { e: EventItem; clubName?: string; reg: boolean; onRegister: (id: string) => void }

export default function EventCard({ e, clubName, reg, onRegister }: Props) {
  const spots = e.registrationLimit - e.currentRegistrations, full = spots <= 0
  const pct = Math.round((e.currentRegistrations / e.registrationLimit) * 100)
  return (
    <div className="card ec">
      <div className="img">
        <img src={e.imageUrl} alt={e.title} loading="lazy" onError={ev => ev.currentTarget.remove()} />
        <div className="badges"><span className={'bdg c-' + e.category}>{e.category}</span><span className={'bdg c-' + e.status}>{e.status}</span></div>
      </div>
      <div className="body">
        <h3 className="serif title">{e.title}</h3>
        <p className="desc">{e.description}</p>
        <div className="meta">
          <div><Icon n="cal" /><span>{fmtD(e.eventDate)} · {fmtT(e.eventDate)}</span></div>
          <div><Icon n="pin" /><span>{e.venue}</span></div>
          <div><Icon n="users" /><span>{e.currentRegistrations} / {e.registrationLimit} registered{clubName ? ' · ' + clubName : ''}</span></div>
          <div><Icon n="clock" /><span className={spots <= 5 && !full ? 'warn' : ''}>{full ? 'Fully booked' : spots + ' spots left'}</span></div>
        </div>
        {e.status === 'approved' && (
          <div className="foot"><div className="bar"><i style={{ width: pct + '%' }} /></div><RegButton e={e} reg={reg} onRegister={onRegister} /></div>
        )}
      </div>
    </div>
  )
}
