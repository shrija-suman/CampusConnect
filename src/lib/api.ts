
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ''

export const getToken = () => {
  try {
    return localStorage.getItem('cc_token')
  } catch {
    return null
  }
}

export const setToken = (t: string | null) => {
  try {
    t ? localStorage.setItem('cc_token', t) : localStorage.removeItem('cc_token')
  } catch {
    /* ignore */
  }
}

export async function api<T>(
  path: string,
  opt: { method?: string; body?: unknown } = {}
): Promise<T> {
  const t = getToken()
  let res: Response

  try {
    res = await fetch(`${API_BASE_URL}/api${path}`, {
      method: opt.method || 'GET',
      headers: {
        'Content-Type': 'application/json',
        ...(t ? { Authorization: 'Bearer ' + t } : {}),
      },
      body: opt.body ? JSON.stringify(opt.body) : undefined,
    })
  } catch {
    throw new Error("Can't reach the server — is the backend running?")
  }

  const data = await res.json().catch(() => ({}))

  if (!res.ok) throw new Error(data.error || 'Request failed')

  return data as T
}
