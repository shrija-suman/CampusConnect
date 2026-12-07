import { useEffect, useRef, useState } from 'react'
import type { Page, User } from '../types'
import { inits } from '../lib/format'
import { Icon } from '../lib/icons'

interface Props { page: Page; setPage: (p: Page) => void; evCount: number; clCount: number; user: User; onLogout: () => void }

export default function Navbar({ page, setPage, evCount, clCount, user, onLogout }: Props) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const h = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('click', h); return () => document.removeEventListener('click', h)
  }, [])
  const tab = (p: Page, label: string, n?: number) => (
    <button className={'link' + (page === p ? ' active' : '')} onClick={() => { setPage(p); window.scrollTo(0, 0) }}>
      {label}{n !== undefined && <span className="badge-n">{n}</span>}
    </button>
  )
  return (
    <header><div className="nav">
      <div className="logo"><div className="logo-mark">C</div><div className="serif logo-name">CampusConnect</div></div>
      <div className="links">{tab('events', 'Events', evCount)}{tab('clubs', 'Clubs', clCount)}{tab('outhouse', 'Outhouse')}</div>
      <div ref={ref} className={'pill' + (open ? ' open' : '')} onClick={() => setOpen(!open)}>
        <div className="av">{inits(user.name)}</div><span className="pill-name">{user.firstName}</span>
        <div className="card drop" onClick={e => e.stopPropagation()}>
          <div className="drop-h"><b>{user.name}</b><span>{user.regNo}</span><span>{user.email}</span><span>{user.phone}</span></div>
          <button className="drop-i" onClick={onLogout}><Icon n="logout" />Sign Out</button>
        </div>
      </div>
    </div></header>
  )
}
