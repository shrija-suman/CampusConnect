import type { Club } from '../types'
import { Icon } from '../lib/icons'

interface Props { c: Club; eventCount: number; onOpen: (id: string, tab: 'details' | 'events') => void }

export default function ClubCard({ c, eventCount, onOpen }: Props) {
  return (
    <div className="card cc">
      
<div className="img" style={{ height: 180 }}>
  <div
    style={{
      width: '100%',
      height: '100%',
      backgroundColor:
        c.id === 'club_acm' || c.id === 'club_ieee'
          ? '#FFFFFF'
          : 'transparent',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
<img
  src={c.logoUrl}
  alt={c.name}
  loading="lazy"
  onError={e => e.currentTarget.remove()}
  style={{
    width: c.id === 'club_acm' || c.id === 'club_ieee' ? '80%' : '100%',
    height: c.id === 'club_acm' || c.id === 'club_ieee' ? '80%' : '100%',
    objectFit: c.id === 'club_acm' || c.id === 'club_ieee' ? 'contain' : 'cover'
  }}
/>
  </div>

  <div className="pillm">
    <Icon n="users" />{c.memberCount} members
  </div>
</div>

      <div className="body">
        <h3 className="serif title">{c.name}</h3>
        <p className="desc">{c.description}</p>
        <div className="meta"><div><Icon n="cal" /><span>{eventCount} event{eventCount !== 1 ? 's' : ''} hosted</span></div></div>
        <div className="btns">
          <button className="btn btn-ol" onClick={() => onOpen(c.id, 'details')}>View Details</button>
          <button className="btn btn-sc" onClick={() => onOpen(c.id, 'events')}>Browse Events</button>
        </div>
      </div>
    </div>
  )
}
