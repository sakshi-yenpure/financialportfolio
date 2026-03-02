const KEY = 'jwt'

export function setToken(tokens) {
  localStorage.setItem(KEY, JSON.stringify(tokens))
}

export function getToken() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return null
    const obj = JSON.parse(raw)
    return obj?.access || null
  } catch {
    return null
  }
}

export function clearToken() {
  localStorage.removeItem(KEY)
}

export function authHeader() {
  const token = getToken()
  return token ? { 'Authorization': `Bearer ${token}` } : {}
}

