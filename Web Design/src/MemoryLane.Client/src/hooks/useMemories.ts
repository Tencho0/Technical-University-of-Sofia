import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../api/client'
import type { Memory, MemoryInput } from '../types/memory'

const memoriesKey = ['memories']

/** GET /api/memories */
export function useMemories() {
  return useQuery({
    queryKey: memoriesKey,
    queryFn: async () => (await api.get<Memory[]>('/memories')).data,
  })
}

/** GET /api/memories/{id} */
export function useMemory(id: number) {
  return useQuery({
    queryKey: [...memoriesKey, id],
    queryFn: async () => (await api.get<Memory>(`/memories/${id}`)).data,
    enabled: Number.isInteger(id),
  })
}

/** POST /api/memories */
export function useCreateMemory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (memory: MemoryInput) => (await api.post<Memory>('/memories', memory)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoriesKey }),
  })
}

/** PUT /api/memories/{id} */
export function useUpdateMemory(id: number) {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (memory: MemoryInput) =>
      (await api.put<Memory>(`/memories/${id}`, memory)).data,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: memoriesKey }),
  })
}

/** DELETE /api/memories/{id} */
export function useDeleteMemory() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/memories/${id}`)
    },
    onSuccess: (_data, id) => {
      // Drop the deleted memory from the cache and refresh only the list
      queryClient.removeQueries({ queryKey: [...memoriesKey, id] })
      return queryClient.invalidateQueries({ queryKey: memoriesKey, exact: true })
    },
  })
}
