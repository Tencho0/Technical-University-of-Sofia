import axios from 'axios'

// All requests go to /api; in development Vite proxies them to the backend
export const api = axios.create({ baseURL: '/api' })

export function isNotFound(error: unknown): boolean {
  return axios.isAxiosError(error) && error.response?.status === 404
}
