const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8000').replace(/\/$/, '')

export type ApiError = Error & { status?: number }

type RequestOptions = Omit<RequestInit, 'body'> & { body?: BodyInit | unknown; skipAuth?: boolean }

export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { body, headers, skipAuth, ...init } = options
  const token = localStorage.getItem('meetmind.accessToken')
  const requestHeaders = new Headers(headers)
  if (token && !skipAuth) requestHeaders.set('Authorization', `Bearer ${token}`)
  if (body && !(body instanceof FormData) && !requestHeaders.has('Content-Type')) {
    requestHeaders.set('Content-Type', 'application/json')
  }

  let response: Response
  try {
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      headers: requestHeaders,
      body: body && !(body instanceof FormData) ? JSON.stringify(body) : body as BodyInit | undefined,
    })
  } catch {
    throw Object.assign(new Error('Unable to reach the API. Please try again.'), { status: 0 }) as ApiError
  }

  if (!response.ok) {
    const payload = await response.json().catch(() => null)
    const message = payload?.detail ?? payload?.message ?? `Request failed (${response.status})`
    throw Object.assign(new Error(message), { status: response.status }) as ApiError
  }
  if (response.status === 204) return undefined as T
  return response.json() as Promise<T>
}

export type TokenResponse = { access_token: string; refresh_token: string; expires_in: number }

export function saveSession(session: TokenResponse) {
  localStorage.setItem('meetmind.accessToken', session.access_token)
  localStorage.setItem('meetmind.refreshToken', session.refresh_token)
}

export function clearSession() {
  localStorage.removeItem('meetmind.accessToken')
  localStorage.removeItem('meetmind.refreshToken')
}

export function isAuthenticated() {
  return Boolean(localStorage.getItem('meetmind.accessToken'))
}
