import { useState } from 'react'
import type { useAuth } from '../hooks/useAuth'

export default function Auth({ auth }: { auth: ReturnType<typeof useAuth> }) {
  const [tab, setTab] = useState<'login' | 'signup'>('login')
  const [li, setLi] = useState({ reg: '', pass: '' })
  const [su, setSu] = useState({ fn: '', ln: '', reg: '', ph: '', em: '', pass: '' })
  const f = (k: keyof typeof su, label: string, ph: string, type = 'text') => (
    <div><label>{label}</label><input className="inp" type={type} placeholder={ph} value={su[k]} onChange={e => setSu({ ...su, [k]: e.target.value })} /></div>
  )
  return (
    <div id="auth">
      <div className="card auth-card">
        <div className="logo"><div className="logo-mark">C</div><div className="serif logo-name">CampusConnect</div></div>
        <p style={{ fontSize: '.85rem', color: 'var(--mu)', marginTop: '.6rem' }}>Your campus, all in one place.</p>
        <div className="tabs">
          <button className={'tab' + (tab === 'login' ? ' active' : '')} onClick={() => setTab('login')}>Sign In</button>
          <button className={'tab' + (tab === 'signup' ? ' active' : '')} onClick={() => setTab('signup')}>Sign Up</button>
        </div>
        {tab === 'login' ? (
          <div className="form show">
            <div><label>Registration Number</label><input className="inp" placeholder="e.g. 22BCS045" value={li.reg} onChange={e => setLi({ ...li, reg: e.target.value })} /></div>
            <div><label>Password</label><input className="inp" type="password" placeholder="Enter password" value={li.pass} onChange={e => setLi({ ...li, pass: e.target.value })} /></div>
            <button className="btn btn-sc btn-lg" onClick={() => auth.login(li.reg.trim(), li.pass.trim())}>Sign In →</button>
            <p className="switch">No account? <button onClick={() => setTab('signup')}>Create one</button></p>
          </div>
        ) : (
          <div className="form show">
            <div className="row2">{f('fn', 'First Name', 'Daisy')}{f('ln', 'Last Name', 'Jones')}</div>
            {f('reg', 'Registration Number', 'e.g. 22BCS045')}
            {f('ph', 'Phone Number', '10-digit mobile', 'tel')}
            {f('em', 'College Email', 'roll@muj.manipal.edu', 'email')}
            {f('pass', 'Password', 'Min. 6 characters', 'password')}
            <button className="btn btn-sc btn-lg" onClick={() => auth.signup({ fn: su.fn.trim(), ln: su.ln.trim(), reg: su.reg.trim(), ph: su.ph.trim(), em: su.em.trim(), pass: su.pass.trim() })}>Create Account →</button>
            <p className="switch">Have an account? <button onClick={() => setTab('login')}>Sign in</button></p>
          </div>
        )}
      </div>
    </div>
  )
}
