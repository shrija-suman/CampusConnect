import { useEffect, useState } from 'react'
import type { ToastFn, User } from '../types'
import { api, getToken, setToken } from '../lib/api'

export interface SignupForm { fn: string; ln: string; reg: string; ph: string; em: string; pass: string }
interface AuthRes { token: string; user: User }

export function useAuth(toast: ToastFn) {
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!getToken()) { setReady(true); return }
    api<User>('/auth/me').then(setUser).catch(() => setToken(null)).finally(() => setReady(true))
  }, [])

  const done = (r: AuthRes, msg: string) => { setToken(r.token); setUser(r.user); toast(msg) }
  const fail = (e: unknown) => toast((e as Error).message, 'error')

  const signup = async (f: SignupForm) => {
    const { fn, ph, em, pass, reg } = f
    if (!fn || !reg || !ph || !em || !pass) return toast('Please fill in all fields', 'error')
    if (!/^\d{10}$/.test(ph)) return toast('Enter a valid 10-digit phone number', 'error')
    if (!/\S+@\S+\.\S+/.test(em)) return toast('Enter a valid email address', 'error')
    if (pass.length < 6) return toast('Password must be at least 6 characters long', 'error')
    try { done(await api<AuthRes>('/auth/signup', { method: 'POST', body: f }), 'Welcome to CampusConnect, ' + fn + '! 🎉') } catch (e) { fail(e) }
  }
  const login = async (reg: string, pass: string) => {
    if (!reg || !pass) return toast('Please enter your registration number and password', 'error')
    try { const r = await api<AuthRes>('/auth/login', { method: 'POST', body: { reg, pass } }); done(r, 'Welcome back, ' + r.user.firstName + '!') } catch (e) { fail(e) }
  }
  const logout = () => { setToken(null); setUser(null) }
  return { user, ready, signup, login, logout }
}
