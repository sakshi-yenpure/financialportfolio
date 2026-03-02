import { authHeader } from './auth.js'

const base = ''

async function req(path, opts = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(opts.headers || {})
  }
  if (opts.auth !== false) Object.assign(headers, authHeader())
  const res = await fetch(base + path, { ...opts, headers })
  if (!res.ok) {
    let msg = 'Request failed'
    try { msg = (await res.json()).detail || msg } catch {}
    throw new Error(msg)
  }
  if (res.status === 204) return null
  return res.json()
}

export const API = {
  signup: (data) => req('/api/auth/signup/', { method: 'POST', body: JSON.stringify(data), auth: false }),
  token: (data) => req('/api/auth/token/', { method: 'POST', body: JSON.stringify(data), auth: false }),
  portfolios: {
    list: () => req('/api/portfolios/'),
    create: (data) => req('/api/portfolios/', { method: 'POST', body: JSON.stringify(data) }),
    stocks: (pkey) => req(`/api/portfolios/${pkey}/stocks/`)
  },
  stocks: {
    list: (pkey) => req(`/api/stocks/?portfolio=${encodeURIComponent(pkey)}`),
    create: (data) => req('/api/stocks/', { method: 'POST', body: JSON.stringify(data) }),
    opportunity: (id) => req(`/api/stocks/${id}/opportunity/`),
    yfList: (sector) => req(`/api/stocks/yf/?sector=${encodeURIComponent(sector)}`),
    refreshPrices: (pkey) => req('/api/stocks/refresh_prices/', { method: 'POST', body: JSON.stringify({ portfolio: pkey }) })
  },
  staff: {
    list: () => req('/api/staff/')
  }
}
