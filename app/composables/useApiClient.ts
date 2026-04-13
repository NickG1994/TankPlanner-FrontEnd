import axios from 'axios'
import { useRuntimeConfig } from '#app'
import { useAuthStore } from '~/../stores/auth'

export function useApiClient() {
  const config = useRuntimeConfig()
  const base = config.public.apiBase || ''
  const auth = useAuthStore()

  const client = axios.create({ baseURL: base, timeout: 10000 })

  client.interceptors.request.use((req) => {
    if (auth.token) req.headers = { ...(req.headers || {}), Authorization: `Bearer ${auth.token}` }
    return req
  })

  return client
}
