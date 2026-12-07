import { useEffect } from 'react'
import type { EventItem } from '../types'
import { fmtD, fmtT } from '../lib/format'
import { Icon } from '../lib/icons'

interface Props { events: EventItem[]; onClose: () => void }

export default function RegistrationsModal({ events, onClose }: Props) {
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])

  const list = [...events].sort((a, b) => +new Date(a.eventDate) - +new Date(b.eventDate))

  return (
    <div className="ov open" onClick={e => { if (e.target === e.currentTarget) onClose() }}>
      <div className="card modal">
        <div className="mh">
          <h3 className="serif">My Registrations ({list.length})</h3>
          <button className="x" onClick={onClose}>✕</button>
        </div>
        <div className="mb">
          {list.length ? (
            <>
              <p style={{ fontSize: '.88rem', color: 'var(--mu)', marginBottom: '1.1rem' }}>
                You're registered for <b>{list.length}</b> event{list.length !== 1 ? 's' : ''}.
              </p>
              {list.map(e => (
                <div className="ep" key={e.id}>
                  <div>
                    <b className="serif" style={{ fontSize: '1.3rem', fontWeight: 400 }}>{e.title}</b>
                    <div className="ep-m">
                      <span><Icon n="cal" />{fmtD(e.eventDate)} · {fmtT(e.eventDate)}</span>
                      <span><Icon n="pin" />{e.venue}</span>
                    </div>
                  </div>
                  <div className="ep-r"><span className={'bdg c-' + e.category}>{e.category}</span></div>
                </div>
              ))}
            </>
          ) : (
            <div className="empty" style={{ padding: '2rem 0' }}>
              <h3 className="serif">Nothing yet</h3>
              <p>You haven't registered for any events yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}