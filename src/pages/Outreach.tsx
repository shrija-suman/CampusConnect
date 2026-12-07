import { useEffect, useState } from 'react'
import type { OuthouseItem, ToastFn } from '../types'
import { FORM_URL } from '../lib/config'
import { api } from '../lib/api'

export default function Outreach({ toast }: { toast: ToastFn }) {
  const [items, setItems] = useState<OuthouseItem[]>([])
  useEffect(() => { api<OuthouseItem[]>('/outhouse').then(setItems).catch(e => toast(e.message, 'error')) }, []) // eslint-disable-line
  return (
    <div className="page active"><div className="wrap">
      <div className="hero">
        <div className="tag">Beyond Campus</div>
        <h1 className="serif">The <em>Outhouse.</em></h1>
        <p>City concerts, festivals, exhibitions, and experiences beyond the college gates.</p>
      </div>
      <div style={{ display: 'grid', gap: '1.5rem', paddingBottom: '4rem' }}>
        {items.map(o => (
          <div className="card oh" key={o.title}>
            <div><span className="oh-b">{o.badge}</span><h2 className="serif">{o.title}</h2><p>{o.text}</p></div>
            <button className="btn btn-sc" style={{ padding: '.8rem 1.6rem', fontSize: '.82rem' }}
              onClick={() => o.form ? window.open(FORM_URL, '_blank') : toast(o.notify || 'Stay tuned!')}>
              {o.form ? 'Register' : 'Notify Me'}
            </button>
          </div>
        ))}
      </div>
    </div></div>
  )
}
