import { useState } from 'react'
import { THEMES } from '../hooks/useTheme'

export default function ThemePicker({ current, onPick }: { current: string; onPick: (k: string) => void }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className="btn btn-pr" id="tbtn" onClick={() => setOpen(!open)}>🎨 Themes</button>
      <div className={'card' + (open ? ' open' : '')} id="tpanel">
        <h4>Pick a palette</h4>
        {THEMES.map(t => (
          <button key={t.key} className={'tb' + (t.key === current ? ' on' : '')} onClick={() => onPick(t.key)}>
            <i><s style={{ background: t.bg }} /><s style={{ background: t.pr }} /><s style={{ background: t.sc }} /></i>{t.name}
          </button>
        ))}
      </div>
    </>
  )
}
